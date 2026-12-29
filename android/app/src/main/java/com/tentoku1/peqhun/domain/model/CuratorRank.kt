package com.tentoku1.peqhun.domain.model

enum class CuratorRank {
    APPRENTICE,
    ARCHIVIST,
    CURATOR,
    GRAND_CURATOR;

    companion object {
        fun fromScore(bestScore: Int): CuratorRank = when {
            bestScore >= 6000 -> GRAND_CURATOR
            bestScore >= 3500 -> CURATOR
            bestScore >= 1500 -> ARCHIVIST
            else -> APPRENTICE
        }
    }
}
