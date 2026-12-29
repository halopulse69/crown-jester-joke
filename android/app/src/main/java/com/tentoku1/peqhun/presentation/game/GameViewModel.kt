package com.tentoku1.peqhun.presentation.game

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.tentoku1.peqhun.core.config.GameConfig
import com.tentoku1.peqhun.domain.model.CaseCriterion
import com.tentoku1.peqhun.domain.model.Relic
import com.tentoku1.peqhun.domain.model.RoundEnding
import com.tentoku1.peqhun.domain.model.RoundOutcome
import com.tentoku1.peqhun.domain.repository.CuratorRepository
import com.tentoku1.peqhun.domain.usecase.GenerateCaseSetUseCase
import com.tentoku1.peqhun.domain.usecase.GenerateRelicUseCase
import com.tentoku1.peqhun.domain.usecase.ResolveFilingUseCase
import com.tentoku1.peqhun.domain.usecase.ScoreRoundUseCase
import kotlinx.coroutines.Job
import kotlinx.coroutines.channels.Channel
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.receiveAsFlow
import kotlinx.coroutines.isActive
import kotlinx.coroutines.launch
import kotlin.random.Random

class GameViewModel(
    private val repository: CuratorRepository,
    private val generateCaseSet: GenerateCaseSetUseCase,
    private val generateRelic: GenerateRelicUseCase,
    private val resolveFiling: ResolveFilingUseCase,
    private val scoreRound: ScoreRoundUseCase
) : ViewModel() {

    private val _state = MutableStateFlow(GameUiState())
    val state: StateFlow<GameUiState> = _state.asStateFlow()

    private val outcomeChannel = Channel<RoundOutcome>(Channel.BUFFERED)
    val outcomes: Flow<RoundOutcome> = outcomeChannel.receiveAsFlow()

    private var loop: Job? = null
    private var activeToken = -1
    private var roundIndex = 0
    private var relicIndex = 0
    private var remaining = 0L
    private var elapsed = 0L
    private var nextRotationAt = 0L
    private var bannerUntil = 0L
    private var rotationEnabled = true
    private var score = 0
    private var streak = 0
    private var bestStreak = 0
    private var mistakes = 0
    private var filed = 0
    private var correct = 0
    private var restoredCount = 0
    private var tarnishLevel = 0
    private var polished = false
    private var eraRevealed = false
    private var busy = false
    private var paused = false
    private var finished = false
    private var feedbackId = 0
    private var feedbackCorrect = true
    private var highlightCase = -1
    private var lastSecond = -1
    private var vaultCount = 0
    private var cases: List<CaseCriterion> = emptyList()
    private var relic: Relic? = null
    private val caseCounts = intArrayOf(0, 0, 0)
    private var unlocked = mutableSetOf<Int>()

    fun beginRound(token: Int) {
        if (token == activeToken) return
        activeToken = token
        loop?.cancel()
        loop = null
        roundIndex = repository.totalFiled() + token
        rotationEnabled = repository.caseRotationEnabled()
        remaining = repository.roundLengthMs()
        elapsed = 0L
        nextRotationAt = GameConfig.ROTATION_INTERVAL_MS
        bannerUntil = 0L
        score = 0
        streak = 0
        bestStreak = 0
        mistakes = 0
        filed = 0
        correct = 0
        restoredCount = 0
        vaultCount = 0
        busy = false
        paused = false
        finished = false
        feedbackId = 0
        feedbackCorrect = true
        highlightCase = -1
        lastSecond = -1
        relicIndex = 0
        caseCounts[0] = 0
        caseCounts[1] = 0
        caseCounts[2] = 0
        unlocked = mutableSetOf()
        cases = generateCaseSet(Random(roundIndex * GameConfig.SEED_ROUND_STEP))
        drawRelic()
        publish()
        startLoop()
    }

    fun onFlip() {
        if (busy || paused || finished || eraRevealed) return
        eraRevealed = true
        spendClock(GameConfig.FLIP_COST_MS)
        publish()
    }

    fun onRestore() {
        if (busy || paused || finished || tarnishLevel <= 0) return
        tarnishLevel--
        if (tarnishLevel == 0) {
            polished = true
            restoredCount++
        }
        publish()
    }

    fun onFile(target: Int) {
        val current = relic
        if (current == null || busy || paused || finished) return
        busy = true
        val multiplier = scoreRound.multiplierFor(streak)
        val result = resolveFiling(
            relic = current,
            cases = cases,
            target = target,
            ready = tarnishLevel == 0,
            polished = polished,
            multiplier = multiplier
        )
        feedbackId++
        feedbackCorrect = result.correct
        if (result.correct) {
            score += result.points
            correct++
            filed++
            streak++
            if (streak > bestStreak) bestStreak = streak
            if (target == GameConfig.VAULT_TARGET) {
                vaultCount++
                highlightCase = -1
            } else if (target in caseCounts.indices) {
                caseCounts[target]++
                highlightCase = target
            }
            if (result.archiveSlot >= 0) unlocked.add(result.archiveSlot)
        } else {
            mistakes++
            streak = 0
            highlightCase = -1
            spendClock(GameConfig.WRONG_PENALTY_MS)
        }
        publish()
        viewModelScope.launch {
            delay(GameConfig.RESOLVE_MS)
            busy = false
            highlightCase = -1
            when {
                mistakes >= GameConfig.MISTAKE_LIMIT -> finish(RoundEnding.MISTAKES)
                remaining <= 0L -> finish(RoundEnding.CLOCK)
                else -> {
                    drawRelic()
                    publish()
                }
            }
        }
    }

    fun pause() {
        if (finished || paused) return
        paused = true
        loop?.cancel()
        loop = null
        publish()
    }

    fun resume() {
        if (finished || !paused) return
        paused = false
        if (loop == null) startLoop()
        publish()
    }

    private fun startLoop() {
        loop = viewModelScope.launch {
            while (isActive) {
                delay(GameConfig.TICK_MS)
                if (paused || finished) continue
                elapsed += GameConfig.TICK_MS
                remaining -= GameConfig.TICK_MS
                var dirty = false
                if (bannerUntil > 0L && elapsed >= bannerUntil) {
                    bannerUntil = 0L
                    dirty = true
                }
                if (rotationEnabled && elapsed >= nextRotationAt) {
                    rotateCases()
                    dirty = true
                }
                if (remaining <= 0L) {
                    remaining = 0L
                    finish(RoundEnding.CLOCK)
                    break
                }
                val second = (remaining / 1000L).toInt()
                if (second != lastSecond) {
                    lastSecond = second
                    dirty = true
                }
                if (dirty) publish()
            }
        }
    }

    private fun rotateCases() {
        nextRotationAt += GameConfig.ROTATION_INTERVAL_MS
        bannerUntil = elapsed + GameConfig.ROTATION_BANNER_MS
        cases = generateCaseSet(
            Random(roundIndex * GameConfig.SEED_ROUND_STEP xor (elapsed * 31L))
        )
        drawRelic()
    }

    private fun drawRelic() {
        relicIndex++
        val seed = roundIndex * GameConfig.SEED_ROUND_STEP xor
            (relicIndex * GameConfig.SEED_RELIC_STEP)
        val next = generateRelic(Random(seed), cases, relicIndex)
        relic = next
        tarnishLevel = if (next.tarnished) GameConfig.RESTORE_PASSES else 0
        polished = false
        eraRevealed = false
    }

    private fun spendClock(amount: Long) {
        remaining -= amount
        if (remaining < 0L) remaining = 0L
        lastSecond = (remaining / 1000L).toInt()
    }

    private fun finish(ending: RoundEnding) {
        if (finished) return
        finished = true
        busy = false
        paused = false
        loop?.cancel()
        loop = null
        val newBest = repository.saveRound(score, filed, bestStreak)
        val newEntries = repository.unlockArchiveSlots(unlocked)
        publish()
        val outcome = scoreRound(
            score = score,
            filed = filed,
            bestStreak = bestStreak,
            correct = correct,
            mistakes = mistakes,
            restored = restoredCount,
            newEntries = newEntries,
            newBest = newBest,
            ending = ending
        )
        viewModelScope.launch { outcomeChannel.send(outcome) }
    }

    private fun publish() {
        _state.value = GameUiState(
            relic = relic,
            cases = cases,
            caseCounts = listOf(caseCounts[0], caseCounts[1], caseCounts[2]),
            vaultCount = vaultCount,
            eraRevealed = eraRevealed,
            tarnishLevel = tarnishLevel,
            remainingMs = remaining,
            score = score,
            streak = streak,
            multiplier = scoreRound.multiplierFor(streak),
            filed = filed,
            restored = restoredCount,
            mistakes = mistakes,
            busy = busy,
            paused = paused,
            finished = finished,
            highlightCase = highlightCase,
            feedbackId = feedbackId,
            feedbackCorrect = feedbackCorrect,
            rotationBanner = bannerUntil > 0L
        )
    }
}
