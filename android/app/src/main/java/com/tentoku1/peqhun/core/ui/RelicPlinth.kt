package com.tentoku1.peqhun.core.ui

import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.BlendMode
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.ColorFilter
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.semantics.stateDescription
import androidx.compose.ui.unit.dp
import com.tentoku1.peqhun.core.theme.Brass
import com.tentoku1.peqhun.core.theme.LabelInk
import com.tentoku1.peqhun.core.theme.PenaltyRed
import com.tentoku1.peqhun.core.theme.PlinthWood
import com.tentoku1.peqhun.core.theme.Velvet

@Composable
fun RelicPlinth(
    spriteRes: Int,
    tarnishLevel: Int,
    badgeLabel: String,
    description: String,
    state: String,
    modifier: Modifier = Modifier
) {
    val tarnish by animateFloatAsState(
        targetValue = if (tarnishLevel <= 0) 0f else tarnishLevel / 2f,
        animationSpec = tween(420),
        label = "tarnish"
    )
    val shape = RoundedCornerShape(18.dp)
    Box(
        modifier = modifier
            .clip(shape)
            .background(PlinthWood)
            .border(1.dp, Brass.copy(alpha = 0.4f), shape)
    ) {
        Box(
            modifier = Modifier
                .fillMaxSize()
                .background(
                    Brush.radialGradient(
                        colors = listOf(Velvet.copy(alpha = 0.75f), Color.Transparent),
                        center = Offset.Unspecified,
                        radius = 420f
                    )
                )
        )
        Box(
            modifier = Modifier
                .align(Alignment.BottomCenter)
                .fillMaxWidth(0.55f)
                .height(18.dp)
                .padding(bottom = 6.dp)
                .background(
                    Brush.radialGradient(
                        listOf(Color.Black.copy(alpha = 0.55f), Color.Transparent)
                    )
                )
        )
        Image(
            painter = painterResource(spriteRes),
            contentDescription = description,
            contentScale = ContentScale.Fit,
            colorFilter = if (tarnish > 0f) {
                ColorFilter.tint(Color(0xFF4A4438), BlendMode.Color)
            } else {
                null
            },
            modifier = Modifier
                .align(Alignment.Center)
                .size(132.dp)
                .alpha(1f - tarnish * 0.22f)
                .semantics { stateDescription = state }
        )
        if (tarnishLevel > 0) {
            Text(
                text = badgeLabel,
                style = MaterialTheme.typography.labelSmall,
                color = LabelInk,
                modifier = Modifier
                    .align(Alignment.TopStart)
                    .padding(10.dp)
                    .clip(RoundedCornerShape(6.dp))
                    .background(PenaltyRed)
                    .padding(horizontal = 8.dp, vertical = 3.dp)
            )
        }
    }
}
