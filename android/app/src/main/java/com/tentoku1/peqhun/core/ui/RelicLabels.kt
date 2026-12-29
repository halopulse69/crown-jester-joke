package com.tentoku1.peqhun.core.ui

import com.tentoku1.peqhun.R
import com.tentoku1.peqhun.domain.model.CriterionAxis
import com.tentoku1.peqhun.domain.model.CuratorRank
import com.tentoku1.peqhun.domain.model.RelicCrest
import com.tentoku1.peqhun.domain.model.RelicEra
import com.tentoku1.peqhun.domain.model.RelicMaterial
import com.tentoku1.peqhun.domain.model.RelicShape

object RelicLabels {

    fun shape(value: RelicShape): Int = when (value) {
        RelicShape.CROWN -> R.string.shape_crown
        RelicShape.CHALICE -> R.string.shape_chalice
        RelicShape.SCEPTRE -> R.string.shape_sceptre
        RelicShape.SIGNET -> R.string.shape_signet
        RelicShape.ORB -> R.string.shape_orb
    }

    fun sprite(value: RelicShape): Int = when (value) {
        RelicShape.CROWN -> R.drawable.sprite_1
        RelicShape.CHALICE -> R.drawable.sprite_2
        RelicShape.SCEPTRE -> R.drawable.sprite_3
        RelicShape.SIGNET -> R.drawable.sprite_4
        RelicShape.ORB -> R.drawable.sprite_5
    }

    fun material(value: RelicMaterial): Int = when (value) {
        RelicMaterial.GILT -> R.string.material_gilt
        RelicMaterial.SILVER -> R.string.material_silver
        RelicMaterial.JADE -> R.string.material_jade
        RelicMaterial.BRONZE -> R.string.material_bronze
    }

    fun crest(value: RelicCrest): Int = when (value) {
        RelicCrest.LION -> R.string.crest_lion
        RelicCrest.FALCON -> R.string.crest_falcon
        RelicCrest.ROSE -> R.string.crest_rose
        RelicCrest.STAG -> R.string.crest_stag
    }

    fun era(value: RelicEra): Int = when (value) {
        RelicEra.DAWN -> R.string.era_dawn
        RelicEra.REGENCY -> R.string.era_regency
        RelicEra.TWILIGHT -> R.string.era_twilight
    }

    fun axis(value: CriterionAxis): Int = when (value) {
        CriterionAxis.MATERIAL -> R.string.chip_material
        CriterionAxis.CREST -> R.string.chip_crest
        CriterionAxis.ERA -> R.string.chip_era
    }

    fun axisValue(axis: CriterionAxis, index: Int): Int = when (axis) {
        CriterionAxis.MATERIAL -> material(RelicMaterial.values()[index])
        CriterionAxis.CREST -> crest(RelicCrest.values()[index])
        CriterionAxis.ERA -> era(RelicEra.values()[index])
    }

    fun rank(value: CuratorRank): Int = when (value) {
        CuratorRank.APPRENTICE -> R.string.rank_apprentice
        CuratorRank.ARCHIVIST -> R.string.rank_archivist
        CuratorRank.CURATOR -> R.string.rank_curator
        CuratorRank.GRAND_CURATOR -> R.string.rank_grand_curator
    }
}
