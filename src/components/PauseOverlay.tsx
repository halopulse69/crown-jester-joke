import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Play } from 'lucide-react-native';
import theme from '../constants/theme';
import BrassPanel from './BrassPanel';
import PrimaryButton from './PrimaryButton';
import SecondaryButton from './SecondaryButton';

type Props = {
  visible: boolean;
  onResume: () => void;
  onMenu: () => void;
};

/** Everything stops while this is open: timer, loops and the relic queue. */
function PauseOverlay({ visible, onResume, onMenu }: Props) {
  if (!visible) {
    return null;
  }
  return (
    <View style={styles.overlay}>
      <BrassPanel glow radius={theme.radius.xxl} style={styles.card}>
        <Text style={styles.title} numberOfLines={1}>
          VAULT ON HOLD
        </Text>
        <Text style={styles.note} numberOfLines={2}>
          THE EXHIBITION CLOCK IS STOPPED
        </Text>
        <View style={styles.actions}>
          <PrimaryButton label="RESUME" Icon={Play} onPress={onResume} height={56} />
          <SecondaryButton label="MENU" onPress={onMenu} />
        </View>
      </BrassPanel>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: theme.colors.ui.overlay,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  card: { width: '100%', maxWidth: 320, padding: 20, alignItems: 'center' },
  title: {
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: 2,
    lineHeight: 26,
    color: theme.colors.gold.light,
  },
  note: {
    marginTop: 6,
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 1.4,
    lineHeight: 15,
    textAlign: 'center',
    color: theme.colors.text.secondary,
  },
  actions: { marginTop: 18, width: '100%', gap: 12 },
});

export default React.memo(PauseOverlay);
