package com.tentoku1.peqhun.presentation.settings

import androidx.lifecycle.ViewModel
import com.tentoku1.peqhun.core.config.GameConfig
import com.tentoku1.peqhun.domain.repository.CuratorRepository
import com.tentoku1.peqhun.domain.usecase.UnlockArchiveUseCase
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update

data class SettingsUiState(
    val rotationEnabled: Boolean = true,
    val extendedRound: Boolean = false,
    val bestScore: Int = 0,
    val archiveCount: Int = 0
)

class SettingsViewModel(
    private val repository: CuratorRepository,
    private val unlockArchive: UnlockArchiveUseCase
) : ViewModel() {

    private val _state = MutableStateFlow(SettingsUiState())
    val state: StateFlow<SettingsUiState> = _state.asStateFlow()

    init {
        refresh()
    }

    fun refresh() {
        _state.update {
            it.copy(
                rotationEnabled = repository.caseRotationEnabled(),
                extendedRound = repository.roundLengthMs() >= GameConfig.ROUND_EXTENDED_MS,
                bestScore = repository.bestScore(),
                archiveCount = unlockArchive.unlockedCount(repository.archiveMask())
            )
        }
    }

    fun setRotation(enabled: Boolean) {
        repository.setCaseRotationEnabled(enabled)
        _state.update { it.copy(rotationEnabled = enabled) }
    }

    fun setExtendedRound(extended: Boolean) {
        val length = if (extended) {
            GameConfig.ROUND_EXTENDED_MS
        } else {
            GameConfig.ROUND_STANDARD_MS
        }
        repository.setRoundLengthMs(length)
        _state.update { it.copy(extendedRound = extended) }
    }

    fun clearArchive() {
        repository.clearArchive()
        refresh()
    }
}
