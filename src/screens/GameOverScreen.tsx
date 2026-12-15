import React, { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, Text, View } from 'react-native';
import { Crown, RefreshCw } from 'lucide-react-native';
import Svg, { Rect } from 'react-native-svg';
import PrimaryButton from '../components/PrimaryButton';
import RoundIconButton from '../components/RoundIconButton';
import ScreenBackground from '../components/ScreenBackground';
import ScreenHeader from '../components/ScreenHeader';
import SecondaryButton from '../components/SecondaryButton';
import VerdictCard from '../components/VerdictCard';
import theme from '../constants/theme';
import { rankTitle } from '../game/tiers';
import type { RoundSummary } from '../game/types';
import assets from '../assets';

type Props = {
  summary: RoundSummary;
  onPlayAgain: () => void;
  onMenu: () => void;
};

const CONFETTI = [12, 48, 92, 140, 188, 236, 284, 320];

/** The result screen. Verdict in the vault's own words, then the two routes out. */
function GameOverScreen({ summary, onPlayAgain, onMenu }: Props) {
  const spin = useRef(new Animated.Value(0)).current;
  const celebrate = summary.verdict !== 'JESTER_WINS';

  useEffect(() => {
    if (!celebrate) {
      return;
    }
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(spin, {
          toValue: 1,
          duration: 2600,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(spin, {
          toValue: 0,
          duration: 2600,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => {
      loop.stop();
    };
  }, [celebrate, spin]);

  const drift = spin.interpolate({ inputRange: [0, 1], outputRange: [-6, 10] });
  const twinkle = spin.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0.35, 0.9, 0.35] });

  return (
    <ScreenBackground variant="result">
      <ScreenHeader
        title="CURATOR REPORT"
        subtitle={'TIER ' + summary.tier + ' · ' + rankTitle(summary.tier)}
        leftSlot={<RoundIconButton label="MENU" source={assets.iconHome} onPress={onMenu} size={46} />}
        rightSlot={
          <View style={styles.badge}>
            <Crown size={18} color={theme.colors.gold.primary} strokeWidth={2.4} />
          </View>
        }
      />

      <View style={styles.body}>
        {celebrate ? (
          <Animated.View
            pointerEvents="none"
            style={[styles.confetti, { opacity: twinkle, transform: [{ translateY: drift }] }]}>
            <Svg width={340} height={60}>
              {CONFETTI.map(function (x, index) {
                return (
                  <Rect
                    key={'fleck-' + x}
                    x={x}
                    y={index % 2 === 0 ? 6 : 34}
                    width={3}
                    height={8}
                    rx={1}
                    fill={index % 3 === 0 ? theme.colors.gold.light : theme.colors.gold.primary}
                    opacity={0.7}
                  />
                );
              })}
            </Svg>
          </Animated.View>
        ) : null}

        <VerdictCard summary={summary} />

        <Text style={styles.hint} numberOfLines={1}>
          THE VAULT RESETS AT MIDNIGHT · TRY A LONGER EXHIBITION
        </Text>

        <View style={styles.actions}>
          <PrimaryButton label="PLAY AGAIN" Icon={RefreshCw} onPress={onPlayAgain} height={62} />
          <SecondaryButton label="MENU" onPress={onMenu} />
        </View>
      </View>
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
  body: {
    flexGrow: 1,
    flexShrink: 1,
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 24,
    justifyContent: 'center',
  },
  confetti: { position: 'absolute', top: 0, left: 0, right: 0, alignItems: 'center' },
  hint: {
    marginTop: 16,
    marginBottom: 12,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.2,
    lineHeight: 13,
    textAlign: 'center',
    color: theme.colors.text.muted,
  },
  actions: { width: '100%', gap: 12 },
});

export default GameOverScreen;
