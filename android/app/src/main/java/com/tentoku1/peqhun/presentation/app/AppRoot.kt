package com.tentoku1.peqhun.presentation.app

import androidx.activity.compose.BackHandler
import androidx.compose.animation.AnimatedContent
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.slideInVertically
import androidx.compose.animation.togetherWith
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.lifecycle.viewmodel.compose.viewModel
import com.tentoku1.peqhun.core.di.AppViewModelFactory
import com.tentoku1.peqhun.core.navigation.Screen
import com.tentoku1.peqhun.presentation.archive.ArchivePanel
import com.tentoku1.peqhun.presentation.game.GameScreen
import com.tentoku1.peqhun.presentation.gameover.GameOverScreen
import com.tentoku1.peqhun.presentation.menu.MenuScreen
import com.tentoku1.peqhun.presentation.rules.RulesPanel
import com.tentoku1.peqhun.presentation.settings.SettingsPanel
import com.tentoku1.peqhun.presentation.splash.SplashScreen

@Composable
fun AppRoot() {
    val appViewModel: AppViewModel = viewModel(factory = AppViewModelFactory)
    val screen by appViewModel.current.collectAsStateWithLifecycle()
    val canGoBack by appViewModel.canGoBack.collectAsStateWithLifecycle()

    BackHandler(enabled = canGoBack) {
        appViewModel.back()
    }

    Box(modifier = Modifier.fillMaxSize()) {
        AnimatedContent(
            targetState = screen,
            transitionSpec = {
                if (targetState is Screen.Game) {
                    (slideInVertically(animationSpec = tween(320)) { full -> full / 6 } +
                        fadeIn(animationSpec = tween(320))) togetherWith
                        fadeOut(animationSpec = tween(240))
                } else {
                    fadeIn(animationSpec = tween(400)) togetherWith
                        fadeOut(animationSpec = tween(300))
                }
            },
            label = "screenHost"
        ) { target ->
            when (target) {
                is Screen.Splash -> SplashScreen(
                    onFinished = { appViewModel.replaceTop(Screen.Menu) }
                )

                is Screen.Menu -> MenuScreen(
                    onPlay = { appViewModel.startRound() },
                    onArchive = { appViewModel.push(Screen.Archive) },
                    onRules = { appViewModel.push(Screen.Rules) },
                    onSettings = { appViewModel.push(Screen.Settings) }
                )

                is Screen.Game -> GameScreen(
                    roundToken = target.roundToken,
                    onFinished = { outcome -> appViewModel.finishRound(outcome) },
                    onQuit = { appViewModel.goMenu() }
                )

                is Screen.GameOver -> GameOverScreen(
                    outcome = target.outcome,
                    onPlayAgain = { appViewModel.restartRound() },
                    onMenu = { appViewModel.goMenu() }
                )

                is Screen.Archive -> ArchivePanel(
                    onBack = { appViewModel.goMenu() }
                )

                is Screen.Rules -> RulesPanel(
                    onBack = { appViewModel.goMenu() }
                )

                is Screen.Settings -> SettingsPanel(
                    onBack = { appViewModel.goMenu() }
                )
            }
        }
    }
}
