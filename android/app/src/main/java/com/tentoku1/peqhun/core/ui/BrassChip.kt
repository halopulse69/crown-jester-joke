package com.tentoku1.peqhun.core.ui

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.defaultMinSize
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import com.tentoku1.peqhun.core.theme.Brass
import com.tentoku1.peqhun.core.theme.LightGold
import com.tentoku1.peqhun.core.theme.SurfaceRaised
import com.tentoku1.peqhun.core.theme.TextMuted

@Composable
fun BrassChip(
    label: String,
    dimmed: Boolean = false,
    modifier: Modifier = Modifier
) {
    val shape = RoundedCornerShape(8.dp)
    Box(
        modifier = modifier
            .height(30.dp)
            .defaultMinSize(minWidth = 64.dp)
            .clip(shape)
            .background(SurfaceRaised.copy(alpha = if (dimmed) 0.55f else 0.95f))
            .border(1.dp, Brass.copy(alpha = if (dimmed) 0.18f else 0.35f), shape)
            .padding(horizontal = 8.dp),
        contentAlignment = Alignment.Center
    ) {
        Text(
            text = label,
            style = MaterialTheme.typography.labelSmall,
            color = if (dimmed) TextMuted else LightGold,
            maxLines = 1,
            overflow = TextOverflow.Ellipsis,
            textAlign = TextAlign.Center
        )
    }
}
