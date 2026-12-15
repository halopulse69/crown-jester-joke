import React, { useCallback, useEffect, useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import theme from '../constants/theme';

type Props = {
  onPress: () => void;
  flashToken: number;
  width?: number;
  height?: number;
};

const HIT = { top: 8, bottom: 8, left: 8, right: 8 };

/** The fourth drop target: everything the jester forged goes in here. */
function JesterTrunk({ onPress, flashToken, width = 104, height = 86 }: Props) {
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
      toValue: 0.95,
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

  const artW = width - 10;
  const artH = height - 30;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="JESTER TRUNK"
      hitSlop={HIT}
      onPress={onPress}
      onPressIn={pressIn}
      onPressOut={pressOut}
      style={[styles.press, { width, height }]}>
      <Animated.View
        pointerEvents="box-none"
        style={[styles.shell, { width, height, transform: [{ scale }] }]}>
        <Animated.View pointerEvents="none" style={[styles.flash, { opacity: flash }]} />
        <Svg width={artW} height={artH} viewBox="0 0 94 56">
          <Rect x="2" y="16" width="90" height="38" rx="6" fill="#1E1A14" stroke="#D4AF37" strokeWidth="2" />
          <Path d="M6 18 Q47 -2 88 18" fill="#241F17" stroke="#D4AF37" strokeWidth="2" />
          <Rect x="20" y="16" width="6" height="38" fill="#D4AF37" opacity="0.55" />
          <Rect x="68" y="16" width="6" height="38" fill="#D4AF37" opacity="0.55" />
          <Rect x="40" y="28" width="14" height="12" rx="2" fill="#D4AF37" />
          <Circle cx="47" cy="34" r="2.4" fill="#1E1A14" />
          <Circle cx="12" cy="10" r="4" fill="#C0392B" opacity="0.85" />
          <Circle cx="82" cy="10" r="4" fill="#3E9E8C" opacity="0.85" />
        </Svg>
        <View style={styles.plaque}>
          <Text style={styles.plaqueText} numberOfLines={1}>
            JESTER
          </Text>
        </View>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  press: { alignItems: 'center', justifyContent: 'center' },
  shell: {
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(212,175,55,0.35)',
    backgroundColor: 'rgba(20,20,24,0.8)',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    paddingTop: 2,
  },
  flash: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(217,123,77,0.35)',
  },
  plaque: {
    marginTop: 2,
    paddingHorizontal: 8,
    height: 18,
    borderRadius: 4,
    backgroundColor: 'rgba(217,123,77,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  plaqueText: {
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.2,
    lineHeight: 12,
    color: theme.colors.status.fake,
  },
});

export default React.memo(JesterTrunk);
