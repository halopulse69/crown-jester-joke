import React from 'react';
import { StyleSheet, View } from 'react-native';
import theme from '../constants/theme';

type Props = {
  /** 0..1 of the exhibition still left. */
  progress: number;
};

/**
 * The 6px exhibition bar. The fill is sized by flex straight from the tick
 * value, so no animation driver ever touches a layout property.
 */
function TimerRibbon({ progress }: Props) {
  const left = Math.max(0, Math.min(1, progress));
  let color = theme.colors.status.win;
  if (left <= 0.2) {
    color = theme.colors.status.lose;
  } else if (left <= 0.4) {
    color = theme.colors.gold.primary;
  }
  return (
    <View style={styles.track}>
      <View style={[styles.fill, { flexGrow: left, backgroundColor: color }]} />
      <View style={[styles.rest, { flexGrow: 1 - left }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: 6,
    width: '100%',
    flexDirection: 'row',
    backgroundColor: 'rgba(245,215,122,0.12)',
  },
  fill: { height: 6, flexBasis: 0, flexShrink: 1 },
  rest: { height: 6, flexBasis: 0, flexShrink: 1, backgroundColor: 'transparent' },
});

export default React.memo(TimerRibbon);
