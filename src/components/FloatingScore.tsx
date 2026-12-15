import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text } from 'react-native';

type Props = {
  token: number;
  amount: number;
  color: string;
};

/** The rising +120 label. Transform and opacity only, native driver. */
function FloatingScore({ token, amount, color }: Props) {
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!token || amount <= 0) {
      return;
    }
    progress.setValue(0);
    const animation = Animated.timing(progress, {
      toValue: 1,
      duration: 520,
      useNativeDriver: true,
    });
    animation.start();
    return () => {
      animation.stop();
    };
  }, [amount, progress, token]);

  if (!token || amount <= 0) {
    return null;
  }

  const translateY = progress.interpolate({ inputRange: [0, 1], outputRange: [0, -36] });
  const opacity = progress.interpolate({ inputRange: [0, 0.2, 1], outputRange: [0, 1, 0] });

  return (
    <Animated.View pointerEvents="none" style={[styles.wrap, { opacity, transform: [{ translateY }] }]}>
      <Text style={[styles.text, { color }]}>{'+' + amount}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: { position: 'absolute', top: 6, alignSelf: 'center' },
  text: { fontSize: 20, fontWeight: '900', letterSpacing: 1 },
});

export default React.memo(FloatingScore);
