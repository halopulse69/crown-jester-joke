package com.tentoku1.peqhun.data.sample

import com.tentoku1.peqhun.domain.model.CaseCriterion
import com.tentoku1.peqhun.domain.model.CriterionAxis
import com.tentoku1.peqhun.domain.model.Relic
import com.tentoku1.peqhun.domain.model.RelicCrest
import com.tentoku1.peqhun.domain.model.RelicEra
import com.tentoku1.peqhun.domain.model.RelicMaterial
import com.tentoku1.peqhun.domain.model.RelicShape

object SampleData {

    val ROYAL_LEDGER: Set<Pair<RelicCrest, RelicEra>> = setOf(
        RelicCrest.LION to RelicEra.DAWN,
        RelicCrest.LION to RelicEra.REGENCY,
        RelicCrest.FALCON to RelicEra.REGENCY,
        RelicCrest.FALCON to RelicEra.TWILIGHT,
        RelicCrest.ROSE to RelicEra.DAWN,
        RelicCrest.ROSE to RelicEra.TWILIGHT,
        RelicCrest.STAG to RelicEra.DAWN,
        RelicCrest.STAG to RelicEra.REGENCY,
        RelicCrest.STAG to RelicEra.TWILIGHT
    )

    val FALLBACK_CASES: List<CaseCriterion> = listOf(
        CaseCriterion(CriterionAxis.MATERIAL, RelicMaterial.BRONZE.ordinal),
        CaseCriterion(CriterionAxis.CREST, RelicCrest.LION.ordinal),
        CaseCriterion(CriterionAxis.ERA, RelicEra.TWILIGHT.ordinal)
    )

    val FALLBACK_RELIC: Relic = Relic(
        id = 0,
        shape = RelicShape.SIGNET,
        material = RelicMaterial.BRONZE,
        crest = RelicCrest.STAG,
        era = RelicEra.DAWN,
        tarnished = false,
        forgery = false
    )
}
