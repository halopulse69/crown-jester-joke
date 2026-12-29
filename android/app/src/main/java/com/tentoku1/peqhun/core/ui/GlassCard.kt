package com.tentoku1.peqhun.core.ui

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.unit.dp
import com.tentoku1.peqhun.core.theme.Brass
import com.tentoku1.peqhun.core.theme.CaseSurface

@Composable
fun GlassCard(
    modifier: Modifier = Modifier,
    corner: Int = 20,
    borderAlpha: Float = 0.35f,
    padding: Int = 16,
    content: @Composable ColumnScope.() -> Unit
) {
    val shape = RoundedCornerShape(corner.dp)
    val stroke: BorderStroke = BorderStroke(1.dp, Brass.copy(alpha = borderAlpha))
    Box(
        modifier = modifier
            .clip(shape)
            .background(CaseSurface.copy(alpha = 0.92f))
            .border(stroke, shape)
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(padding.dp),
            content = content
        )
    }
}
