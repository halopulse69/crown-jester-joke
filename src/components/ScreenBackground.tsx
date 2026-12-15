import React from 'react';
import { ImageBackground, StyleSheet, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import assets from '../assets';
import theme from '../constants/theme';

export type BackgroundVariant = 'loader' | 'menu' | 'game' | 'result' | 'notes';

/**
 * bg_game is the only background in the app. The five overlay recipes that tell
 * the screens apart live here and nowhere else.
 */
const OVERLAYS: Record<BackgroundVariant, string[]> = {
  loader: theme.gradients.loader,
  menu: ['rgba(11,11,15,0.18)', 'rgba(11,11,15,0.58)', 'rgba(20,20,24,0.94)'],
  game: theme.gradients.game,
  result: theme.gradients.result,
  notes: theme.gradients.notes,
};

type Props = {
  variant: BackgroundVariant;
  children: React.ReactNode;
};

function ScreenBackground({ variant, children }: Props) {
  return (
    <ImageBackground source={assets.bgGame} style={styles.fill} resizeMode="cover">
      <LinearGradient
        colors={OVERLAYS[variant]}
        start={{ x: 0.1, y: 0 }}
        end={{ x: 0.9, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.fill}>{children}</View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: 'transparent' },
});

export default React.memo(ScreenBackground);
