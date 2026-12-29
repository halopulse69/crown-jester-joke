package com.tentoku1.peqhun.domain.usecase

import com.tentoku1.peqhun.core.config.GameConfig
import com.tentoku1.peqhun.domain.model.CaseCriterion
import com.tentoku1.peqhun.domain.model.CriterionAxis
import com.tentoku1.peqhun.domain.model.Relic
import com.tentoku1.peqhun.domain.model.RelicCrest
import com.tentoku1.peqhun.domain.model.RelicEra
import com.tentoku1.peqhun.domain.model.RelicMaterial
import com.tentoku1.peqhun.domain.model.RelicShape
import kotlin.random.Random

class GenerateRelicUseCase(
    private val ledger: Set<Pair<RelicCrest, RelicEra>>,
    private val fallback: Relic
) {

    operator fun invoke(random: Random, cases: List<CaseCriterion>, id: Int): Relic {
        val forgery = random.nextInt(GameConfig.FORGERY_CHANCE) == 0
        val tarnished = random.nextInt(GameConfig.TARNISH_CHANCE) == 0
        val shape = RelicShape.values()[random.nextInt(RelicShape.values().size)]
        repeat(GameConfig.GENERATION_ATTEMPTS) {
            val candidate = draw(random, cases, id, shape, tarnished, forgery)
            if (isValid(candidate, cases)) return candidate
        }
        val exhaustive = enumerate(cases, id, shape, tarnished, forgery)
        if (exhaustive.isNotEmpty()) return exhaustive[random.nextInt(exhaustive.size)]
        val relaxed = enumerate(cases, id, shape, tarnished, !forgery)
        if (relaxed.isNotEmpty()) return relaxed[random.nextInt(relaxed.size)]
        return fallback.copy(id = id, tarnished = tarnished)
    }

    private fun draw(
        random: Random,
        cases: List<CaseCriterion>,
        id: Int,
        shape: RelicShape,
        tarnished: Boolean,
        forgery: Boolean
    ): Relic {
        var material = RelicMaterial.values()[random.nextInt(RelicMaterial.values().size)]
        var crest = RelicCrest.values()[random.nextInt(RelicCrest.values().size)]
        var era = RelicEra.values()[random.nextInt(RelicEra.values().size)]
        val illegal = illegalPairs()
        if (forgery && illegal.isNotEmpty()) {
            val pair = illegal[random.nextInt(illegal.size)]
            crest = pair.first
            era = pair.second
        } else if (!forgery) {
            val target = cases[random.nextInt(cases.size)]
            when (target.axis) {
                CriterionAxis.MATERIAL -> material = RelicMaterial.values()[target.index]
                CriterionAxis.CREST -> crest = RelicCrest.values()[target.index]
                CriterionAxis.ERA -> era = RelicEra.values()[target.index]
            }
        }
        return Relic(id, shape, material, crest, era, tarnished, forgery)
    }

    private fun enumerate(
        cases: List<CaseCriterion>,
        id: Int,
        shape: RelicShape,
        tarnished: Boolean,
        forgery: Boolean
    ): List<Relic> {
        val found = mutableListOf<Relic>()
        for (material in RelicMaterial.values()) {
            for (crest in RelicCrest.values()) {
                for (era in RelicEra.values()) {
                    val candidate = Relic(id, shape, material, crest, era, tarnished, forgery)
                    if (isValid(candidate, cases)) found.add(candidate)
                }
            }
        }
        return found
    }

    private fun isValid(relic: Relic, cases: List<CaseCriterion>): Boolean {
        val legal = ledger.contains(relic.crest to relic.era)
        if (relic.forgery && legal) return false
        if (!relic.forgery && !legal) return false
        val matches = cases.count { it.matches(relic) }
        return if (relic.forgery) matches == 0 else matches == 1
    }

    private fun illegalPairs(): List<Pair<RelicCrest, RelicEra>> {
        val all = mutableListOf<Pair<RelicCrest, RelicEra>>()
        for (crest in RelicCrest.values()) {
            for (era in RelicEra.values()) {
                val pair = crest to era
                if (!ledger.contains(pair)) all.add(pair)
            }
        }
        return all
    }
}
