import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import theme from '../constants/theme';

type Props = {
  title: string;
  subtitle?: string;
  leftSlot?: React.ReactNode;
  rightSlot?: React.ReactNode;
  titleColor?: string;
};

/**
 * One header for every screen. Slots change, styling never does, so Menu, Game,
 * GameOver and the curator notes cannot drift apart.
 */
function ScreenHeader({ title, subtitle, leftSlot, rightSlot, titleColor }: Props) {
  return (
    <View style={styles.header}>
      <View style={styles.side}>{leftSlot}</View>
      <View style={styles.center}>
        <Text
          style={[styles.title, titleColor ? { color: titleColor } : null]}
          numberOfLines={1}>
          {title}
        </Text>
        {subtitle ? (
          <Text style={styles.subtitle} numberOfLines={1}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      <View style={styles.side}>{rightSlot}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingTop: 44,
    minHeight: 96,
    paddingBottom: 8,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(0,0,0,0.34)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(212,175,55,0.28)',
  },
  side: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 6 },
  title: {
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 2,
    lineHeight: 20,
    color: theme.colors.gold.light,
    textAlign: 'center',
  },
  subtitle: {
    marginTop: 3,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.6,
    lineHeight: 13,
    color: theme.colors.text.muted,
    textAlign: 'center',
  },
});

export default React.memo(ScreenHeader);
