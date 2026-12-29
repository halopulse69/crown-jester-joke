package com.tentoku1.peqhun.presentation.game

import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.FastOutLinearInEasing
import androidx.compose.animation.core.animateIntAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.safeDrawingPadding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.rotate
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.semantics.LiveRegionMode
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.liveRegion
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.semantics.stateDescription
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.lifecycle.viewmodel.compose.viewModel
import com.tentoku1.peqhun.R
import com.tentoku1.peqhun.core.config.GameConfig
import com.tentoku1.peqhun.core.di.AppViewModelFactory
import com.tentoku1.peqhun.core.theme.Brass
import com.tentoku1.peqhun.core.theme.CaseSurface
import com.tentoku1.peqhun.core.theme.DividerTint
import com.tentoku1.peqhun.core.theme.LabelInk
import com.tentoku1.peqhun.core.theme.LightGold
import com.tentoku1.peqhun.core.theme.NightInk
import com.tentoku1.peqhun.core.theme.PenaltyRed
import com.tentoku1.peqhun.core.theme.SuccessGreen
import com.tentoku1.peqhun.core.theme.SurfaceRaised
import com.tentoku1.peqhun.core.theme.TextMuted
import com.tentoku1.peqhun.core.theme.TextSecondary
import com.tentoku1.peqhun.core.ui.BrassChip
import com.tentoku1.peqhun.core.ui.DisplayCase
import com.tentoku1.peqhun.core.ui.PrimaryButton
import com.tentoku1.peqhun.core.ui.RelicLabels
import com.tentoku1.peqhun.core.ui.RelicPlinth
import com.tentoku1.peqhun.core.ui.ScreenBackground
import com.tentoku1.peqhun.core.ui.SecondaryButton
import com.tentoku1.peqhun.domain.model.RoundOutcome
import com.tentoku1.peqhun.presentation.dialog.PauseDialog

@Composable
fun GameScreen(
    roundToken: Int,
    onFinished: (RoundOutcome) -> Unit,
    onQuit: () -> Unit
) {
    val gameViewModel: GameViewModel = viewModel(factory = AppViewModelFactory)
    val state by gameViewModel.state.collectAsStateWithLifecycle()

    LaunchedEffect(roundToken) {
        gameViewModel.beginRound(roundToken)
    }
    LaunchedEffect(Unit) {
        gameViewModel.outcomes.collect { outcome ->
            onFinished(outcome)
        }
    }
    DisposableEffect(Unit) {
        onDispose {
            gameViewModel.pause()
        }
    }

    val shake = remember { Animatable(0f) }
    val flash = remember { Animatable(0f) }
    val relicEnter = remember { Animatable(1f) }
    val relicId = state.relic?.id ?: 0

    LaunchedEffect(state.feedbackId) {
        if (state.feedbackId > 0 && !state.feedbackCorrect) {
            shake.snapTo(0f)
            flash.snapTo(0.45f)
            repeat(3) {
                shake.animateTo(8f, tween(50, easing = FastOutLinearInEasing))
                shake.animateTo(-8f, tween(50, easing = FastOutLinearInEasing))
            }
            shake.animateTo(0f, tween(50))
            flash.animateTo(0f, tween(250))
        }
    }
    LaunchedEffect(relicId) {
        relicEnter.snapTo(0f)
        relicEnter.animateTo(1f, tween(260))
    }

    val overlay = Brush.verticalGradient(
        listOf(
            NightInk.copy(alpha = 0.94f),
            SurfaceRaised.copy(alpha = 0.90f),
            NightInk.copy(alpha = 0.96f)
        )
    )

    ScreenBackground(overlay = overlay) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .safeDrawingPadding()
        ) {
            GameHeader(
                remainingMs = state.remainingMs,
                score = state.score,
                mistakes = state.mistakes,
                onPause = { gameViewModel.pause() }
            )
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .weight(1f)
                    .padding(horizontal = 14.dp, vertical = 10.dp)
            ) {
                PlinthBlock(
                    state = state,
                    shakeOffset = shake.value,
                    enterProgress = relicEnter.value,
                    modifier = Modifier
                        .fillMaxWidth()
                        .weight(0.55f)
                )
                Spacer(modifier = Modifier.height(10.dp))
                CaseWall(
                    state = state,
                    onFile = { index -> gameViewModel.onFile(index) },
                    modifier = Modifier
                        .fillMaxWidth()
                        .weight(0.45f)
                )
            }
            ControlsBlock(
                state = state,
                onFlip = { gameViewModel.onFlip() },
                onRestore = { gameViewModel.onRestore() }
            )
        }
        if (flash.value > 0f) {
            Box(
                modifier = Modifier
                    .fillMaxSize()
                    .background(PenaltyRed.copy(alpha = flash.value))
            )
        }
        if (state.rotationBanner) {
            Box(
                modifier = Modifier
                    .align(Alignment.TopCenter)
                    .padding(top = 96.dp)
                    .clip(RoundedCornerShape(10.dp))
                    .background(Brass)
                    .padding(horizontal = 18.dp, vertical = 8.dp)
            ) {
                Text(
                    text = stringResource(R.string.banner_rotation),
                    style = MaterialTheme.typography.labelSmall,
                    color = LabelInk
                )
            }
        }
    }

    if (state.paused && !state.finished) {
        PauseDialog(
            score = state.score,
            remainingMs = state.remainingMs,
            onResume = { gameViewModel.resume() },
            onMenu = onQuit
        )
    }
}

