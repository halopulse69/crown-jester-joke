package com.tentoku1.peqhun.domain.model

enum class RelicShape { CROWN, CHALICE, SCEPTRE, SIGNET, ORB }

enum class RelicMaterial { GILT, SILVER, JADE, BRONZE }

enum class RelicCrest { LION, FALCON, ROSE, STAG }

enum class RelicEra { DAWN, REGENCY, TWILIGHT }

data class Relic(
    val id: Int,
    val shape: RelicShape,
    val material: RelicMaterial,
    val crest: RelicCrest,
    val era: RelicEra,
    val tarnished: Boolean,
    val forgery: Boolean
) {
    val archiveSlot: Int
        get() = shape.ordinal * RelicEra.values().size + era.ordinal
}
