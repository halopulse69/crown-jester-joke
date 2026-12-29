package com.tentoku1.peqhun.domain.usecase

import com.tentoku1.peqhun.domain.model.ArchiveEntry
import com.tentoku1.peqhun.domain.model.RelicEra
import com.tentoku1.peqhun.domain.model.RelicShape

class UnlockArchiveUseCase {

    operator fun invoke(mask: Int): List<ArchiveEntry> {
        val entries = mutableListOf<ArchiveEntry>()
        for (shape in RelicShape.values()) {
            for (era in RelicEra.values()) {
                val slot = shape.ordinal * RelicEra.values().size + era.ordinal
                entries.add(
                    ArchiveEntry(
                        slot = slot,
                        shape = shape,
                        era = era,
                        unlocked = ((mask shr slot) and 1) == 1
                    )
                )
            }
        }
        return entries
    }

    fun unlockedCount(mask: Int): Int = invoke(mask).count { it.unlocked }
}
