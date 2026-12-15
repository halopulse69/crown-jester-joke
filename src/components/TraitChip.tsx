import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import theme from '../constants/theme';

type Props = {
  caption: string;
  value: string;
  active: boolean;
  hidden: boolean;
};

/** One readable trait of the relic on the pedestal. `?` until it is flipped. */
function TraitChip({ caption, value, active, hidden }: Props) {
  const shown = hidden ? '?' : value;
  const valueColor = hidden
    ? theme.colors.status.lose
    : active
    ? theme.colors.gold.light
    : theme.colors.text.secondary;
  return (
    <View style={[styles.chip, active ? styles.chipActive : styles.chipIdle]}>
      <Text style={styles.caption} numberOfLines={1}>
        {caption}
      </Text>
      <Text style={[styles.value, { color: valueColor }]} numberOfLines={1}>
        {shown}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    minWidth: 78,
    height: 44,
    paddingHorizontal: 10,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipIdle: {
    backgroundColor: 'rgba(20,20,24,0.78)',
    borderColor: 'rgba(245,215,122,0.14)',
  },
  chipActive: {
    backgroundColor: 'rgba(212,175,55,0.14)',
    borderColor: 'rgba(212,175,55,0.6)',
  },
  caption: {
    fontSize: 8,
    fontWeight: '700',
    letterSpacing: 1.2,
    lineHeight: 11,
    color: theme.colors.text.muted,
  },
  value: {
    marginTop: 2,
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 1,
    lineHeight: 17,
  },
});

export default React.memo(TraitChip);
