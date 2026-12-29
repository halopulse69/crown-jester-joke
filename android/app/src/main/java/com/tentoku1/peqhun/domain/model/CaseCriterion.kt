package com.tentoku1.peqhun.domain.model

enum class CriterionAxis { MATERIAL, CREST, ERA }

data class CaseCriterion(val axis: CriterionAxis, val index: Int) {

    fun matches(relic: Relic): Boolean = when (axis) {
        CriterionAxis.MATERIAL -> relic.material.ordinal == index
        CriterionAxis.CREST -> relic.crest.ordinal == index
        CriterionAxis.ERA -> relic.era.ordinal == index
    }
}
