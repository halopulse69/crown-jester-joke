package com.tentoku1.peqhun.core.di

import androidx.lifecycle.ViewModel
import androidx.lifecycle.ViewModelProvider
import com.tentoku1.peqhun.presentation.app.AppViewModel
import com.tentoku1.peqhun.presentation.archive.ArchiveViewModel
import com.tentoku1.peqhun.presentation.game.GameViewModel
import com.tentoku1.peqhun.presentation.gameover.GameOverViewModel
import com.tentoku1.peqhun.presentation.menu.MenuViewModel
import com.tentoku1.peqhun.presentation.settings.SettingsViewModel
import com.tentoku1.peqhun.presentation.splash.SplashViewModel

object AppViewModelFactory : ViewModelProvider.Factory {

    @Suppress("UNCHECKED_CAST")
    override fun <T : ViewModel> create(modelClass: Class<T>): T = when {
        modelClass.isAssignableFrom(AppViewModel::class.java) ->
            AppViewModel() as T

        modelClass.isAssignableFrom(SplashViewModel::class.java) ->
            SplashViewModel() as T

        modelClass.isAssignableFrom(MenuViewModel::class.java) ->
            MenuViewModel(
                ServiceLocator.curatorRepository(),
                ServiceLocator.unlockArchive
            ) as T

        modelClass.isAssignableFrom(GameViewModel::class.java) ->
            GameViewModel(
                ServiceLocator.curatorRepository(),
                ServiceLocator.generateCaseSet,
                ServiceLocator.generateRelic,
                ServiceLocator.resolveFiling,
                ServiceLocator.scoreRound
            ) as T

        modelClass.isAssignableFrom(GameOverViewModel::class.java) ->
            GameOverViewModel(
                ServiceLocator.curatorRepository(),
                ServiceLocator.unlockArchive
            ) as T

        modelClass.isAssignableFrom(ArchiveViewModel::class.java) ->
            ArchiveViewModel(
                ServiceLocator.curatorRepository(),
                ServiceLocator.unlockArchive
            ) as T

        modelClass.isAssignableFrom(SettingsViewModel::class.java) ->
            SettingsViewModel(
                ServiceLocator.curatorRepository(),
                ServiceLocator.unlockArchive
            ) as T

        else -> throw IllegalArgumentException(modelClass.name)
    }
}
