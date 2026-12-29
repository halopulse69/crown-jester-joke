package com.tentoku1.peqhun.presentation.settings

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.safeDrawingPadding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Switch
import androidx.compose.material3.SwitchDefaults
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.semantics.stateDescription
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.lifecycle.viewmodel.compose.viewModel
import com.tentoku1.peqhun.R
import com.tentoku1.peqhun.core.config.GameConfig
import com.tentoku1.peqhun.core.di.AppViewModelFactory
import com.tentoku1.peqhun.core.theme.Brass
import com.tentoku1.peqhun.core.theme.CaseSurface
import com.tentoku1.peqhun.core.theme.LabelInk
import com.tentoku1.peqhun.core.theme.LightGold
import com.tentoku1.peqhun.core.theme.NightInk
import com.tentoku1.peqhun.core.theme.SurfaceRaised
import com.tentoku1.peqhun.core.theme.TextMuted
import com.tentoku1.peqhun.core.theme.TextPrimary
import com.tentoku1.peqhun.core.theme.TextSecondary
import com.tentoku1.peqhun.core.ui.ScreenBackground
import com.tentoku1.peqhun.core.ui.ScreenHeader
import com.tentoku1.peqhun.core.ui.SecondaryButton

@Composable
fun SettingsPanel(onBack: () -> Unit) {
    val settingsViewModel: SettingsViewModel = viewModel(factory = AppViewModelFactory)
    val state by settingsViewModel.state.collectAsStateWithLifecycle()
    var confirmClear by remember { mutableStateOf(false) }

    LaunchedEffect(Unit) {
        settingsViewModel.refresh()
    }

    val overlay = Brush.verticalGradient(
        listOf(
            NightInk.copy(alpha = 0.95f),
            SurfaceRaised.copy(alpha = 0.92f),
            NightInk.copy(alpha = 0.96f)
        )
    )
    val onLabel = stringResource(R.string.state_on)
    val offLabel = stringResource(R.string.state_off)

    ScreenBackground(overlay = overlay) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .safeDrawingPadding()
        ) {
            ScreenHeader(
                title = stringResource(R.string.settings_title),
                subtitle = stringResource(R.string.settings_subtitle),
                backLabel = stringResource(R.string.cd_back),
                onBack = onBack
            )
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .weight(1f)
                    .padding(horizontal = 18.dp, vertical = 14.dp)
            ) {
                OptionCard {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Column(modifier = Modifier.fillMaxWidth(0.7f)) {
                            Text(
                                text = stringResource(R.string.setting_rotation),
                                style = MaterialTheme.typography.titleMedium,
                                color = LightGold
                            )
                            Spacer(modifier = Modifier.height(4.dp))
                            Text(
                                text = stringResource(R.string.setting_rotation_sub),
                                style = MaterialTheme.typography.labelSmall,
                                color = TextMuted
                            )
                        }
                        Switch(
                            checked = state.rotationEnabled,
                            onCheckedChange = { value -> settingsViewModel.setRotation(value) },
                            colors = SwitchDefaults.colors(
                                checkedThumbColor = LabelInk,
                                checkedTrackColor = Brass,
                                uncheckedThumbColor = TextMuted,
                                uncheckedTrackColor = SurfaceRaised
                            ),
                            modifier = Modifier.semantics {
                                stateDescription = if (state.rotationEnabled) onLabel else offLabel
                            }
                        )
                    }
                }
                Spacer(modifier = Modifier.height(12.dp))
                OptionCard {
                    Text(
                        text = stringResource(R.string.setting_round),
                        style = MaterialTheme.typography.titleMedium,
                        color = LightGold
                    )
                    Spacer(modifier = Modifier.height(10.dp))
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        SegmentChip(
                            label = stringResource(R.string.round_standard),
                            selected = !state.extendedRound,
                            onClick = { settingsViewModel.setExtendedRound(false) },
                            modifier = Modifier.weight(1f)
                        )
                        SegmentChip(
                            label = stringResource(R.string.round_extended),
                            selected = state.extendedRound,
                            onClick = { settingsViewModel.setExtendedRound(true) },
                            modifier = Modifier.weight(1f)
                        )
                    }
                }
                Spacer(modifier = Modifier.height(16.dp))
                Text(
                    text = stringResource(
                        R.string.settings_summary,
                        state.bestScore,
                        state.archiveCount,
                        GameConfig.ARCHIVE_SLOTS
                    ),
                    style = MaterialTheme.typography.labelSmall,
                    color = TextMuted,
                    textAlign = TextAlign.Center,
                    modifier = Modifier.fillMaxWidth()
                )
                Spacer(modifier = Modifier.height(10.dp))
                TextButton(
                    onClick = { confirmClear = true },
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Text(
                        text = stringResource(R.string.clear_archive),
                        style = MaterialTheme.typography.labelSmall,
                        color = TextSecondary
                    )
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

    if (confirmClear) {
        AlertDialog(
            onDismissRequest = { confirmClear = false },
            containerColor = CaseSurface,
            titleContentColor = LightGold,
            textContentColor = TextSecondary,
            shape = RoundedCornerShape(18.dp),
            title = {
                Text(
                    text = stringResource(R.string.clear_dialog_title),
                    style = MaterialTheme.typography.titleMedium
                )
            },
            text = {
                Text(
                    text = stringResource(R.string.clear_dialog_body),
                    style = MaterialTheme.typography.bodyLarge
                )
            },
            confirmButton = {
                TextButton(onClick = {
                    settingsViewModel.clearArchive()
                    confirmClear = false
                }) {
                    Text(
                        text = stringResource(R.string.clear_confirm),
                        style = MaterialTheme.typography.titleMedium,
                        color = Brass
                    )
                }
            },
            dismissButton = {
                TextButton(onClick = { confirmClear = false }) {
                    Text(
                        text = stringResource(R.string.clear_keep),
                        style = MaterialTheme.typography.titleMedium,
                        color = TextMuted
                    )
                }
            }
        )
    }
}

@Composable
private fun OptionCard(content: @Composable () -> Unit) {
    val shape = RoundedCornerShape(16.dp)
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(shape)
            .background(CaseSurface.copy(alpha = 0.92f))
            .border(1.dp, Brass.copy(alpha = 0.3f), shape)
            .padding(16.dp)
    ) {
        content()
    }
}

@Composable
private fun SegmentChip(
    label: String,
    selected: Boolean,
    onClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    val shape = RoundedCornerShape(10.dp)
    Box(
        modifier = modifier
            .height(48.dp)
            .clip(shape)
            .background(if (selected) Brass.copy(alpha = 0.22f) else SurfaceRaised)
            .border(1.dp, if (selected) Brass else TextMuted.copy(alpha = 0.35f), shape)
            .clickable(onClick = onClick),
        contentAlignment = Alignment.Center
    ) {
        Text(
            text = label,
            style = MaterialTheme.typography.labelSmall,
            color = if (selected) LightGold else TextPrimary.copy(alpha = 0.7f),
            textAlign = TextAlign.Center
        )
    }
}
