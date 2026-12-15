import React, { useCallback, useEffect, useRef } from 'react';
import { Animated, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { relicSprites } from '../assets';
import theme from '../constants/theme';
import type { ButtonIcon } from './PrimaryButton';

type Props = {
  label: string;
  Glyph: ButtonIcon;
  hintsOn: boolean;
  shelf: number[];
  width: number;
  height: number;
  flashToken: number;
  onPress: () => void;
};

const HIT = { top: 8, bottom: 8, left: 8, right: 8 };

/**
 * One display cabinet: wood frame, brass border, felt panel, engraved plaque —
 * four depth layers over the vault background.
 */
function DisplayCabinet({
  label,
  Glyph,
  hintsOn,
  shelf,
  width,
  height,
  flashToken,
  onPress,
}: Props) {
  const scale = useRef(new Animated.Value(1)).current;
  const flash = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!flashToken) {
      return;
    }
    flash.setValue(1);
    const animation = Animated.timing(flash, {
      toValue: 0,
      duration: 420,
      useNativeDriver: true,
    });
    animation.start();
    return () => {
      animation.stop();
    };
  }, [flash, flashToken]);

  const pressIn = useCallback(() => {
    Animated.spring(scale, {
      toValue: 0.97,
      tension: theme.animation.press.tension,
      friction: theme.animation.press.friction,
      useNativeDriver: true,
    }).start();
  }, [scale]);

  const pressOut = useCallback(() => {
    Animated.spring(scale, {
      toValue: 1,
      tension: theme.animation.spring.tension,
      friction: theme.animation.spring.friction,
      useNativeDriver: true,
    }).start();
  }, [scale]);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      hitSlop={HIT}
      onPress={onPress}
      onPressIn={pressIn}
      onPressOut={pressOut}
      style={[styles.press, { width, height }]}>
      <Animated.View
        pointerEvents="box-none"
        style={[styles.frame, { width, height, transform: [{ scale }] }]}>
        <View style={styles.rail} />
        <Animated.View pointerEvents="none" style={[styles.flash, { opacity: flash }]} />
        <View style={styles.felt}>
          <View style={styles.shelfRow}>
            {shelf.map(function (spriteIndex, position) {
              return (
                <Image
                  key={label + '-' + position}
                  source={relicSprites[spriteIndex]}
                  style={styles.thumb}
                  resizeMode="contain"
                />
              );
            })}
          </View>
          {shelf.length === 0 ? (
            <Text style={styles.empty} numberOfLines={2}>
              EMPTY SHELF
            </Text>
          ) : null}
        </View>
        <View style={styles.plaque}>
          {hintsOn ? (
            <Text style={styles.plaqueText} numberOfLines={1}>
              {label}
            </Text>
          ) : (
            <Glyph size={14} color={theme.colors.gold.light} strokeWidth={2.4} />
          )}
        </View>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  press: { alignItems: 'stretch' },
  frame: {
    borderRadius: theme.radius.lg,
    borderWidth: 2,
    borderColor: 'rgba(212,175,55,0.45)',
    backgroundColor: theme.colors.bg.tertiary,
    overflow: 'hidden',
    paddingTop: 3,
    paddingHorizontal: 5,
    paddingBottom: 5,
  },
  rail: {
    height: 3,
    borderRadius: 2,
    backgroundColor: theme.colors.gold.primary,
    opacity: 0.6,
    marginBottom: 4,
  },
  flash: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(245,215,122,0.3)',
  },
  felt: {
    flexGrow: 1,
    flexShrink: 1,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.bg.accent,
    borderWidth: 1,
    borderColor: 'rgba(212,175,55,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  shelfRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 2 },
  thumb: { width: 24, height: 24, opacity: 0.78 },
  empty: {
    fontSize: 8,
    fontWeight: '700',
    letterSpacing: 0.8,
    lineHeight: 11,
    textAlign: 'center',
    color: 'rgba(140,130,112,0.75)',
  },
  plaque: {
    marginTop: 4,
    height: 22,
    borderRadius: 4,
    backgroundColor: 'rgba(212,175,55,0.14)',
    borderWidth: 1,
    borderColor: 'rgba(212,175,55,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  plaqueText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
    lineHeight: 13,
    color: theme.colors.gold.light,
  },
});

export default React.memo(DisplayCabinet);
