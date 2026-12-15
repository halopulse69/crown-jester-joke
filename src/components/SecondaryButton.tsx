import React, { useCallback, useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text } from 'react-native';
import theme from '../constants/theme';

type Props = {
  label: string;
  onPress: () => void;
  width?: number | string;
  height?: number;
};

const HIT = { top: 8, bottom: 8, left: 8, right: 8 };

/** Outline button. Text only, on purpose: a clean caption beats a crooked glyph. */
function SecondaryButton({ label, onPress, width = '100%', height = 48 }: Props) {
  const scale = useRef(new Animated.Value(1)).current;

  const pressIn = useCallback(() => {
    Animated.spring(scale, {
      toValue: 0.96,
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
      style={[styles.press, { width: width as number, height }]}>
      <Animated.View
        pointerEvents="box-none"
        style={[styles.shell, { height, transform: [{ scale }] }]}>
        <Text style={styles.label} numberOfLines={1}>
          {label}
        </Text>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  press: { alignItems: 'stretch' },
  shell: {
    width: '100%',
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(245,215,122,0.3)',
    backgroundColor: theme.colors.ui.glass,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 2,
    lineHeight: 20,
    color: theme.colors.gold.light,
  },
});

export default React.memo(SecondaryButton);
