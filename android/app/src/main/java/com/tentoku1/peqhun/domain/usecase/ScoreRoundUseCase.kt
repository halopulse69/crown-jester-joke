package com.tentoku1.peqhun.domain.usecase

import com.tentoku1.peqhun.domain.model.RoundEnding
import com.tentoku1.peqhun.domain.model.RoundOutcome

class ScoreRoundUseCase {

    fun multiplierFor(streak: Int): Int = when {
        streak >= 6 -> 3
        streak >= 3 -> 2
        else -> 1
    }

    operator fun invoke(
        score: Int,
        filed: Int,
        bestStreak: Int,
        correct: Int,
        mistakes: Int,
        restored: Int,
        newEntries: Int,
        newBest: Boolean,
        ending: RoundEnding
    ): RoundOutcome = RoundOutcome(
        score = score,
        filed = filed,
        bestStreak = bestStreak,
        correct = correct,
        mistakes = mistakes,
        restored = restored,
        newEntries = newEntries,
        newBest = newBest,
        ending = ending
    )
}
