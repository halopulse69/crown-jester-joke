package com.tentoku1.peqhun.domain.repository

interface CuratorRepository {

    fun bestScore(): Int

    fun totalFiled(): Int

    fun bestStreak(): Int

    fun archiveMask(): Int

    fun caseRotationEnabled(): Boolean

    fun roundLengthMs(): Long

    fun saveRound(score: Int, filed: Int, streak: Int): Boolean

    fun unlockArchiveSlots(slots: Set<Int>): Int

    fun setCaseRotationEnabled(enabled: Boolean)

    fun setRoundLengthMs(lengthMs: Long)

    fun clearArchive()
}
