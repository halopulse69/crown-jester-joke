package com.tentoku1.peqhun.domain.model

enum class RoundEnding { CLOCK, MISTAKES }

data class RoundOutcome(
    val score: Int,
    val filed: Int,
    val bestStreak: Int,
    val correct: Int,
    val mistakes: Int,
    val restored: Int,
    val newEntries: Int,
    val newBest: Boolean,
    val ending: RoundEnding
) {
    val accuracy: Int
        get() {
            val attempts = correct + mistakes
            return if (attempts == 0) 0 else correct * 100 / attempts
        }
}

data class FilingResult(
    val correct: Boolean,
    val points: Int,
    val archiveSlot: Int
)
