package com.tentoku1.peqhun.presentation.gameover

import androidx.compose.animation.core.FastOutSlowInEasing
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.animateIntAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.safeDrawingPadding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.semantics.LiveRegionMode
import androidx.compose.ui.semantics.liveRegion
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.lifecycle.viewmodel.compose.viewModel
import com.tentoku1.peqhun.R
import com.tentoku1.peqhun.core.config.GameConfig
import com.tentoku1.peqhun.core.di.AppViewModelFactory
import com.tentoku1.peqhun.core.theme.Brass
import com.tentoku1.peqhun.core.theme.LabelInk
import com.tentoku1.peqhun.core.theme.LightGold
import com.tentoku1.peqhun.core.theme.NightInk
import com.tentoku1.peqhun.core.theme.SuccessGreen
import com.tentoku1.peqhun.core.theme.TextMuted
import com.tentoku1.peqhun.core.theme.TextSecondary
import com.tentoku1.peqhun.core.theme.Velvet
import com.tentoku1.peqhun.core.ui.GlassCard
import com.tentoku1.peqhun.core.ui.PrimaryButton
import com.tentoku1.peqhun.core.ui.RelicLabels
import com.tentoku1.peqhun.core.ui.ScreenBackground
import com.tentoku1.peqhun.core.ui.SecondaryButton
import com.tentoku1.peqhun.core.ui.StatCard
import com.tentoku1.peqhun.domain.model.RoundEnding
import com.tentoku1.peqhun.domain.model.RoundOutcome

@Composable
fun GameOverScreen(
    outcome: RoundOutcome,
    onPlayAgain: () -> Unit,
    onMenu: () -> Unit
) {
    val gameOverViewModel: GameOverViewModel = viewModel(factory = AppViewModelFactory)
    val state by gameOverViewModel.state.collectAsStateWithLifecycle()
    var entered by remember { mutableStateOf(false) }

    LaunchedEffect(outcome) {
        gameOverViewModel.refresh()
        entered = true
    }

    val titleAlpha by animateFloatAsState(
        targetValue = if (entered) 1f else 0f,
        animationSpec = tween(380, easing = FastOutSlowInEasing),
        label = "titleAlpha"
    )
    val titleShift by animateFloatAsState(
        targetValue = if (entered) 0f else 18f,
        animationSpec = tween(380, easing = FastOutSlowInEasing),
        label = "titleShift"
    )
    val cardsAlpha by animateFloatAsState(
        targetValue = if (entered) 1f else 0f,
        animationSpec = tween(420, delayMillis = 70, easing = FastOutSlowInEasing),
        label = "cardsAlpha"
    )
    val countedScore by animateIntAsState(
        targetValue = if (entered) outcome.score else 0,
        animationSpec = tween(700),
        label = "scoreCount"
    )

    val overlay = Brush.verticalGradient(
        listOf(
            NightInk.copy(alpha = 0.96f),
            Velvet.copy(alpha = 0.90f),
            NightInk.copy(alpha = 0.96f)
        )
    )

    ScreenBackground(overlay = overlay) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .safeDrawingPadding()
                .padding(horizontal = 22.dp, vertical = 18.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.Center
        ) {
            Text(
                text = stringResource(
                    if (outcome.ending == RoundEnding.CLOCK) {
                        R.string.over_clock_title
                    } else {
                        R.string.over_mistakes_title
                    }
                ),
                style = MaterialTheme.typography.displayMedium,
                fontSize = 34.sp,
                fontWeight = FontWeight.Black,
                color = LightGold,
                textAlign = TextAlign.Center,
                modifier = Modifier
                    .fillMaxWidth()
                    .alpha(titleAlpha)
                    .offset(y = titleShift.dp)
            )
            Spacer(modifier = Modifier.height(8.dp))
            Text(
                text = stringResource(
                    if (outcome.ending == RoundEnding.CLOCK) {
                        R.string.over_clock_sub
                    } else {
                        R.string.over_mistakes_sub
                    }
                ),
                style = MaterialTheme.typography.bodyLarge,
                color = TextSecondary,
                textAlign = TextAlign.Center,
                modifier = Modifier
                    .fillMaxWidth()
                    .alpha(titleAlpha)
            )
            Spacer(modifier = Modifier.height(20.dp))
            if (outcome.newBest) {
                Text(
                    text = stringResource(R.string.new_record),
                    style = MaterialTheme.typography.labelSmall,
                    color = LabelInk,
                    modifier = Modifier
                        .alpha(cardsAlpha)
                        .clip(RoundedCornerShape(8.dp))
                        .background(Brass)
                        .padding(horizontal = 14.dp, vertical = 6.dp)
                )
                Spacer(modifier = Modifier.height(14.dp))
            }
            GlassCard(
                modifier = Modifier
                    .fillMaxWidth()
                    .alpha(cardsAlpha)
            ) {
                Text(
                    text = countedScore.toString(),
                    style = MaterialTheme.typography.displayMedium,
                    fontSize = 46.sp,
                    fontWeight = FontWeight.Black,
                    color = Brass,
                    textAlign = TextAlign.Center,
                    modifier = Modifier
                        .fillMaxWidth()
                        .semantics { liveRegion = LiveRegionMode.Polite }
                )
                Text(
                    text = stringResource(R.string.game_score),
                    style = MaterialTheme.typography.labelSmall,
                    color = TextMuted,
                    textAlign = TextAlign.Center,
                    modifier = Modifier.fillMaxWidth()
                )
                Spacer(modifier = Modifier.height(16.dp))
                OutcomeStats(outcome = outcome)
            }
            if (outcome.newEntries > 0) {
                Spacer(modifier = Modifier.height(12.dp))
                Text(
                    text = stringResource(R.string.new_entries, outcome.newEntries),
                    style = MaterialTheme.typography.labelSmall,
                    color = SuccessGreen,
                    textAlign = TextAlign.Center,
                    modifier = Modifier
                        .fillMaxWidth()
                        .alpha(cardsAlpha)
                )
            }
            Spacer(modifier = Modifier.height(12.dp))
            Text(
                text = stringResource(
                    R.string.over_summary,
                    stringResource(RelicLabels.rank(state.rank)),
                    state.archiveCount,
                    GameConfig.ARCHIVE_SLOTS
                ),
                style = MaterialTheme.typography.labelSmall,
                color = TextMuted,
                textAlign = TextAlign.Center,
                modifier = Modifier
                    .fillMaxWidth()
                    .alpha(cardsAlpha)
            )
            Spacer(modifier = Modifier.height(22.dp))
            PrimaryButton(
                text = stringResource(R.string.play_again),
                onClick = onPlayAgain,
                modifier = Modifier.fillMaxWidth()
            )
            Spacer(modifier = Modifier.height(12.dp))
            SecondaryButton(
                text = stringResource(R.string.menu),
                onClick = onMenu,
                iconRes = R.drawable.icon_home,
                modifier = Modifier.fillMaxWidth()
            )
        }
    }
}

