package com.tentoku1.peqhun.presentation.rules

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
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.safeDrawingPadding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.unit.dp
import com.tentoku1.peqhun.R
import com.tentoku1.peqhun.core.theme.Brass
import com.tentoku1.peqhun.core.theme.CaseSurface
import com.tentoku1.peqhun.core.theme.LabelInk
import com.tentoku1.peqhun.core.theme.LightGold
import com.tentoku1.peqhun.core.theme.NightInk
import com.tentoku1.peqhun.core.theme.SurfaceRaised
import com.tentoku1.peqhun.core.theme.TextMuted
import com.tentoku1.peqhun.core.theme.TextSecondary
import com.tentoku1.peqhun.core.ui.BrassChip
import com.tentoku1.peqhun.core.ui.ScreenBackground
import com.tentoku1.peqhun.core.ui.ScreenHeader
import com.tentoku1.peqhun.core.ui.SecondaryButton

@Composable
fun RulesPanel(onBack: () -> Unit) {
    val overlay = Brush.verticalGradient(
        listOf(
            NightInk.copy(alpha = 0.95f),
            SurfaceRaised.copy(alpha = 0.90f),
            NightInk.copy(alpha = 0.96f)
        )
    )
    val cards = listOf(
        R.string.rule_1_title to R.string.rule_1_body,
        R.string.rule_2_title to R.string.rule_2_body,
        R.string.rule_3_title to R.string.rule_3_body,
        R.string.rule_4_title to R.string.rule_4_body
    )

    ScreenBackground(overlay = overlay) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .safeDrawingPadding()
        ) {
            ScreenHeader(
                title = stringResource(R.string.rules_title),
                subtitle = stringResource(R.string.rules_subtitle),
                backLabel = stringResource(R.string.cd_back),
                onBack = onBack
            )
            LazyColumn(
                modifier = Modifier
                    .fillMaxWidth()
                    .weight(1f)
                    .padding(horizontal = 18.dp, vertical = 12.dp),
                verticalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                itemsIndexed(cards, key = { _, pair -> pair.first }) { index, pair ->
                    RuleCard(order = index + 1, titleRes = pair.first, bodyRes = pair.second)
                }
                item {
                    LegendBlock()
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
private fun RuleCard(order: Int, titleRes: Int, bodyRes: Int) {
    val shape = RoundedCornerShape(14.dp)
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .clip(shape)
            .background(CaseSurface.copy(alpha = 0.92f))
            .border(1.dp, Brass.copy(alpha = 0.3f), shape)
            .padding(14.dp),
        verticalAlignment = Alignment.Top
    ) {
        Box(
            modifier = Modifier
                .size(28.dp)
                .clip(CircleShape)
                .background(Brass),
            contentAlignment = Alignment.Center
        ) {
            Text(
                text = order.toString(),
                style = MaterialTheme.typography.labelSmall,
                color = LabelInk
            )
        }
        Spacer(modifier = Modifier.size(12.dp))
        Column(modifier = Modifier.fillMaxWidth()) {
            Text(
                text = stringResource(titleRes),
                style = MaterialTheme.typography.titleMedium,
                color = LightGold
            )
            Spacer(modifier = Modifier.height(6.dp))
            Text(
                text = stringResource(bodyRes),
                style = MaterialTheme.typography.bodyLarge,
                color = TextSecondary
            )
        }
    }
}

@Composable
private fun LegendBlock() {
    val shape = RoundedCornerShape(14.dp)
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(shape)
            .background(CaseSurface.copy(alpha = 0.92f))
            .border(1.dp, Brass.copy(alpha = 0.3f), shape)
            .padding(14.dp)
    ) {
        LegendRow(
            iconRes = R.drawable.ic_polish,
            title = stringResource(R.string.legend_materials),
            values = listOf(
                stringResource(R.string.material_gilt),
                stringResource(R.string.material_silver),
                stringResource(R.string.material_jade),
                stringResource(R.string.material_bronze)
            )
        )
        Spacer(modifier = Modifier.height(10.dp))
        LegendRow(
            iconRes = R.drawable.ic_crest,
            title = stringResource(R.string.legend_crests),
            values = listOf(
                stringResource(R.string.crest_lion),
                stringResource(R.string.crest_falcon),
                stringResource(R.string.crest_rose),
                stringResource(R.string.crest_stag)
            )
        )
        Spacer(modifier = Modifier.height(10.dp))
        LegendRow(
            iconRes = R.drawable.ic_clock,
            title = stringResource(R.string.legend_eras),
            values = listOf(
                stringResource(R.string.era_dawn),
                stringResource(R.string.era_regency),
                stringResource(R.string.era_twilight)
            )
        )
    }
}

@Composable
private fun LegendRow(iconRes: Int, title: String, values: List<String>) {
    Column(modifier = Modifier.fillMaxWidth()) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Icon(
                painter = painterResource(iconRes),
                contentDescription = null,
                tint = Brass,
                modifier = Modifier.size(18.dp)
            )
            Spacer(modifier = Modifier.size(8.dp))
            Text(
                text = title,
                style = MaterialTheme.typography.labelSmall,
                color = TextMuted
            )
        }
        Spacer(modifier = Modifier.height(8.dp))
        Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
            values.forEach { value ->
                BrassChip(label = value, modifier = Modifier.weight(1f))
            }
        }
    }
}
