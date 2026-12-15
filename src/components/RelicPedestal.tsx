import React, { useEffect, useRef } from 'react';
import { Animated, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Ellipse, Line, Polygon } from 'react-native-svg';
import { relicSprites } from '../assets';
import theme from '../constants/theme';
import { traitForCriterion } from '../game/rules';
import type { Criterion, Relic } from '../game/types';
import TraitChip from './TraitChip';

type Props = {
  relic: Relic;
  criterion: Criterion;
  flipped: boolean;
  size: number;
  shakeToken: number;
  onMendCrack: (crackId: number) => void;
};

const HIT = { top: 8, bottom: 8, left: 8, right: 8 };
const CRACK_TAP = 40;

/**
 * The lit pedestal: spotlight cone, the relic sprite drawn straight over the
 * background (no masking bubble), the crack overlay and the trait strip.
 */
function RelicPedestal({ relic, criterion, flipped, size, shakeToken, onMendCrack }: Props) {
  const shake = useRef(new Animated.Value(0)).current;
  const enter = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    enter.setValue(0);
    const animation = Animated.spring(enter, {
      toValue: 1,
      tension: 70,
      friction: 9,
      useNativeDriver: true,
    });
    animation.start();
    return () => {
      animation.stop();
    };
  }, [enter, relic.id]);

  useEffect(() => {
    if (!shakeToken) {
      return;
    }
    shake.setValue(0);
    const animation = Animated.sequence([
      Animated.timing(shake, { toValue: 1, duration: 60, useNativeDriver: true }),
      Animated.timing(shake, { toValue: -1, duration: 60, useNativeDriver: true }),
      Animated.timing(shake, { toValue: 1, duration: 60, useNativeDriver: true }),
      Animated.timing(shake, { toValue: 0, duration: 60, useNativeDriver: true }),
    ]);
    animation.start();
    return () => {
      animation.stop();
    };
  }, [shake, shakeToken]);

  const translateX = shake.interpolate({ inputRange: [-1, 1], outputRange: [-8, 8] });
  const scale = enter.interpolate({ inputRange: [0, 1], outputRange: [0.82, 1] });
  const activeTrait = traitForCriterion(relic, criterion);
  const hiddenTrait = relic.obscured && !flipped;

  return (
    <View style={styles.wrap}>
      <View style={[styles.stage, { width: size + 60, height: size + 34 }]}>
        <Svg
          width={size + 60}
          height={size + 34}
          viewBox="0 0 220 200"
          style={StyleSheet.absoluteFill}>
          <Polygon points="86,0 134,0 196,166 24,166" fill="#F5D77A" opacity="0.07" />
          <Ellipse cx="110" cy="172" rx="56" ry="11" fill="#000000" opacity="0.5" />
        </Svg>
        <Animated.View
          pointerEvents="box-none"
          style={[styles.relicBox, { width: size, height: size, transform: [{ translateX }, { scale }] }]}>
          <Image source={relicSprites[relic.spriteIndex]} style={styles.sprite} resizeMode="contain" />
          {relic.cracks.length > 0 ? (
            <Svg width={size} height={size} style={StyleSheet.absoluteFill} pointerEvents="none">
              {relic.cracks.map(function (crack) {
                return (
                  <Line
                    key={'seam-' + crack.id}
                    x1={crack.x1 * size}
                    y1={crack.y1 * size}
                    x2={crack.x2 * size}
                    y2={crack.y2 * size}
                    stroke={crack.mended ? theme.colors.gold.primary : '#0B0B0F'}
                    strokeWidth={crack.mended ? 3 : 4}
                    strokeLinecap="round"
                    opacity={crack.mended ? 0.95 : 0.9}
                  />
                );
              })}
            </Svg>
          ) : null}
          {relic.cracks.map(function (crack) {
            if (crack.mended) {
              return null;
            }
            const cx = ((crack.x1 + crack.x2) / 2) * size - CRACK_TAP / 2;
            const cy = ((crack.y1 + crack.y2) / 2) * size - CRACK_TAP / 2;
            return (
              <Pressable
                key={'tap-' + crack.id}
                accessibilityRole="button"
                accessibilityLabel="MEND CRACK"
                hitSlop={HIT}
                onPress={() => onMendCrack(crack.id)}
                style={[styles.crackTap, { left: cx, top: cy }]}
              />
            );
          })}
        </Animated.View>
        {flipped ? (
          <View style={[styles.hallmark, relic.forged ? styles.hallmarkFake : styles.hallmarkReal]}>
            <Text
              style={[
                styles.hallmarkText,
                { color: relic.forged ? theme.colors.status.fake : theme.colors.status.win },
              ]}
              numberOfLines={1}>
              {relic.forged ? 'BELL-CAP HALLMARK' : 'ROYAL HALLMARK'}
            </Text>
          </View>
        ) : null}
      </View>

      <View style={styles.traits}>
        <TraitChip
          caption="MATERIAL"
          value={relic.material}
          active={criterion === 'MATERIAL'}
          hidden={hiddenTrait && activeTrait === relic.material}
        />
        <TraitChip
          caption="CREST"
          value={relic.crest}
          active={criterion === 'CREST'}
          hidden={hiddenTrait && activeTrait === relic.crest}
        />
        <TraitChip
          caption="ERA"
          value={relic.era}
          active={criterion === 'ERA'}
          hidden={hiddenTrait && activeTrait === relic.era}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', justifyContent: 'center' },
  stage: { alignItems: 'center', justifyContent: 'center' },
  relicBox: { alignItems: 'center', justifyContent: 'center' },
  sprite: { width: '100%', height: '100%' },
  crackTap: {
    position: 'absolute',
    width: CRACK_TAP,
    height: CRACK_TAP,
    borderRadius: CRACK_TAP / 2,
    borderWidth: 1,
    borderColor: 'rgba(192,57,43,0.55)',
    backgroundColor: 'rgba(192,57,43,0.12)',
  },
  hallmark: {
    position: 'absolute',
    bottom: 0,
    paddingHorizontal: 10,
    height: 22,
    borderRadius: 11,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hallmarkReal: { backgroundColor: 'rgba(62,158,140,0.16)', borderColor: 'rgba(62,158,140,0.6)' },
  hallmarkFake: { backgroundColor: 'rgba(217,123,77,0.18)', borderColor: 'rgba(217,123,77,0.7)' },
  hallmarkText: { fontSize: 9, fontWeight: '800', letterSpacing: 1.2, lineHeight: 12 },
  traits: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
});

export default React.memo(RelicPedestal);
