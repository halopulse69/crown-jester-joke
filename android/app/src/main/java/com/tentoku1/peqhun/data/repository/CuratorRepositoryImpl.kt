package com.tentoku1.peqhun.data.repository

import com.tentoku1.peqhun.data.local.CuratorPreferences
import com.tentoku1.peqhun.domain.repository.CuratorRepository

class CuratorRepositoryImpl(
    private val preferences: CuratorPreferences
) : CuratorRepository {

    override fun bestScore(): Int = preferences.bestScore()

    override fun totalFiled(): Int = preferences.totalFiled()

    override fun bestStreak(): Int = preferences.bestStreak()

    override fun archiveMask(): Int = preferences.archiveMask()

    override fun caseRotationEnabled(): Boolean = preferences.caseRotationEnabled()

    override fun roundLengthMs(): Long = preferences.roundLengthMs()

    override fun saveRound(score: Int, filed: Int, streak: Int): Boolean {
        val previousBest = preferences.bestScore()
        preferences.writeTotalFiled(preferences.totalFiled() + filed)
        if (streak > preferences.bestStreak()) preferences.writeBestStreak(streak)
        val improved = score > previousBest
        if (improved) preferences.writeBestScore(score)
        return improved && score > 0
    }

    override fun unlockArchiveSlots(slots: Set<Int>): Int {
        val current = preferences.archiveMask()
        var updated = current
        var added = 0
        for (slot in slots) {
            if (slot < 0) continue
            val bit = 1 shl slot
            if ((updated and bit) == 0) {
                updated = updated or bit
                added++
            }
        }
        if (added > 0) preferences.writeArchiveMask(updated)
        return added
    }

    override fun setCaseRotationEnabled(enabled: Boolean) {
        preferences.writeCaseRotation(enabled)
    }

    override fun setRoundLengthMs(lengthMs: Long) {
        preferences.writeRoundLength(lengthMs)
    }

    override fun clearArchive() {
        preferences.wipeProgress()
    }
}
