import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import theme from '../constants/theme';

type Props = {
  value: number | string;
  label: string;
  valueColor: string;
};

/**
 * One stat-card design, reused on Menu and GameOver. No raster icon: an accent
 * dot carries the semantics, so every pill in a row is the same shape and size.
 * A card with nothing to show renders null instead of an empty box.
 */
function StatCard({ value, label, valueColor }: Props) {
  const empty = value === 0 || value === '0' || value === '';
  if (empty) {
    return null;
  }
  return (
    <View style={[styles.card, { borderColor: valueColor + '55' }]}>
      <View style={[styles.accentDot, { backgroundColor: valueColor }]} />
      <Text style={[styles.value, { color: valueColor }]} numberOfLines={1}>
        {String(value)}
      </Text>
      <Text style={styles.label} numberOfLines={1}>
        {label}
      </Text>
    </View>
  );
}

export function statRowVisible(values: Array<number | string>): boolean {
  const shown = values.filter(function (value) {
    return !(value === 0 || value === '0' || value === '');
  });
  return shown.length >= 2;
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    paddingVertical: 12,
    paddingHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    backgroundColor: 'rgba(20,20,24,0.88)',
  },
  accentDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginBottom: 7,
  },
  value: {
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  label: {
    marginTop: 3,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.4,
    color: theme.colors.text.muted,
  },
});

export default React.memo(StatCard);
