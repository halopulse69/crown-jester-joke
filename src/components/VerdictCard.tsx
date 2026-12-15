import React, { useEffect, useRef, useState } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import theme from '../constants/theme';
import { VERDICT_NOTES, VERDICT_TITLES } from '../game/round';
import { formatScore } from '../game/scoring';
import type { RoundSummary } from '../game/types';
import StatCard, { statRowVisible } from './StatCard';

type Props = {
  summary: RoundSummary;
};

const VERDICT_COLORS = {
  EXHIBITION_OPENED: theme.colors.gold.light,
  JESTER_WINS: theme.colors.status.lose,
  VAULT_RESTORED: theme.colors.status.win,
};

const COUNT_MS = 700;
const COUNT_STEPS = 14;

/** The result card: verdict in the vault's own words, score, then the stats. */
function VerdictCard({ summary }: Props) {
  const appear = useRef(new Animated.Value(0)).current;
  const [shown, setShown] = useState(0);
  const targetRef = useRef(summary.score);

  useEffect(() => {
    appear.setValue(0);
    const animation = Animated.spring(appear, {
      toValue: 1,
      tension: 55,
      friction: 8,
      useNativeDriver: true,
    });
    animation.start();
    return () => {
      animation.stop();
    };
  }, [appear, summary.score]);

  useEffect(() => {
    targetRef.current = summary.score;
    setShown(0);
    if (summary.score <= 0) {
      return;
    }
    let step = 0;
    const timer = setInterval(() => {
      step += 1;
      const value = Math.round((targetRef.current * step) / COUNT_STEPS);
      setShown(Math.min(targetRef.current, value));
      if (step >= COUNT_STEPS) {
        clearInterval(timer);
      }
    }, Math.round(COUNT_MS / COUNT_STEPS));
    return () => {
      clearInterval(timer);
    };
  }, [summary.score]);

  const color = VERDICT_COLORS[summary.verdict];
  const scale = appear.interpolate({ inputRange: [0, 1], outputRange: [0.9, 1] });
  const statsVisible = statRowVisible([summary.relicsFiled, summary.bestStreak, summary.fakesCaught]);

  return (
    <Animated.View
      pointerEvents="box-none"
      style={[styles.card, theme.shadows.card, { transform: [{ scale }], opacity: appear }]}>
      <View style={styles.headlineBox}>
        <Text style={[styles.headline, { color }]} numberOfLines={2}>
          {VERDICT_TITLES[summary.verdict]}
        </Text>
      </View>
      <Text style={styles.note} numberOfLines={1}>
        {VERDICT_NOTES[summary.verdict]}
      </Text>

      <Text style={styles.scoreCaption}>FINAL SCORE</Text>
      <Text style={styles.score} numberOfLines={1}>
        {formatScore(shown)}
      </Text>

      {summary.newBest ? (
        <View style={styles.ribbon}>
          <Text style={styles.ribbonText} numberOfLines={1}>
            NEW BEST
          </Text>
        </View>
      ) : null}

      {statsVisible ? (
        <View style={styles.statsRow}>
          <View style={styles.statSlot}>
            <StatCard
              value={summary.relicsFiled}
              label="RELICS FILED"
              valueColor={theme.colors.status.win}
            />
          </View>
          <View style={styles.statSlot}>
            <StatCard
              value={summary.bestStreak}
              label="BEST STREAK"
              valueColor={theme.colors.gold.primary}
            />
          </View>
          <View style={styles.statSlot}>
            <StatCard
              value={summary.fakesCaught}
              label="FAKES CAUGHT"
              valueColor={theme.colors.status.fake}
            />
          </View>
        </View>
      ) : null}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    borderRadius: theme.radius.xxl,
    borderWidth: 1,
    borderColor: 'rgba(212,175,55,0.45)',
    backgroundColor: 'rgba(28,28,36,0.95)',
    paddingVertical: 20,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  headlineBox: { paddingHorizontal: 16, paddingVertical: 4, alignItems: 'center' },
  headline: {
    fontSize: 25,
    fontWeight: '900',
    letterSpacing: 2,
    lineHeight: 31,
    textAlign: 'center',
  },
  note: {
    marginTop: 6,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.6,
    lineHeight: 14,
    textAlign: 'center',
    color: theme.colors.text.muted,
  },
  scoreCaption: {
    marginTop: 16,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 2,
    lineHeight: 13,
    color: theme.colors.text.secondary,
  },
  score: {
    marginTop: 2,
    fontSize: 44,
    fontWeight: '900',
    letterSpacing: 1,
    lineHeight: 52,
    color: theme.colors.gold.light,
  },
  ribbon: {
    marginTop: 8,
    paddingHorizontal: 14,
    height: 26,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: 'rgba(212,175,55,0.7)',
    backgroundColor: 'rgba(212,175,55,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ribbonText: {
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 2,
    lineHeight: 14,
    color: theme.colors.gold.light,
  },
  statsRow: {
    marginTop: 18,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: 8,
  },
  statSlot: { flexGrow: 1, flexBasis: 0 },
});

export default React.memo(VerdictCard);
