package com.tentoku1.peqhun.presentation.menu

import androidx.compose.animation.core.FastOutSlowInEasing
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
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
import androidx.compose.foundation.layout.size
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
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.lifecycle.viewmodel.compose.viewModel
import com.tentoku1.peqhun.R
import com.tentoku1.peqhun.core.config.GameConfig
import com.tentoku1.peqhun.core.di.AppViewModelFactory
import com.tentoku1.peqhun.core.theme.Brass
import com.tentoku1.peqhun.core.theme.CaseSurface
import com.tentoku1.peqhun.core.theme.HighlightLip
import com.tentoku1.peqhun.core.theme.LightGold
import com.tentoku1.peqhun.core.theme.NightInk
import com.tentoku1.peqhun.core.theme.SuccessGreen
import com.tentoku1.peqhun.core.theme.TextMuted
import com.tentoku1.peqhun.core.theme.TextSecondary
import com.tentoku1.peqhun.core.ui.PrimaryButton
import com.tentoku1.peqhun.core.ui.RelicLabels
import com.tentoku1.peqhun.core.ui.ScreenBackground
import com.tentoku1.peqhun.core.ui.SecondaryButton
import com.tentoku1.peqhun.core.ui.StatCard

@Composable
fun MenuScreen(
    onPlay: () -> Unit,
    onArchive: () -> Unit,
    onRules: () -> Unit,
    onSettings: () -> Unit
) {
    val menuViewModel: MenuViewModel = viewModel(factory = AppViewModelFactory)
    val state by menuViewModel.state.collectAsStateWithLifecycle()
    var entered by remember { mutableStateOf(false) }

    LaunchedEffect(Unit) {
        menuViewModel.refresh()
        entered = true
    }

    val sheetShift by animateFloatAsState(
        targetValue = if (entered) 0f else 24f,
        animationSpec = tween(420, easing = FastOutSlowInEasing),
        label = "sheetShift"
    )
    val sheetAlpha by animateFloatAsState(
        targetValue = if (entered) 1f else 0f,
        animationSpec = tween(420, easing = FastOutSlowInEasing),
        label = "sheetAlpha"
    )

    val overlay = Brush.verticalGradient(
        listOf(
            NightInk.copy(alpha = 0.40f),
            NightInk.copy(alpha = 0.60f),
            NightInk
        )
    )

    ScreenBackground(overlay = overlay) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .safeDrawingPadding()
        ) {
            MenuHero(
                modifier = Modifier
                    .fillMaxWidth()
                    .weight(0.54f)
            )
            MenuSheet(
                state = state,
                onPlay = onPlay,
                onArchive = onArchive,
                onRules = onRules,
                onSettings = onSettings,
                modifier = Modifier
                    .fillMaxWidth()
                    .weight(0.46f)
                    .offset(y = sheetShift.dp)
                    .alpha(sheetAlpha)
            )
        }
    }
}

@Composable
private fun MenuHero(modifier: Modifier = Modifier) {
    Column(
        modifier = modifier.padding(horizontal = 24.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.Top
    ) {
        Spacer(modifier = Modifier.height(24.dp))
        Image(
            painter = painterResource(R.drawable.logo),
            contentDescription = stringResource(R.string.cd_emblem),
            contentScale = ContentScale.Fit,
            modifier = Modifier.size(112.dp)
        )
        Spacer(modifier = Modifier.height(14.dp))
        Text(
            text = stringResource(R.string.menu_title),
            style = MaterialTheme.typography.headlineMedium,
            color = LightGold,
            textAlign = TextAlign.Center,
            modifier = Modifier.fillMaxWidth()
        )
        Spacer(modifier = Modifier.height(10.dp))
        Text(
            text = stringResource(R.string.menu_tagline),
            style = MaterialTheme.typography.bodyLarge,
            color = TextSecondary,
            maxLines = 2,
            textAlign = TextAlign.Center,
            modifier = Modifier.fillMaxWidth()
        )
        Spacer(modifier = Modifier.weight(1f))
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.Center,
            verticalAlignment = Alignment.Bottom
        ) {
            ShelfRelic(spriteRes = R.drawable.sprite_1, faded = true, raised = 0)
            Spacer(modifier = Modifier.size(18.dp))
            ShelfRelic(spriteRes = R.drawable.sprite_3, faded = false, raised = 10)
            Spacer(modifier = Modifier.size(18.dp))
            ShelfRelic(spriteRes = R.drawable.sprite_5, faded = true, raised = 0)
        }
        Spacer(modifier = Modifier.height(12.dp))
    }
}

