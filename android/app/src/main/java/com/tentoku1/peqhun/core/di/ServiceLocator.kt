package com.tentoku1.peqhun.core.di

import android.content.Context
import com.tentoku1.peqhun.data.local.CuratorPreferences
import com.tentoku1.peqhun.data.repository.CuratorRepositoryImpl
import com.tentoku1.peqhun.data.sample.SampleData
import com.tentoku1.peqhun.domain.repository.CuratorRepository
import com.tentoku1.peqhun.domain.usecase.GenerateCaseSetUseCase
import com.tentoku1.peqhun.domain.usecase.GenerateRelicUseCase
import com.tentoku1.peqhun.domain.usecase.ResolveFilingUseCase
import com.tentoku1.peqhun.domain.usecase.ScoreRoundUseCase
import com.tentoku1.peqhun.domain.usecase.UnlockArchiveUseCase

object ServiceLocator {

    private var curator: CuratorRepository? = null

    val generateCaseSet: GenerateCaseSetUseCase = GenerateCaseSetUseCase()

    val generateRelic: GenerateRelicUseCase =
        GenerateRelicUseCase(SampleData.ROYAL_LEDGER, SampleData.FALLBACK_RELIC)

    val resolveFiling: ResolveFilingUseCase = ResolveFilingUseCase()

    val scoreRound: ScoreRoundUseCase = ScoreRoundUseCase()

    val unlockArchive: UnlockArchiveUseCase = UnlockArchiveUseCase()

    fun init(context: Context) {
        if (curator != null) return
        curator = CuratorRepositoryImpl(CuratorPreferences(context.applicationContext))
    }

    fun curatorRepository(): CuratorRepository = requireNotNull(curator)
}
