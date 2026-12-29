package com.tentoku1.peqhun.core.theme

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.runtime.Composable

private val TreasuryColorScheme = darkColorScheme(
    primary = Brass,
    onPrimary = LabelInk,
    primaryContainer = LightGold,
    onPrimaryContainer = LabelInk,
    secondary = LightGold,
    onSecondary = LabelInk,
    secondaryContainer = SurfaceRaised,
    onSecondaryContainer = TextPrimary,
    tertiary = Velvet,
    onTertiary = TextPrimary,
    background = NightInk,
    onBackground = TextPrimary,
    surface = CaseSurface,
    onSurface = TextPrimary,
    surfaceVariant = SurfaceRaised,
    onSurfaceVariant = TextSecondary,
    outline = TextMuted,
    outlineVariant = DividerTint,
    error = PenaltyRed,
    onError = TextPrimary
)

@Composable
fun AppTheme(content: @Composable () -> Unit) {
    MaterialTheme(
        colorScheme = TreasuryColorScheme,
        typography = AppTypography,
        content = content
    )
}
