import React, { useCallback, useRef } from 'react';
import { Animated, Image, ImageBackground, ImageSourcePropType, Pressable, StyleSheet } from 'react-native';
import assets from '../assets';
import theme from '../constants/theme';
import type { ButtonIcon } from './PrimaryButton';

type Props = {
  onPress: () => void;
  label: string;
  source?: ImageSourcePropType;
  Icon?: ButtonIcon;
  size?: number;
};

const HIT = { top: 8, bottom: 8, left: 8, right: 8 };
const GLYPH = 24;

/** 44-48px round plate used for home, pause and the curator notes shortcut. */
function RoundIconButton({ onPress, label, source, Icon, size = 46 }: Props) {
  const scale = useRef(new Animated.Value(1)).current;

  const pressIn = useCallback(() => {
    Animated.spring(scale, {
      toValue: 0.92,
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
      style={[styles.press, { width: size, height: size }]}>
      <Animated.View
        pointerEvents="box-none"
        style={[styles.shell, { width: size, height: size, borderRadius: size / 2, transform: [{ scale }] }]}>
        <ImageBackground
          source={assets.buttonRound}
          resizeMode="contain"
          style={styles.plate}>
          {source ? <Image source={source} style={styles.glyph} resizeMode="contain" /> : null}
          {!source && Icon ? <Icon size={GLYPH} color={theme.colors.gold.light} strokeWidth={2.2} /> : null}
        </ImageBackground>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  press: { alignItems: 'center', justifyContent: 'center' },
  shell: {
    borderWidth: 1,
    borderColor: 'rgba(212,175,55,0.4)',
    backgroundColor: 'rgba(20,20,24,0.86)',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  plate: { width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center' },
  glyph: { width: GLYPH, height: GLYPH },
});

export default React.memo(RoundIconButton);
