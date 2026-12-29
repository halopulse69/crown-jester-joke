package com.tentoku1.peqhun.core.ui

import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.defaultMinSize
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.semantics.stateDescription
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import com.tentoku1.peqhun.core.theme.Brass
import com.tentoku1.peqhun.core.theme.HighlightLip
import com.tentoku1.peqhun.core.theme.LightGold
import com.tentoku1.peqhun.core.theme.SurfaceRaised
import com.tentoku1.peqhun.core.theme.TextMuted
import com.tentoku1.peqhun.core.theme.Velvet

@Composable
fun DisplayCase(
    criterion: String,
    filedCount: String,
    description: String,
    state: String,
    highlighted: Boolean,
    onClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    val shape = RoundedCornerShape(12.dp)
    val borderColor by animateColorAsState(
        targetValue = if (highlighted) HighlightLip else Brass.copy(alpha = 0.5f),
        animationSpec = tween(450),
        label = "caseBorder"
    )
    Column(
        modifier = modifier
            .defaultMinSize(minHeight = 112.dp)
            .clip(shape)
            .background(
                Brush.verticalGradient(
                    listOf(
                        SurfaceRaised.copy(alpha = 0.7f),
                        Velvet.copy(alpha = 0.85f)
                    )
                )
            )
            .border(2.dp, borderColor, shape)
            .clickable(onClick = onClick)
            .semantics {
                contentDescription = description
                stateDescription = state
            },
        verticalArrangement = Arrangement.SpaceBetween,
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .weight(1f),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.Center
        ) {
            Box(
                modifier = Modifier
                    .width(2.dp)
                    .fillMaxHeight(0.7f)
                    .background(HighlightLip.copy(alpha = 0.18f))
            )
        }
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .background(Brass.copy(alpha = 0.16f))
                .padding(horizontal = 4.dp, vertical = 6.dp),
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            Text(
                text = criterion,
                style = MaterialTheme.typography.labelSmall,
                color = LightGold,
                maxLines = 2,
                overflow = TextOverflow.Ellipsis,
                textAlign = TextAlign.Center,
                modifier = Modifier.fillMaxWidth()
            )
            Text(
                text = filedCount,
                style = MaterialTheme.typography.labelSmall,
                color = TextMuted,
                maxLines = 1,
                textAlign = TextAlign.Center,
                modifier = Modifier
                    .fillMaxWidth()
                    .height(16.dp)
            )
        }
    }
}
