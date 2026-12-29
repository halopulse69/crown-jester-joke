package com.tentoku1.peqhun.presentation.gameover

import androidx.lifecycle.ViewModel
import com.tentoku1.peqhun.domain.model.CuratorRank
import com.tentoku1.peqhun.domain.repository.CuratorRepository
import com.tentoku1.peqhun.domain.usecase.UnlockArchiveUseCase
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update

data class GameOverUiState(
    val bestScore: Int = 0,
    val archiveCount: Int = 0,
    val rank: CuratorRank = CuratorRank.APPRENTICE
)

class GameOverViewModel(
    private val repository: CuratorRepository,
    private val unlockArchive: UnlockArchiveUseCase
) : ViewModel() {

    private val _state = MutableStateFlow(GameOverUiState())
    val state: StateFlow<GameOverUiState> = _state.asStateFlow()

    init {
        refresh()
    }

    fun refresh() {
        val best = repository.bestScore()
        _state.update {
            it.copy(
                bestScore = best,
                archiveCount = unlockArchive.unlockedCount(repository.archiveMask()),
                rank = CuratorRank.fromScore(best)
            )
        }
    }
}
