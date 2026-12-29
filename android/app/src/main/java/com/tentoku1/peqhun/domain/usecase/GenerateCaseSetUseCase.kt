package com.tentoku1.peqhun.domain.usecase

import com.tentoku1.peqhun.domain.model.CaseCriterion
import com.tentoku1.peqhun.domain.model.CriterionAxis
import com.tentoku1.peqhun.domain.model.RelicCrest
import com.tentoku1.peqhun.domain.model.RelicEra
import com.tentoku1.peqhun.domain.model.RelicMaterial
import kotlin.random.Random

class GenerateCaseSetUseCase {

    operator fun invoke(random: Random): List<CaseCriterion> =
        CriterionAxis.values().toList().shuffled(random).map { axis ->
            CaseCriterion(axis, random.nextInt(sizeOf(axis)))
        }

    private fun sizeOf(axis: CriterionAxis): Int = when (axis) {
        CriterionAxis.MATERIAL -> RelicMaterial.values().size
        CriterionAxis.CREST -> RelicCrest.values().size
        CriterionAxis.ERA -> RelicEra.values().size
    }
}
