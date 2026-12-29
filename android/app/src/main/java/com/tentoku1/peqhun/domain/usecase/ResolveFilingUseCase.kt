package com.tentoku1.peqhun.domain.usecase

import com.tentoku1.peqhun.core.config.GameConfig
import com.tentoku1.peqhun.domain.model.CaseCriterion
import com.tentoku1.peqhun.domain.model.FilingResult
import com.tentoku1.peqhun.domain.model.Relic

class ResolveFilingUseCase {

    operator fun invoke(
        relic: Relic,
        cases: List<CaseCriterion>,
        target: Int,
        ready: Boolean,
        polished: Boolean,
        multiplier: Int
    ): FilingResult {
        val vaulted = target == GameConfig.VAULT_TARGET
        val placementRight = if (vaulted) {
            relic.forgery
        } else {
            !relic.forgery && target in cases.indices && cases[target].matches(relic)
        }
        val correct = placementRight && ready
        if (!correct) return FilingResult(correct = false, points = 0, archiveSlot = -1)
        val base = if (vaulted) GameConfig.VAULT_POINTS else GameConfig.BASE_FILE_POINTS
        val bonus = if (polished) GameConfig.RESTORATION_BONUS else 0
        val slot = if (vaulted) -1 else relic.archiveSlot
        return FilingResult(correct = true, points = (base + bonus) * multiplier, archiveSlot = slot)
    }
}
