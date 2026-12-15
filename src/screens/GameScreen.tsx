import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Dimensions, StyleSheet, Text, View } from 'react-native';
import { Bird, Crown, Flower, RefreshCw } from 'lucide-react-native';
import assets from '../assets';
import CuratorStatStrip from '../components/CuratorStatStrip';
import DisplayCabinet from '../components/DisplayCabinet';
import FloatingScore from '../components/FloatingScore';
import JesterTrunk from '../components/JesterTrunk';
import PauseOverlay from '../components/PauseOverlay';
import PrimaryButton from '../components/PrimaryButton';
import RelicPedestal from '../components/RelicPedestal';
import RoundIconButton from '../components/RoundIconButton';
import ScreenBackground from '../components/ScreenBackground';
import ScreenHeader from '../components/ScreenHeader';
import SecondaryButton from '../components/SecondaryButton';
import TimerRibbon from '../components/TimerRibbon';
import theme from '../constants/theme';
import { CRITERION_BANNER, criterionForTier, slotLabels } from '../game/rules';
import { formatClock } from '../game/scoring';
import type { RoundSummary, Target } from '../game/types';
import useGameRound from '../hooks/useGameRound';
import useProgress from '../hooks/useProgress';
import type { ButtonIcon } from '../components/PrimaryButton';

type Props = {
  onGameOver: (summary: RoundSummary) => void;
  onMenu: () => void;
};

const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get('window');

// Board geometry — the frame is part of the width, so the cases are derived
// from the inner area and never stick out of their parent.
const BOARD_MAX_W = Math.min(SCREEN_W - 32, 380);
const PAD = 6;
const BORDER = 2;
const BOARD_FRAME = PAD + BORDER;
const COLS = 3;
const GAP = 8;
const CASE_W = Math.floor((BOARD_MAX_W - 2 * BOARD_FRAME - GAP * (COLS - 1)) / COLS);
const BOARD_W = CASE_W * COLS + GAP * (COLS - 1) + 2 * BOARD_FRAME;

// Vertical budget: header + ribbon + stat strip + controls are fixed, the
// exhibit board takes the rest and sizes the relic from what is left.
const FIXED_CHROME = 92 + 6 + 48 + 95;
const AREA_H = Math.max(260, SCREEN_H - FIXED_CHROME);
const CASE_H = Math.max(92, Math.min(118, Math.round(AREA_H * 0.28)));
const TRUNK_H = Math.max(72, Math.min(88, Math.round(AREA_H * 0.22)));
const PEDESTAL_H = Math.max(140, AREA_H - CASE_H - TRUNK_H - 16);
const RELIC_SIZE = Math.max(72, Math.min(130, PEDESTAL_H - 86));

const SLOT_GLYPHS: ButtonIcon[] = [Crown, Flower, Bird];
const TARGETS: Target[] = [
  { kind: 'cabinet', slot: 0 },
  { kind: 'cabinet', slot: 1 },
  { kind: 'cabinet', slot: 2 },
];
const TRUNK_TARGET: Target = { kind: 'trunk' };

