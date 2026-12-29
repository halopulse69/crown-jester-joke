package com.tentoku1.peqhun.domain.model

data class ArchiveEntry(
    val slot: Int,
    val shape: RelicShape,
    val era: RelicEra,
    val unlocked: Boolean
)