@Composable
private fun ShelfRelic(spriteRes: Int, faded: Boolean, raised: Int) {
    Image(
        painter = painterResource(spriteRes),
        contentDescription = null,
        contentScale = ContentScale.Fit,
        modifier = Modifier
            .size(56.dp)
            .offset(y = (-raised).dp)
            .alpha(if (faded) 0.55f else 0.9f)
    )
}

@Composable
private fun MenuSheet(
    state: MenuUiState,
    onPlay: () -> Unit,
    onArchive: () -> Unit,
    onRules: () -> Unit,
    onSettings: () -> Unit,
    modifier: Modifier = Modifier
) {
    val shape = RoundedCornerShape(topStart = 28.dp, topEnd = 28.dp)
    Column(
        modifier = modifier
            .clip(shape)
            .background(CaseSurface.copy(alpha = 0.94f))
            .border(1.dp, Brass.copy(alpha = 0.30f), shape)
            .padding(horizontal = 20.dp, vertical = 16.dp),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        Box(
            modifier = Modifier
                .fillMaxWidth(0.42f)
                .height(2.dp)
                .background(HighlightLip.copy(alpha = 0.18f))
        )
        Spacer(modifier = Modifier.height(12.dp))
        Text(
            text = stringResource(R.string.menu_rank, stringResource(RelicLabels.rank(state.rank))),
            style = MaterialTheme.typography.labelSmall,
            color = Brass,
            textAlign = TextAlign.Center,
            modifier = Modifier.fillMaxWidth()
        )
        Spacer(modifier = Modifier.height(14.dp))
        MenuStats(state = state)
        Spacer(modifier = Modifier.weight(1f))
        Text(
            text = stringResource(R.string.menu_hint),
            style = MaterialTheme.typography.labelSmall,
            color = TextMuted,
            textAlign = TextAlign.Center,
            modifier = Modifier.fillMaxWidth()
        )
        Spacer(modifier = Modifier.height(10.dp))
        PrimaryButton(
            text = stringResource(R.string.play),
            onClick = onPlay,
            modifier = Modifier.fillMaxWidth()
        )
        Spacer(modifier = Modifier.height(12.dp))
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            SecondaryButton(
                text = stringResource(R.string.collection),
                onClick = onArchive,
                modifier = Modifier.weight(1f)
            )
            SecondaryButton(
                text = stringResource(R.string.rules),
                onClick = onRules,
                modifier = Modifier.weight(1f)
            )
            SecondaryButton(
                text = stringResource(R.string.settings),
                onClick = onSettings,
                modifier = Modifier.weight(1f)
            )
        }
    }
}

@Composable
private fun MenuStats(state: MenuUiState) {
    val visible = listOf(state.bestScore > 0, state.totalFiled > 0, state.archiveCount > 0)
        .count { it }
    if (visible < 2) {
        Text(
            text = stringResource(R.string.menu_empty),
            style = MaterialTheme.typography.bodyLarge,
            color = TextMuted,
            textAlign = TextAlign.Center,
            modifier = Modifier
                .fillMaxWidth()
                .padding(vertical = 20.dp)
        )
        return
    }
    Row(
        modifier = Modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.spacedBy(10.dp)
    ) {
        if (state.bestScore > 0) {
            StatCard(
                label = stringResource(R.string.stat_best_score),
                value = state.bestScore.toString(),
                accent = Brass,
                modifier = Modifier.weight(1f)
            )
        }
        if (state.totalFiled > 0) {
            StatCard(
                label = stringResource(R.string.stat_relics_filed),
                value = state.totalFiled.toString(),
                accent = SuccessGreen,
                modifier = Modifier.weight(1f)
            )
        }
        if (state.archiveCount > 0) {
            StatCard(
                label = stringResource(R.string.stat_archive),
                value = stringResource(
                    R.string.archive_value,
                    state.archiveCount,
                    GameConfig.ARCHIVE_SLOTS
                ),
                accent = LightGold,
                modifier = Modifier.weight(1f)
            )
        }
    }
}
