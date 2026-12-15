import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Coins, Shield, Zap } from 'lucide-react-native';
import theme from '../constants/theme';
import { SLIP_LIMIT } from '../constants/config';
import { formatScore, formatStreak } from '../game/scoring';

type Props = {
  score: number;
  streak: number;
  slips: number;
};

const ICON = 18;

/** The in-game readout: score, streak multiplier and slips used. */
function CuratorStatStrip({ score, streak, slips }: Props) {
  const slipColor = slips > 0 ? theme.colors.status.lose : theme.colors.text.secondary;
  return (
    <View style={styles.strip}>
      <View style={styles.cell}>
        <Coins size={ICON} color={theme.colors.gold.primary} strokeWidth={2.4} />
        <Text style={[styles.value, { color: theme.colors.gold.light }]} numberOfLines={1}>
          {formatScore(score)}
        </Text>
        <Text style={styles.label}>SCORE</Text>
      </View>
      <View style={styles.divider} />
      <View style={styles.cell}>
        <Zap size={ICON} color={theme.colors.status.win} strokeWidth={2.4} />
        <Text style={[styles.value, { color: theme.colors.status.win }]} numberOfLines={1}>
          {formatStreak(streak)}
        </Text>
        <Text style={styles.label}>STREAK</Text>
      </View>
      <View style={styles.divider} />
      <View style={styles.cell}>
        <Shield size={ICON} color={slipColor} strokeWidth={2.4} />
        <Text style={[styles.value, { color: slipColor }]} numberOfLines={1}>
          {slips + '/' + SLIP_LIMIT}
        </Text>
        <Text style={styles.label}>SLIPS</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  strip: {
    height: 52,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(28,28,36,0.9)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(212,175,55,0.2)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(212,175,55,0.12)',
  },
  cell: { flexGrow: 1, flexBasis: 0, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  divider: { width: 1, height: 26, backgroundColor: 'rgba(212,175,55,0.18)' },
  value: { fontSize: 15, fontWeight: '800', letterSpacing: 0.6, lineHeight: 18 },
  label: { fontSize: 9, fontWeight: '700', letterSpacing: 1.2, lineHeight: 12, color: theme.colors.text.muted },
});

export default React.memo(CuratorStatStrip);
