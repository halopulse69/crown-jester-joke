package com.tentoku1.peqhun.presentation.archive

import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.safeDrawingPadding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.lifecycle.viewmodel.compose.viewModel
import com.tentoku1.peqhun.R
import com.tentoku1.peqhun.core.config.GameConfig
import com.tentoku1.peqhun.core.di.AppViewModelFactory
import com.tentoku1.peqhun.core.theme.Brass
import com.tentoku1.peqhun.core.theme.LightGold
import com.tentoku1.peqhun.core.theme.NightInk
import com.tentoku1.peqhun.core.theme.SurfaceRaised
import com.tentoku1.peqhun.core.theme.TextMuted
import com.tentoku1.peqhun.core.theme.TextSecondary
import com.tentoku1.peqhun.core.theme.Velvet
import com.tentoku1.peqhun.core.ui.RelicLabels
import com.tentoku1.peqhun.core.ui.ScreenBackground
import com.tentoku1.peqhun.core.ui.ScreenHeader
import com.tentoku1.peqhun.core.ui.SecondaryButton
import com.tentoku1.peqhun.domain.model.ArchiveEntry

@Composable
fun ArchivePanel(onBack: () -> Unit) {
    val archiveViewModel: ArchiveViewModel = viewModel(factory = AppViewModelFactory)
    val state by archiveViewModel.state.collectAsStateWithLifecycle()

    LaunchedEffect(Unit) {
        archiveViewModel.refresh()
    }

    val overlay = Brush.verticalGradient(
        listOf(
            NightInk.copy(alpha = 0.94f),
            Velvet.copy(alpha = 0.88f),
            NightInk.copy(alpha = 0.96f)
        )
    )

    ScreenBackground(overlay = overlay) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .safeDrawingPadding()
        ) {
            ScreenHeader(
                title = stringResource(R.string.archive_title),
                subtitle = stringResource(
                    R.string.archive_progress,
                    state.unlocked,
                    GameConfig.ARCHIVE_SLOTS
                ),
                backLabel = stringResource(R.string.cd_back),
                onBack = onBack
            )
            if (state.unlocked == 0) {
                Box(
                    modifier = Modifier
                        .fillMaxWidth()
                        .weight(1f)
                        .padding(horizontal = 32.dp),
                    contentAlignment = Alignment.Center
                ) {
                    Text(
                        text = stringResource(R.string.archive_empty),
                        style = MaterialTheme.typography.bodyLarge,
                        color = TextMuted,
                        textAlign = TextAlign.Center
                    )
                }
            } else {
                LazyVerticalGrid(
                    columns = GridCells.Fixed(3),
                    modifier = Modifier
                        .fillMaxWidth()
                        .weight(1f)
                        .padding(horizontal = 16.dp, vertical = 12.dp),
                    horizontalArrangement = Arrangement.spacedBy(10.dp),
                    verticalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    items(state.entries, key = { entry -> entry.slot }) { entry ->
                        ArchiveSlot(entry = entry)
                    }
                }
            }
            SecondaryButton(
                text = stringResource(R.string.menu),
                onClick = onBack,
                iconRes = R.drawable.icon_home,
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 20.dp, vertical = 14.dp)
            )
        }
    }
}

@Composable
private fun ArchiveSlot(entry: ArchiveEntry) {
    val shape = RoundedCornerShape(12.dp)
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .height(132.dp)
            .clip(shape)
            .background(SurfaceRaised.copy(alpha = if (entry.unlocked) 0.9f else 0.6f))
            .border(1.dp, Brass.copy(alpha = if (entry.unlocked) 0.4f else 0.15f), shape)
            .padding(8.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.Center
    ) {
        if (entry.unlocked) {
            Image(
                painter = painterResource(RelicLabels.sprite(entry.shape)),
                contentDescription = null,
                contentScale = ContentScale.Fit,
                modifier = Modifier.size(48.dp)
            )
            Spacer(modifier = Modifier.height(8.dp))
            Text(
                text = stringResource(
                    R.string.chip_format,
                    stringResource(RelicLabels.shape(entry.shape)),
                    stringResource(RelicLabels.era(entry.era))
                ),
                style = MaterialTheme.typography.labelSmall,
                color = LightGold,
                maxLines = 2,
                overflow = TextOverflow.Ellipsis,
                textAlign = TextAlign.Center,
                modifier = Modifier.fillMaxWidth()
            )
        } else {
            Icon(
                painter = painterResource(R.drawable.ic_lock),
                contentDescription = null,
                tint = TextMuted,
                modifier = Modifier
                    .size(32.dp)
                    .alpha(0.7f)
            )
            Spacer(modifier = Modifier.height(8.dp))
            Text(
                text = stringResource(R.string.archive_locked),
                style = MaterialTheme.typography.labelSmall,
                color = TextSecondary.copy(alpha = 0.5f),
                maxLines = 2,
                overflow = TextOverflow.Ellipsis,
                textAlign = TextAlign.Center,
                modifier = Modifier.fillMaxWidth()
            )
        }
    }
}
