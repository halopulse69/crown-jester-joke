import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import theme from '../constants/theme';

type Props = {
  children: React.ReactNode;
  radius?: number;
  glow?: boolean;
  style?: ViewStyle;
};

/** The skeuomorphic surface: lacquer panel, brass hairline, optional gold glow. */
function BrassPanel({ children, radius = theme.radius.xl, glow = false, style }: Props) {
  return (
    <View
      style={[
        styles.panel,
        { borderRadius: radius },
        glow ? theme.shadows.card : null,
        style,
      ]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    backgroundColor: theme.colors.bg.tertiary,
    borderWidth: 1,
    borderColor: theme.colors.ui.brass,
    overflow: 'hidden',
  },
});

export default React.memo(BrassPanel);
