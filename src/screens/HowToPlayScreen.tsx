import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import assets, { relicSprites } from '../assets';
import RoundIconButton from '../components/RoundIconButton';
import RuleCard from '../components/RuleCard';
import ScreenBackground from '../components/ScreenBackground';
import ScreenHeader from '../components/ScreenHeader';
import SecondaryButton from '../components/SecondaryButton';
import theme from '../constants/theme';
import { FLIP_COST_MS, SLIP_LIMIT } from '../constants/config';

type Props = {
  onMenu: () => void;
};

const RULES = [
  {
    title: 'READ THE PLAQUE',
    body: 'The banner names the sorting rule: material, crest or era. It changes every exhibit tier.',
  },
  {
    title: 'MEND BEFORE YOU FILE',
    body: 'Tap every crack on a chipped relic. Filing a broken relic is a slip.',
  },
  {
    title: 'FLIP WHEN IN DOUBT',
    body:
      'A worn hallmark shows as ? . FLIP RELIC reveals it and costs ' +
      (FLIP_COST_MS / 1000).toFixed(1) +
      ' s.',
  },
  {
    title: 'CATCH THE FAKES',
    body: 'A bell-cap hallmark means the jester forged it. Send it to the trunk, never to a cabinet.',
  },
];

/** The curator notes. One tap from Menu, one tap back. */
function HowToPlayScreen({ onMenu }: Props) {
  return (
    <ScreenBackground variant="notes">
      <ScreenHeader
        title="CURATORS NOTES"
        subtitle="HOW THE NIGHT SHIFT WORKS"
        leftSlot={<RoundIconButton label="MENU" source={assets.iconHome} onPress={onMenu} size={46} />}
      />

      <View style={styles.body}>
        <View style={styles.cards}>
          {RULES.map(function (rule, index) {
            return (
              <RuleCard key={rule.title} index={index + 1} title={rule.title} body={rule.body} />
            );
          })}
        </View>

        <Text style={styles.collectionCaption} numberOfLines={1}>
          RELICS OF THE VAULT
        </Text>
        <View style={styles.collection}>
          {relicSprites.map(function (sprite, index) {
            return (
              <View key={'relic-' + index} style={styles.relicSlot}>
                <Image source={sprite} style={styles.relic} resizeMode="contain" />
              </View>
            );
          })}
        </View>

        <Text style={styles.footer} numberOfLines={1}>
          {SLIP_LIMIT + ' SLIPS CLOSE THE VAULT'}
        </Text>
        <SecondaryButton label="MENU" onPress={onMenu} />
      </View>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  body: {
    flexGrow: 1,
    flexShrink: 1,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 22,
    justifyContent: 'space-between',
  },
  cards: { gap: 8 },
  collectionCaption: {
    marginTop: 12,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.8,
    lineHeight: 13,
    textAlign: 'center',
    color: theme.colors.text.muted,
  },
  collection: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  relicSlot: {
    width: 52,
    height: 52,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(212,175,55,0.26)',
    backgroundColor: 'rgba(20,20,24,0.8)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  relic: { width: 40, height: 40 },
  footer: {
    marginTop: 14,
    marginBottom: 10,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.6,
    lineHeight: 15,
    textAlign: 'center',
    color: theme.colors.text.secondary,
  },
});

export default HowToPlayScreen;
