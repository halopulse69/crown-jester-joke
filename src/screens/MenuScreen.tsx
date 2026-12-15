import React, { useCallback, useEffect, useRef } from 'react';
import { Animated, Dimensions, Easing, Image, StyleSheet, Text, View } from 'react-native';
import { BookOpen, Crown } from 'lucide-react-native';
import assets from '../assets';
import OptionChip from '../components/OptionChip';
import PrimaryButton from '../components/PrimaryButton';
import RoundIconButton from '../components/RoundIconButton';
import ScreenBackground from '../components/ScreenBackground';
import ScreenHeader from '../components/ScreenHeader';
import SecondaryButton from '../components/SecondaryButton';
import StatCard, { statRowVisible } from '../components/StatCard';
import { ROUND_LENGTHS_MS } from '../constants/config';
import theme from '../constants/theme';
import { setHintsOn, setRoundMs } from '../game/progressStore';
import { rankTitle } from '../game/tiers';
import useProgress from '../hooks/useProgress';

type Props = {
  onPlay: () => void;
  onHowTo: () => void;
};

const { height: SCREEN_H } = Dimensions.get('window');
const LOGO = Math.min(132, Math.round(SCREEN_H * 0.17));

/** Archetype M2 — full-bleed gallery art on top, brass-rimmed sheet below. */
function MenuScreen({ onPlay, onHowTo }: Props) {
  const progress = useProgress();
  const sheet = useRef(new Animated.Value(0)).current;
  const float = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const rise = Animated.spring(sheet, {
      toValue: 1,
      tension: 60,
      friction: 9,
      useNativeDriver: true,
    });
    const drift = Animated.loop(
      Animated.sequence([
        Animated.timing(float, {
          toValue: 1,
          duration: 2600,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(float, {
          toValue: 0,
          duration: 2600,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
      ]),
    );
    rise.start();
    drift.start();
    return () => {
      rise.stop();
      drift.stop();
    };
  }, [float, sheet]);

  const pickShort = useCallback(() => {
    setRoundMs(ROUND_LENGTHS_MS[0]);
  }, []);

  const pickLong = useCallback(() => {
    setRoundMs(ROUND_LENGTHS_MS[1]);
  }, []);

  const hintsOnPress = useCallback(() => {
    setHintsOn(true);
  }, []);

  const hintsOffPress = useCallback(() => {
    setHintsOn(false);
  }, []);

  const sheetY = sheet.interpolate({ inputRange: [0, 1], outputRange: [120, 0] });
  const logoY = float.interpolate({ inputRange: [0, 1], outputRange: [-6, 6] });
  const statsVisible = statRowVisible([progress.bestScore, progress.relicsFiled]);

  return (
    <ScreenBackground variant="menu">
      <ScreenHeader
        title="THE ROYAL VAULT"
        subtitle={'RANK ' + progress.bestTier + ' · ' + rankTitle(progress.bestTier)}
        leftSlot={
          <RoundIconButton label="RULES" Icon={BookOpen} onPress={onHowTo} size={46} />
        }
        rightSlot={
          <View style={styles.badge}>
            <Crown size={18} color={theme.colors.gold.primary} strokeWidth={2.4} />
          </View>
        }
      />

      <View style={styles.art}>
        <Animated.View
          pointerEvents="none"
          style={[styles.logoWrap, { transform: [{ translateY: logoY }] }]}>
          <Image
            source={assets.logo}
            style={[styles.logo, { width: LOGO, height: LOGO }]}
            resizeMode="contain"
          />
        </Animated.View>
      </View>

      <Animated.View
        pointerEvents="box-none"
        style={[styles.sheet, theme.shadows.sheet, { transform: [{ translateY: sheetY }] }]}>
        <View style={styles.grab} />

        <Text style={styles.title} numberOfLines={1}>
          CROWN JESTER JOKE
        </Text>
        <Text style={styles.tagline} numberOfLines={1}>
          SORT · MEND · EXHIBIT
        </Text>

        <View style={styles.chipRow}>
          <OptionChip
            label="60s"
            active={progress.roundMs === ROUND_LENGTHS_MS[0]}
            onPress={pickShort}
          />
          <OptionChip
            label="90s"
            active={progress.roundMs === ROUND_LENGTHS_MS[1]}
            onPress={pickLong}
          />
        </View>
        <View style={styles.chipRowTight}>
          <OptionChip label="HINTS ON" active={progress.hintsOn} onPress={hintsOnPress} />
          <OptionChip label="HINTS OFF" active={!progress.hintsOn} onPress={hintsOffPress} />
        </View>

        {statsVisible ? (
          <View style={styles.statsRow}>
            <View style={styles.statSlot}>
              <StatCard
                value={progress.bestScore}
                label="BEST SCORE"
                valueColor={theme.colors.gold.primary}
              />
            </View>
            <View style={styles.statSlot}>
              <StatCard
                value={progress.relicsFiled}
                label="RELICS FILED"
                valueColor={theme.colors.status.win}
              />
            </View>
          </View>
        ) : null}

        <Text style={styles.hint} numberOfLines={1}>
          ONE TAP FILES A RELIC · THREE SLIPS CLOSE THE VAULT
        </Text>

        <PrimaryButton label="START EXHIBITION" Icon={Crown} onPress={onPlay} height={62} />
        <View style={styles.secondary}>
          <SecondaryButton label="RULES" onPress={onHowTo} />
        </View>
      </Animated.View>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  badge: {
    width: 46,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: 'rgba(212,175,55,0.45)',
    backgroundColor: 'rgba(28,28,36,0.82)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  art: { flexGrow: 1, flexShrink: 1, alignItems: 'center', justifyContent: 'center' },
  logoWrap: { alignItems: 'center', justifyContent: 'center' },
  logo: {
    shadowColor: theme.colors.gold.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.45,
    shadowRadius: 22,
  },
  sheet: {
    width: '100%',
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 26,
    backgroundColor: 'rgba(20,20,24,0.94)',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    borderTopWidth: 1,
    borderTopColor: 'rgba(212,175,55,0.35)',
  },
  grab: {
    width: 44,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(212,175,55,0.5)',
    alignSelf: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 25,
    fontWeight: '800',
    letterSpacing: 2,
    lineHeight: 31,
    textAlign: 'center',
    color: theme.colors.text.primary,
  },
  tagline: {
    marginTop: 4,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 3,
    lineHeight: 16,
    textAlign: 'center',
    color: theme.colors.text.secondary,
  },
  chipRow: { marginTop: 14, flexDirection: 'row', alignItems: 'center', gap: 10 },
  chipRowTight: { marginTop: 8, flexDirection: 'row', alignItems: 'center', gap: 10 },
  statsRow: { marginTop: 12, flexDirection: 'row', alignItems: 'stretch', gap: 10 },
  statSlot: { flexGrow: 1, flexBasis: 0 },
  hint: {
    marginTop: 14,
    marginBottom: 10,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.2,
    lineHeight: 13,
    textAlign: 'center',
    color: theme.colors.text.muted,
  },
  secondary: { marginTop: 12 },
});

export default MenuScreen;