@Composable
private fun OutcomeStats(outcome: RoundOutcome) {
    val topVisible = listOf(outcome.filed > 0, outcome.bestStreak > 0).count { it }
    val bottomVisible = listOf(outcome.accuracy > 0, outcome.restored > 0).count { it }
    if (topVisible >= 2) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            StatCard(
                label = stringResource(R.string.stat_relics_filed),
                value = outcome.filed.toString(),
                accent = SuccessGreen,
                modifier = Modifier.weight(1f)
            )
            StatCard(
                label = stringResource(R.string.stat_best_streak),
                value = outcome.bestStreak.toString(),
                accent = LightGold,
                modifier = Modifier.weight(1f)
            )
        }
    }
    if (bottomVisible >= 2) {
        Spacer(modifier = Modifier.height(10.dp))
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            StatCard(
                label = stringResource(R.string.stat_accuracy),
                value = stringResource(R.string.accuracy_value, outcome.accuracy),
                accent = Brass,
                modifier = Modifier.weight(1f)
            )
            StatCard(
                label = stringResource(R.string.stat_restored),
                value = outcome.restored.toString(),
                accent = TextSecondary,
                modifier = Modifier.weight(1f)
            )
        }
    }
    if (topVisible < 2 && bottomVisible < 2) {
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .height(1.dp)
                .background(Brass.copy(alpha = 0.2f))
        )
        Spacer(modifier = Modifier.height(10.dp))
        Text(
            text = stringResource(R.string.over_empty),
            style = MaterialTheme.typography.bodyLarge,
            color = TextMuted,
            textAlign = TextAlign.Center,
            modifier = Modifier.fillMaxWidth()
        )
    }
}
