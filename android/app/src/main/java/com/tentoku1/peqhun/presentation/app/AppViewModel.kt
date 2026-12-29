package com.tentoku1.peqhun.presentation.app

import androidx.lifecycle.ViewModel
import com.tentoku1.peqhun.core.navigation.Screen
import com.tentoku1.peqhun.domain.model.RoundOutcome
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow

class AppViewModel : ViewModel() {

    private val backStack = ArrayDeque<Screen>()

    private val _current = MutableStateFlow<Screen>(Screen.Splash)
    val current: StateFlow<Screen> = _current.asStateFlow()

    private val _canGoBack = MutableStateFlow(false)
    val canGoBack: StateFlow<Boolean> = _canGoBack.asStateFlow()

    private var roundToken = 0

    fun push(target: Screen) {
        val from = _current.value
        if (from !is Screen.Splash) backStack.addLast(from)
        _current.value = target
        syncBack()
    }

    fun replaceTop(target: Screen) {
        _current.value = target
        syncBack()
    }

    fun startRound() {
        roundToken++
        push(Screen.Game(roundToken))
    }

    fun restartRound() {
        roundToken++
        replaceTop(Screen.Game(roundToken))
    }

    fun finishRound(outcome: RoundOutcome) {
        replaceTop(Screen.GameOver(outcome))
    }

    fun goMenu() {
        backStack.clear()
        _current.value = Screen.Menu
        syncBack()
    }

    fun back(): Boolean {
        val previous = backStack.removeLastOrNull() ?: return false
        _current.value = previous
        syncBack()
        return true
    }

    private fun syncBack() {
        _canGoBack.value = backStack.isNotEmpty()
    }
}
