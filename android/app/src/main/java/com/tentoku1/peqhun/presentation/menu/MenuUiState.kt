package com.tentoku1.peqhun.presentation.menu

import com.tentoku1.peqhun.domain.model.CuratorRank

data class MenuUiState(
    val bestScore: Int = 0,
    val totalFiled: Int = 0,
    val archiveCount: Int = 0,
    val rank: CuratorRank = CuratorRank.APPRENTICE
)
