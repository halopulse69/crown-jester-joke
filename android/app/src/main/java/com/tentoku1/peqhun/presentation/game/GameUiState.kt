package com.tentoku1.peqhun.presentation.game

import com.tentoku1.peqhun.domain.model.CaseCriterion
import com.tentoku1.peqhun.domain.model.Relic

data class GameUiState(
    val relic: Relic? = null,
    val cases: List<CaseCriterion> = emptyList(),
    val caseCounts: List<Int> = listOf(0, 0, 0),
    val vaultCount: Int = 0,
    val eraRevealed: Boolean = false,
    val tarnishLevel: Int = 0,
    val remainingMs: Long = 0L,
    val score: Int = 0,
    val streak: Int = 0,
    val multiplier: Int = 1,
    val filed: Int = 0,
    val restored: Int = 0,
    val mistakes: Int = 0,
    val busy: Boolean = false,
    val paused: Boolean = false,
    val finished: Boolean = false,
    val highlightCase: Int = -1,
    val feedbackId: Int = 0,
    val feedbackCorrect: Boolean = true,
    val rotationBanner: Boolean = false
)