@Composable
private fun GameHeader(
    remainingMs: Long,
    score: Int,
    mistakes: Int,
    onPause: () -> Unit
) {
    val animatedScore by animateIntAsState(
        targetValue = score,
        animationSpec = tween(300),
        label = "scoreCount"
    )
    val urgent = remainingMs <= 15000L
    val pauseLabel = stringResource(R.string.cd_pause)
    Column(modifier = Modifier.fillMaxWidth()) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .height(68.dp)
                .background(CaseSurface.copy(alpha = 0.88f))
                .padding(horizontal = 14.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            Column(horizontalAlignment = Alignment.Start) {
                Text(
                    text = stringResource(R.string.game_clock),
                    style = MaterialTheme.typography.labelSmall,
                    color = TextMuted
                )
                Text(
                    text = stringResource(
                        R.string.game_time_format,
                        (remainingMs / 60000L).toInt(),
                        ((remainingMs % 60000L) / 1000L).toInt()
                    ),
                    style = MaterialTheme.typography.headlineMedium,
                    fontSize = 24.sp,
                    color = if (urgent) PenaltyRed else LightGold,
                    modifier = Modifier.semantics { liveRegion = LiveRegionMode.Polite }
                )
            }
            MistakePips(mistakes = mistakes)
            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                Column(horizontalAlignment = Alignment.End) {
                    Text(
                        text = animatedScore.toString(),
                        style = MaterialTheme.typography.titleMedium,
                        color = Brass,
                        modifier = Modifier.semantics { liveRegion = LiveRegionMode.Polite }
                    )
                    Text(
                        text = stringResource(R.string.game_score),
                        style = MaterialTheme.typography.labelSmall,
                        color = TextMuted
                    )
                }
                Box(
                    modifier = Modifier
                        .size(44.dp)
                        .clip(RoundedCornerShape(12.dp))
                        .background(SurfaceRaised.copy(alpha = 0.9f))
                        .clickable(onClick = onPause)
                        .semantics { contentDescription = pauseLabel },
                    contentAlignment = Alignment.Center
                ) {
                    Image(
                        painter = painterResource(R.drawable.icon_pause),
                        contentDescription = null,
                        contentScale = ContentScale.Fit,
                        modifier = Modifier.size(24.dp)
                    )
                }
            }
        }
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .height(1.dp)
                .background(Brass.copy(alpha = 0.25f))
        )
    }
}

