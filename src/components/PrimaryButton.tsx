import React, { useCallback, useRef } from 'react';
import { Animated, ImageBackground, Pressable, StyleSheet, Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import type { LucideIcon } from 'lucide-react-native';
import assets from '../assets';
import theme from '../constants/theme';

/** Every icon in the app comes from the one SVG icon library. */
export type ButtonIcon = LucideIcon;

type Props = {
  label: string;
  onPress: () => void;
  Icon?: ButtonIcon;
  disabled?: boolean;
  height?: number;
};

const HIT = { top: 8, bottom: 8, left: 8, right: 8 };
const ICON_SIZE = 24;

/**
 * The gold plate CTA. Pressable is the parent and the Animated.View the child,
 * which is the only press-feedback shape that keeps onPress alive on release
 * builds; the wrapper is box-none so taps always reach the handler.
 */
function PrimaryButton({ label, onPress, Icon, disabled = false, height = 62 }: Props) {
  const scale = useRef(new Animated.Value(1)).current;

  const pressIn = useCallback(() => {
    if (disabled) {
      return;
    }
    Animated.spring(scale, {
      toValue: 0.96,
      tension: theme.animation.press.tension,
      friction: theme.animation.press.friction,
      useNativeDriver: true,
    }).start();
  }, [disabled, scale]);

  const pressOut = useCallback(() => {
    Animated.spring(scale, {
      toValue: 1,
      tension: theme.animation.spring.tension,
      friction: theme.animation.spring.friction,
      useNativeDriver: true,
    }).start();
  }, [scale]);

  const handlePress = useCallback(() => {
    if (!disabled) {
      onPress();
    }
  }, [disabled, onPress]);

  const labelColor = disabled ? 'rgba(245,215,122,0.55)' : '#1A1508';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      hitSlop={HIT}
      onPress={handlePress}
      onPressIn={pressIn}
      onPressOut={pressOut}
      style={[styles.press, { height }]}>
      <Animated.View
        pointerEvents="box-none"
        style={[
          styles.shell,
          { height, transform: [{ scale }] },
          disabled ? styles.shellDisabled : theme.shadows.button,
        ]}>
        <ImageBackground
          source={assets.buttonRect}
          resizeMode="stretch"
          style={styles.plate}
          imageStyle={styles.plateImage}>
          {disabled ? null : (
            <LinearGradient
              colors={theme.gradients.button}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={[StyleSheet.absoluteFill, styles.sheen]}
            />
          )}
          <View style={styles.row}>
            {Icon ? <Icon size={ICON_SIZE} color={labelColor} strokeWidth={2.4} /> : null}
            <Text style={[styles.label, { color: labelColor }]} numberOfLines={1}>
              {label}
            </Text>
          </View>
        </ImageBackground>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  press: { width: '100%' },
  shell: {
    width: '100%',
    borderRadius: theme.radius.xl,
    overflow: 'hidden',
  },
  shellDisabled: {
    backgroundColor: 'rgba(28,28,36,0.9)',
    borderWidth: 1,
    borderColor: 'rgba(245,215,122,0.2)',
    opacity: 0.55,
  },
  plate: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  plateImage: { borderRadius: theme.radius.xl },
  sheen: { opacity: 0.92, borderRadius: theme.radius.xl },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingHorizontal: 18,
  },
  label: {
    fontSize: 17,
    fontWeight: '900',
    letterSpacing: 2,
    lineHeight: ICON_SIZE,
  },
});

export default React.memo(PrimaryButton);
