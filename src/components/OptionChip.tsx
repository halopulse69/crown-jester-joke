import React, { useCallback, useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text } from 'react-native';
import theme from '../constants/theme';

type Props = {
  label: string;
  active: boolean;
  onPress: () => void;
};

const HIT = { top: 8, bottom: 8, left: 8, right: 8 };

/** A real setting, not decoration: each chip changes the next run. */
function OptionChip({ label, active, onPress }: Props) {
  const scale = useRef(new Animated.Value(1)).current;

  const pressIn = useCallback(() => {
    Animated.spring(scale, {
      toValue: 0.94,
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
      style={styles.press}>
      <Animated.View
        pointerEvents="box-none"
        style={[
          styles.chip,
          active ? styles.chipActive : styles.chipIdle,
          { transform: [{ scale }] },
        ]}>
        <Text style={[styles.text, active ? styles.textActive : styles.textIdle]}>{label}</Text>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  press: { height: 42, flex: 1 },
  chip: {
    height: 42,
    width: '100%',
    borderRadius: 21,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipIdle: {
    backgroundColor: 'rgba(28,28,36,0.9)',
    borderColor: 'rgba(245,215,122,0.18)',
  },
  chipActive: {
    backgroundColor: 'rgba(212,175,55,0.16)',
    borderColor: theme.colors.gold.primary,
  },
  text: { fontSize: 12, fontWeight: '800', letterSpacing: 1.4, lineHeight: 16 },
  textIdle: { color: theme.colors.text.secondary },
  textActive: { color: theme.colors.gold.light },
});

export default React.memo(OptionChip);