@Composable
private fun MistakePips(mistakes: Int) {
    val label = stringResource(R.string.game_mistakes_state, mistakes, GameConfig.MISTAKE_LIMIT)
    Row(
        horizontalArrangement = Arrangement.spacedBy(6.dp),
        modifier = Modifier.semantics { stateDescription = label }
    ) {
        repeat(GameConfig.MISTAKE_LIMIT) { index ->
            val spent = index < mistakes
            Box(
                modifier = Modifier
                    .size(12.dp)
                    .rotate(45f)
                    .background(if (spent) PenaltyRed else NightInk.copy(alpha = 0.6f))
                    .border(1.dp, if (spent) PenaltyRed else TextMuted)
            )
        }
    }
}

@Composable
private fun PlinthBlock(
    state: GameUiState,
    shakeOffset: Float,
    enterProgress: Float,
    modifier: Modifier = Modifier
) {
    val relic = state.relic
    Column(
        modifier = modifier.offset(x = shakeOffset.dp),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        if (relic != null) {
            RelicPlinth(
                spriteRes = RelicLabels.sprite(relic.shape),
                tarnishLevel = state.tarnishLevel,
                badgeLabel = stringResource(R.string.badge_tarnished),
                description = stringResource(
                    R.string.cd_relic,
                    stringResource(RelicLabels.material(relic.material)),
                    stringResource(RelicLabels.shape(relic.shape)),
                    stringResource(RelicLabels.crest(relic.crest))
                ),
                state = stringResource(
                    if (state.tarnishLevel > 0) R.string.state_tarnished else R.string.state_restored
                ),
                modifier = Modifier
                    .fillMaxWidth()
                    .weight(1f)
                    .alpha(enterProgress)
                    .offset(y = ((1f - enterProgress) * 10f).dp)
            )
            Spacer(modifier = Modifier.height(10.dp))
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                BrassChip(
                    label = stringResource(
                        R.string.chip_format,
                        stringResource(R.string.chip_material),
                        stringResource(RelicLabels.material(relic.material))
                    ),
                    modifier = Modifier.weight(1f)
                )
                BrassChip(
                    label = stringResource(
                        R.string.chip_format,
                        stringResource(R.string.chip_crest),
                        stringResource(RelicLabels.crest(relic.crest))
                    ),
                    modifier = Modifier.weight(1f)
                )
                BrassChip(
                    label = stringResource(
                        R.string.chip_format,
                        stringResource(R.string.chip_era),
                        if (state.eraRevealed) {
                            stringResource(RelicLabels.era(relic.era))
                        } else {
                            stringResource(R.string.chip_unknown)
                        }
                    ),
                    dimmed = !state.eraRevealed,
                    modifier = Modifier.weight(1f)
                )
            }
        }
    }
}

@Composable
private fun CaseWall(
    state: GameUiState,
    onFile: (Int) -> Unit,
    modifier: Modifier = Modifier
) {
    Column(modifier = modifier) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .weight(1f),
            horizontalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            state.cases.forEachIndexed { index, criterion ->
                val criterionLabel = stringResource(
                    R.string.chip_format,
                    stringResource(RelicLabels.axis(criterion.axis)),
                    stringResource(RelicLabels.axisValue(criterion.axis, criterion.index))
                )
                val held = state.caseCounts.getOrElse(index) { 0 }
                DisplayCase(
                    criterion = criterionLabel,
                    filedCount = if (held > 0) {
                        stringResource(R.string.case_held, held)
                    } else {
                        ""
                    },
                    description = criterionLabel,
                    state = stringResource(R.string.case_state, held),
                    highlighted = state.highlightCase == index,
                    onClick = { onFile(index) },
                    modifier = Modifier
                        .weight(1f)
                        .fillMaxHeight()
                )
            }
        }
        Spacer(modifier = Modifier.height(8.dp))
        val vaultLabel = stringResource(R.string.vault)
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .height(56.dp)
                .clip(RoundedCornerShape(10.dp))
                .background(CaseSurface)
                .border(1.dp, TextMuted.copy(alpha = 0.4f), RoundedCornerShape(10.dp))
                .clickable { onFile(GameConfig.VAULT_TARGET) }
                .semantics { contentDescription = vaultLabel },
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.Center
        ) {
            Column(horizontalAlignment = Alignment.CenterHorizontally) {
                Text(
                    text = stringResource(R.string.vault),
                    style = MaterialTheme.typography.titleMedium,
                    color = LightGold
                )
                Text(
                    text = stringResource(R.string.vault_sub),
                    style = MaterialTheme.typography.labelSmall,
                    color = TextMuted
                )
            }
        }
    }
}

