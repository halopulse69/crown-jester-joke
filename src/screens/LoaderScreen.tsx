import React, { useEffect, useRef } from 'react';
import { Animated, Dimensions, Easing, Image, StyleSheet, Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Svg, { Circle } from 'react-native-svg';
import assets from '../assets';
import ScreenBackground from '../components/ScreenBackground';
import { LOADER_DURATION_MS } from '../constants/config';
import theme from '../constants/theme';

type Props = {
  onDone: () => void;
};

const { width: SCREEN_W } = Dimensions.get('window');
const MEDALLION = 176;
const BAR_W = 180;
const SHUTTLE_W = 64;

/**
 * The brand card. No PLAY button, no stat chips, no tap-to-skip: the 8 s timer
 * is the only way out, and the overlay is the darkest in the app.
 */
function LoaderScreen({ onDone }: Props) {
  const enter = useRef(new Animated.Value(0)).current;
  const ring = useRef(new Animated.Value(0)).current;
  const shuttle = useRef(new Animated.Value(0)).current;
  const exit = useRef(new Animated.Value(0)).current;
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    const entry = Animated.spring(enter, {
      toValue: 1,
      tension: 50,
      friction: 7,
      useNativeDriver: true,
    });
    const spin = Animated.loop(
      Animated.timing(ring, {
        toValue: 1,
        duration: 9000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );
    const shuttleLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(shuttle, {
          toValue: 1,
          duration: 1400,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(shuttle, {
          toValue: 0,
          duration: 1400,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
      ]),
    );
    entry.start();
    spin.start();
    shuttleLoop.start();

    const fadeTimer = setTimeout(() => {
      Animated.timing(exit, { toValue: 1, duration: 320, useNativeDriver: true }).start();
    }, LOADER_DURATION_MS - 320);
    const doneTimer = setTimeout(() => {
      onDoneRef.current();
    }, LOADER_DURATION_MS);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
      entry.stop();
      spin.stop();
      shuttleLoop.stop();
    };
  }, [enter, exit, ring, shuttle]);

  const logoScale = enter.interpolate({ inputRange: [0, 1], outputRange: [0.82, 1] });
  const spin = ring.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });
  const shuttleX = shuttle.interpolate({
    inputRange: [0, 1],
    outputRange: [0, BAR_W - SHUTTLE_W],
  });
  const screenOpacity = exit.interpolate({ inputRange: [0, 1], outputRange: [1, 0] });

  return (
    <ScreenBackground variant="loader">
      <Animated.View pointerEvents="none" style={[styles.fill, { opacity: screenOpacity }]}>
        <Svg width={SCREEN_W} height={260} style={styles.blobTop} pointerEvents="none">
          <Circle cx={40} cy={40} r={150} fill={theme.colors.gold.primary} opacity={0.05} />
        </Svg>

        <View style={styles.center}>
          <Animated.View
            pointerEvents="none"
            style={[styles.medallion, { opacity: enter, transform: [{ scale: logoScale }] }]}>
            <Animated.View
              pointerEvents="none"
              style={[styles.ring, { transform: [{ rotate: spin }] }]}>
              <Svg width={MEDALLION} height={MEDALLION}>
                <Circle
                  cx={MEDALLION / 2}
                  cy={MEDALLION / 2}
                  r={78}
                  stroke={theme.colors.gold.primary}
                  strokeWidth={2}
                  strokeDasharray="6 10"
                  fill="none"
                />
              </Svg>
            </Animated.View>
            <Svg width={MEDALLION} height={MEDALLION} style={StyleSheet.absoluteFill}>
              <Circle
                cx={MEDALLION / 2}
                cy={MEDALLION / 2}
                r={66}
                stroke="rgba(245,215,122,0.28)"
                strokeWidth={1}
                fill="none"
              />
            </Svg>
            <Image source={assets.logo} style={styles.logo} resizeMode="contain" />
          </Animated.View>

          <Animated.View pointerEvents="none" style={{ opacity: enter }}>
            <Text style={styles.brandTop}>CROWN JESTER</Text>
            <Text style={styles.brandBottom}>JOKE</Text>
            <Text style={styles.tagline}>THE NIGHT CURATOR</Text>
          </Animated.View>
        </View>

        <View style={styles.footer}>
          <View style={styles.barTrack}>
            <Animated.View
              pointerEvents="none"
              style={[styles.shuttle, { transform: [{ translateX: shuttleX }] }]}>
              <LinearGradient
                colors={theme.gradients.button}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.shuttleFill}
              />
            </Animated.View>
          </View>
          <Text style={styles.loading}>LOADING THE VAULT...</Text>
        </View>

        <Svg width={SCREEN_W} height={220} style={styles.blobBottom} pointerEvents="none">
          <Circle cx={SCREEN_W - 30} cy={160} r={150} fill={theme.colors.gold.primary} opacity={0.05} />
          <Circle cx={60} cy={60} r={2} fill="rgba(245,215,122,0.22)" />
          <Circle cx={130} cy={120} r={1.5} fill="rgba(245,215,122,0.18)" />
          <Circle cx={220} cy={40} r={2} fill="rgba(245,215,122,0.2)" />
          <Circle cx={290} cy={150} r={1.5} fill="rgba(245,215,122,0.16)" />
        </Svg>
      </Animated.View>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  blobTop: { position: 'absolute', top: 0, left: 0 },
  blobBottom: { position: 'absolute', bottom: 0, left: 0 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingTop: 44 },
  medallion: {
    width: MEDALLION,
    height: MEDALLION,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ring: { position: 'absolute', width: MEDALLION, height: MEDALLION },
  logo: { width: 112, height: 112 },
  brandTop: {
    marginTop: 26,
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: 4,
    lineHeight: 36,
    textAlign: 'center',
    color: theme.colors.gold.light,
    textShadowColor: theme.colors.gold.primary,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 16,
  },
  brandBottom: {
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: 10,
    lineHeight: 36,
    textAlign: 'center',
    color: theme.colors.gold.light,
    textShadowColor: theme.colors.gold.primary,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 16,
  },
  tagline: {
    marginTop: 12,
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 3,
    lineHeight: 15,
    textAlign: 'center',
    color: theme.colors.text.secondary,
  },
  footer: { alignItems: 'center', paddingBottom: 64 },
  barTrack: {
    width: BAR_W,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(245,215,122,0.14)',
    overflow: 'hidden',
  },
  shuttle: { width: SHUTTLE_W, height: 4 },
  shuttleFill: { flex: 1, borderRadius: 2 },
  loading: {
    marginTop: 12,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 2,
    lineHeight: 13,
    color: theme.colors.text.muted,
  },
});

export default LoaderScreen;
