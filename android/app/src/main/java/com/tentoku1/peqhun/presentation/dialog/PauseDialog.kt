package com.tentoku1.peqhun.presentation.dialog

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.unit.dp
import com.tentoku1.peqhun.R
import com.tentoku1.peqhun.core.theme.Brass
import com.tentoku1.peqhun.core.theme.CaseSurface
import com.tentoku1.peqhun.core.theme.LightGold
import com.tentoku1.peqhun.core.theme.TextSecondary
import com.tentoku1.peqhun.core.ui.PrimaryButton
import com.tentoku1.peqhun.core.ui.SecondaryButton

@Composable
fun PauseDialog(
    score: Int,
    remainingMs: Long,
    onResume: () -> Unit,
    onMenu: () -> Unit
) {
    AlertDialog(
        onDismissRequest = onResume,
        containerColor = CaseSurface,
        titleContentColor = LightGold,
        textContentColor = TextSecondary,
        iconContentColor = Brass,
        shape = RoundedCornerShape(18.dp),
        title = {
            Text(
                text = stringResource(R.string.pause_title),
                style = MaterialTheme.typography.headlineMedium
            )
        },
        text = {
            Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
                Text(
                    text = stringResource(R.string.pause_score, score),
                    style = MaterialTheme.typography.bodyLarge
                )
                Text(
                    text = stringResource(
                        R.string.pause_clock,
                        (remainingMs / 60000L).toInt(),
                        ((remainingMs % 60000L) / 1000L).toInt()
                    ),
                    style = MaterialTheme.typography.bodyLarge
                )
            }
        },
        confirmButton = {
            Column(modifier = Modifier.fillMaxWidth()) {
                PrimaryButton(
                    text = stringResource(R.string.pause_resume),
                    onClick = onResume,
                    height = 52,
                    modifier = Modifier.fillMaxWidth()
                )
                Spacer(modifier = Modifier.height(10.dp))
                SecondaryButton(
                    text = stringResource(R.string.menu),
                    onClick = onMenu,
                    modifier = Modifier.fillMaxWidth()
                )
            }
        }
    )
}
