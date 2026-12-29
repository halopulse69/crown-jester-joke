package com.tentoku1.peqhun.data.local

import android.content.Context
import android.content.SharedPreferences
import com.tentoku1.peqhun.core.config.GameConfig

class CuratorPreferences(context: Context) {

    private val store: SharedPreferences =
        context.getSharedPreferences(STORE_NAME, Context.MODE_PRIVATE)

    fun bestScore(): Int = store.getInt(KEY_BEST_SCORE, 0)

    fun totalFiled(): Int = store.getInt(KEY_TOTAL_FILED, 0)

    fun bestStreak(): Int = store.getInt(KEY_BEST_STREAK, 0)

    fun archiveMask(): Int = store.getInt(KEY_ARCHIVE_MASK, 0)

    fun caseRotationEnabled(): Boolean = store.getBoolean(KEY_ROTATION, true)

    fun roundLengthMs(): Long = store.getLong(KEY_ROUND_LENGTH, GameConfig.ROUND_STANDARD_MS)

    fun writeBestScore(value: Int) {
        store.edit().putInt(KEY_BEST_SCORE, value).apply()
    }

    fun writeTotalFiled(value: Int) {
        store.edit().putInt(KEY_TOTAL_FILED, value).apply()
    }

    fun writeBestStreak(value: Int) {
        store.edit().putInt(KEY_BEST_STREAK, value).apply()
    }

    fun writeArchiveMask(value: Int) {
        store.edit().putInt(KEY_ARCHIVE_MASK, value).apply()
    }

    fun writeCaseRotation(enabled: Boolean) {
        store.edit().putBoolean(KEY_ROTATION, enabled).apply()
    }

    fun writeRoundLength(lengthMs: Long) {
        store.edit().putLong(KEY_ROUND_LENGTH, lengthMs).apply()
    }

    fun wipeProgress() {
        store.edit()
            .putInt(KEY_BEST_SCORE, 0)
            .putInt(KEY_TOTAL_FILED, 0)
            .putInt(KEY_BEST_STREAK, 0)
            .putInt(KEY_ARCHIVE_MASK, 0)
            .apply()
    }

    private companion object {
        const val STORE_NAME = "crown_jester_joke_archive"
        const val KEY_BEST_SCORE = "best_score"
        const val KEY_TOTAL_FILED = "total_filed"
        const val KEY_BEST_STREAK = "best_streak"
        const val KEY_ARCHIVE_MASK = "archive_mask"
        const val KEY_ROTATION = "case_rotation_enabled"
        const val KEY_ROUND_LENGTH = "round_length_ms"
    }
}