/** Archetype G3 — header, exhibit board, curator stat strip, action block. */
function GameScreen({ onGameOver, onMenu }: Props) {
  const progress = useProgress();
  const round = useGameRound({
    roundMs: progress.roundMs,
    hintsOn: progress.hintsOn,
    onGameOver,
  });
  const { state, feedback, feedbackToken, file, mend, flip, skip, pause, resume } = round;

  const [cabinetFlash, setCabinetFlash] = useState([0, 0, 0]);
  const [trunkFlash, setTrunkFlash] = useState(0);
  const [shakeToken, setShakeToken] = useState(0);
  const vignette = useRef(new Animated.Value(0)).current;
  const lastTokenRef = useRef(0);

  useEffect(() => {
    if (!feedbackToken || feedbackToken === lastTokenRef.current || !feedback) {
      return;
    }
    lastTokenRef.current = feedbackToken;
    if (feedback.ok && feedback.target) {
      if (feedback.target.kind === 'trunk') {
        setTrunkFlash(feedbackToken);
      } else {
        const slot = feedback.target.slot;
        setCabinetFlash(current =>
          current.map(function (value, index) {
            return index === slot ? feedbackToken : value;
          }),
        );
      }
    }
    if (!feedback.ok) {
      setShakeToken(feedbackToken);
      vignette.setValue(0.35);
      Animated.timing(vignette, { toValue: 0, duration: 180, useNativeDriver: true }).start();
    }
  }, [feedback, feedbackToken, vignette]);

  const criterion = criterionForTier(state.tier);
  const labels = useMemo(() => slotLabels(criterion), [criterion]);

  const fileSlot0 = useCallback(() => file(TARGETS[0]), [file]);
  const fileSlot1 = useCallback(() => file(TARGETS[1]), [file]);
  const fileSlot2 = useCallback(() => file(TARGETS[2]), [file]);
  const fileTrunk = useCallback(() => file(TRUNK_TARGET), [file]);
  const slotHandlers = [fileSlot0, fileSlot1, fileSlot2];

  const relic = state.relic;
  const canFlip = !!relic && !state.flipped && state.status === 'playing';
  const reasonColor = feedback && !feedback.ok ? theme.colors.status.lose : theme.colors.status.win;

  return (
    <ScreenBackground variant="game">
      <ScreenHeader
        title={CRITERION_BANNER[criterion]}
        subtitle={'TIER ' + state.tier + ' · ' + formatClock(state.timeLeftMs)}
        leftSlot={<RoundIconButton label="MENU" source={assets.iconHome} onPress={onMenu} size={46} />}
        rightSlot={
          <RoundIconButton label="PAUSE" source={assets.iconPause} onPress={pause} size={46} />
        }
      />
      <TimerRibbon progress={state.roundMs > 0 ? state.timeLeftMs / state.roundMs : 0} />

      <View style={styles.area}>
        <View style={[styles.board, { width: BOARD_W }]}>
          {labels.map(function (label, index) {
            return (
              <DisplayCabinet
                key={label}
                label={label}
                Glyph={SLOT_GLYPHS[index]}
                hintsOn={state.hintsOn}
                shelf={state.shelves[index]}
                width={CASE_W}
                height={CASE_H}
                flashToken={cabinetFlash[index]}
                onPress={slotHandlers[index]}
              />
            );
          })}
        </View>

        <View style={[styles.pedestalZone, { height: PEDESTAL_H }]}>
          {relic ? (
            <RelicPedestal
              relic={relic}
              criterion={criterion}
              flipped={state.flipped}
              size={RELIC_SIZE}
              shakeToken={shakeToken}
              onMendCrack={mend}
            />
          ) : null}
          {feedback && feedback.points > 0 ? (
            <FloatingScore
              token={feedbackToken}
              amount={feedback.points}
              color={theme.colors.gold.light}
            />
          ) : null}
        </View>

        <View style={[styles.bottomRow, { width: BOARD_W }]}>
          <JesterTrunk onPress={fileTrunk} flashToken={trunkFlash} width={104} height={TRUNK_H} />
          <View style={styles.reasonBox}>
            <Text style={styles.reasonCaption} numberOfLines={1}>
              CURATOR LOG
            </Text>
            <Text style={[styles.reasonText, { color: reasonColor }]} numberOfLines={2}>
              {feedback ? feedback.reason : 'READ THE PLAQUE, THEN FILE'}
            </Text>
          </View>
        </View>
      </View>

      <CuratorStatStrip score={state.score} streak={state.streak} slips={state.slips} />

      <View style={styles.controls}>
        <Text style={styles.hint} numberOfLines={1}>
          TAP A CABINET TO FILE · TAP CRACKS TO MEND
        </Text>
        <View style={styles.actionRow}>
          <View style={styles.actionMain}>
            <PrimaryButton
              label="FLIP RELIC"
              Icon={RefreshCw}
              onPress={flip}
              disabled={!canFlip}
              height={56}
            />
          </View>
          <SecondaryButton label="SKIP" onPress={skip} width={110} height={56} />
        </View>
      </View>

      <Animated.View pointerEvents="none" style={[styles.vignette, { opacity: vignette }]} />

      <PauseOverlay visible={state.status === 'paused'} onResume={resume} onMenu={onMenu} />
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  area: { flexGrow: 1, flexShrink: 1, alignItems: 'center', paddingTop: 8 },
  board: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: BOARD_FRAME,
  },
  pedestalZone: { width: '100%', alignItems: 'center', justifyContent: 'center' },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: BOARD_FRAME,
    marginBottom: 8,
  },
  reasonBox: {
    flexGrow: 1,
    flexBasis: 0,
    minHeight: 60,
    justifyContent: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(212,175,55,0.22)',
    backgroundColor: 'rgba(20,20,24,0.82)',
  },
  reasonCaption: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.4,
    lineHeight: 12,
    color: theme.colors.text.muted,
  },
  reasonText: {
    marginTop: 3,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1,
    lineHeight: 16,
  },
  controls: {
    width: '100%',
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 16,
    backgroundColor: theme.colors.bg.secondary,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    borderTopWidth: 1,
    borderTopColor: 'rgba(212,175,55,0.3)',
  },
  hint: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    lineHeight: 13,
    textAlign: 'center',
    color: theme.colors.text.muted,
    marginBottom: 10,
  },
  actionRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  actionMain: { flexGrow: 1, flexBasis: 0 },
  vignette: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: theme.colors.status.lose,
  },
});

export default GameScreen;
