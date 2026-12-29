package com.tentoku1.peqhun.core.navigation

import com.tentoku1.peqhun.domain.model.RoundOutcome

sealed interface Screen {

    data object Splash : Screen

    data object Menu : Screen

    data class Game(val roundToken: Int) : Screen

    data class GameOver(val outcome: RoundOutcome) : Screen

    data object Archive : Screen

    data object Rules : Screen

    data object Settings : Screen
}
