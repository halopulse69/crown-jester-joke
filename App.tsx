/**
 * CrownJesterJoke — the night curator of the royal vault.
 * App.tsx owns the screen state machine and nothing else; every screen is
 * self-contained and talks back only through its navigation callbacks.
 */
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Animated, BackHandler, StatusBar, StyleSheet, View } from 'react-native';
import GameOverScreen from './src/screens/GameOverScreen';
import GameScreen from './src/screens/GameScreen';
import HowToPlayScreen from './src/screens/HowToPlayScreen';
import LoaderScreen from './src/screens/LoaderScreen';
import MenuScreen from './src/screens/MenuScreen';
import theme from './src/constants/theme';
import { backTarget } from './src/game/routes';
import type { Screen } from './src/game/routes';
import type { RoundSummary } from './src/game/types';

function App(): React.JSX.Element {
  const [screen, setScreen] = useState<Screen>('loader');
  const [summary, setSummary] = useState<RoundSummary | null>(null);
  const [runToken, setRunToken] = useState(0);
  const fade = useRef(new Animated.Value(1)).current;
  const screenRef = useRef<Screen>(screen);
  screenRef.current = screen;

  // Every screen change cross-fades instead of snapping.
  useEffect(() => {
    fade.setValue(0);
    const animation = Animated.timing(fade, {
      toValue: 1,
      duration: theme.animation.fade,
      useNativeDriver: true,
    });
    animation.start();
    return () => {
      animation.stop();
    };
  }, [fade, screen, runToken]);

  // Back returns to Menu; Back on Menu lets Android close the app.
  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      const target = backTarget(screenRef.current);
      if (target) {
        setScreen(target);
        return true;
      }
      return false;
    });
    return () => {
      subscription.remove();
    };
  }, []);

  const goMenu = useCallback(() => {
    setScreen('menu');
  }, []);

  const goHowTo = useCallback(() => {
    setScreen('howto');
  }, []);

  const startRound = useCallback(() => {
    setSummary(null);
    setRunToken(token => token + 1);
    setScreen('game');
  }, []);

  const handleGameOver = useCallback((result: RoundSummary) => {
    setSummary(result);
    setScreen('gameover');
  }, []);

  let content: React.ReactNode = null;
  if (screen === 'loader') {
    content = <LoaderScreen onDone={goMenu} />;
  } else if (screen === 'menu') {
    content = <MenuScreen onPlay={startRound} onHowTo={goHowTo} />;
  } else if (screen === 'game') {
    content = (
      <GameScreen key={'round-' + runToken} onGameOver={handleGameOver} onMenu={goMenu} />
    );
  } else if (screen === 'gameover' && summary) {
    content = (
      <GameOverScreen summary={summary} onPlayAgain={startRound} onMenu={goMenu} />
    );
  } else if (screen === 'howto') {
    content = <HowToPlayScreen onMenu={goMenu} />;
  } else {
    content = <MenuScreen onPlay={startRound} onHowTo={goHowTo} />;
  }

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      <Animated.View style={[styles.root, { opacity: fade }]} pointerEvents="box-none">
        {content}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: theme.colors.bg.primary },
});

export default App;
