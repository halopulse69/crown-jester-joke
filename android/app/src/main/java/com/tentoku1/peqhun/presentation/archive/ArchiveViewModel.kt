package com.tentoku1.peqhun.presentation.archive

import androidx.lifecycle.ViewModel
import com.tentoku1.peqhun.domain.model.ArchiveEntry
import com.tentoku1.peqhun.domain.repository.CuratorRepository
import com.tentoku1.peqhun.domain.usecase.UnlockArchiveUseCase
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update

data class ArchiveUiState(
    val entries: List<ArchiveEntry> = emptyList(),
    val unlocked: Int = 0
)

class ArchiveViewModel(
    private val repository: CuratorRepository,
    private val unlockArchive: UnlockArchiveUseCase
) : ViewModel() {

    private val _state = MutableStateFlow(ArchiveUiState())
    val state: StateFlow<ArchiveUiState> = _state.asStateFlow()

    init {
        refresh()
    }

    fun refresh() {
        val entries = unlockArchive(repository.archiveMask())
        _state.update {
            it.copy(entries = entries, unlocked = entries.count { entry -> entry.unlocked })
        }
    }
}