@Composable
private fun ControlsBlock(
    state: GameUiState,
    onFlip: () -> Unit,
    onRestore: () -> Unit
) {
    val shape = RoundedCornerShape(topStart = 22.dp, topEnd = 22.dp)
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(shape)
            .background(CaseSurface.copy(alpha = 0.96f))
            .border(1.dp, Brass.copy(alpha = 0.30f), shape)
            .padding(horizontal = 14.dp, vertical = 12.dp)
    ) {
        StatStrip(state = state)
        Spacer(modifier = Modifier.height(8.dp))
        Text(
            text = stringResource(
                if (state.tarnishLevel > 0) R.string.hint_polish else R.string.hint_file
            ),
            style = MaterialTheme.typography.labelSmall,
            color = TextMuted,
            textAlign = TextAlign.Center,
            modifier = Modifier.fillMaxWidth()
        )
        Spacer(modifier = Modifier.height(10.dp))
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            SecondaryButton(
                text = stringResource(R.string.action_flip),
                onClick = onFlip,
                iconRes = R.drawable.ic_flip,
                iconTint = LightGold,
                height = 56,
                modifier = Modifier.weight(1f)
            )
            PrimaryButton(
                text = stringResource(R.string.action_restore),
                onClick = onRestore,
                enabled = state.tarnishLevel > 0,
                iconRes = R.drawable.ic_polish,
                iconTint = LabelInk,
                height = 56,
                disabledLabel = stringResource(R.string.state_restore_disabled),
                modifier = Modifier.weight(1.3f)
            )
        }
    }
}

@Composable
private fun StatStrip(state: GameUiState) {
    val visible = listOf(state.filed > 0, state.streak > 0, state.restored > 0).count { it }
    if (visible < 2) {
        Spacer(modifier = Modifier.height(4.dp))
        return
    }
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .height(40.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.SpaceEvenly
    ) {
        if (state.filed > 0) {
            Readout(
                label = stringResource(R.string.stat_filed),
                value = state.filed.toString(),
                accentSuccess = false
            )
        }
        if (state.streak > 0) {
            StripDivider()
            Readout(
                label = stringResource(R.string.stat_streak),
                value = stringResource(R.string.streak_value, state.multiplier),
                accentSuccess = true
            )
        }
        if (state.restored > 0) {
            StripDivider()
            Readout(
                label = stringResource(R.string.stat_restored),
                value = state.restored.toString(),
                accentSuccess = false
            )
        }
    }
}

@Composable
private fun StripDivider() {
    Box(
        modifier = Modifier
            .width(1.dp)
            .height(24.dp)
            .background(DividerTint)
    )
}

@Composable
private fun Readout(label: String, value: String, accentSuccess: Boolean) {
    Row(verticalAlignment = Alignment.CenterVertically) {
        Box(
            modifier = Modifier
                .size(6.dp)
                .clip(CircleShape)
                .background(if (accentSuccess) SuccessGreen else Brass)
        )
        Spacer(modifier = Modifier.width(6.dp))
        Text(
            text = label,
            style = MaterialTheme.typography.labelSmall,
            color = TextMuted,
            maxLines = 1,
            overflow = TextOverflow.Ellipsis
        )
        Spacer(modifier = Modifier.width(6.dp))
        Text(
            text = value,
            style = MaterialTheme.typography.titleMedium,
            fontWeight = FontWeight.Bold,
            fontSize = 16.sp,
            color = TextSecondary,
            maxLines = 1
        )
    }
}
