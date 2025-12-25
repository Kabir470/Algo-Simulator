import React, { useEffect, useMemo, useRef, useState } from 'react';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import Screen from '../components/Screen';
import AppText from '../components/AppText';
import Card from '../components/Card';
import PrimaryButton from '../components/PrimaryButton';
import SegmentedControl from '../components/SegmentedControl';
import { theme } from '../theme';
import { generateRandomArray, sortingAlgorithms } from '../sorting/algorithms';

const VIEW_MODE = {
  bars: 'bars',
  trace: 'trace',
};

const SPEEDS = [
  { label: 'Slow', ms: 450 },
  { label: 'Normal', ms: 220 },
  { label: 'Fast', ms: 90 },
];

function SpeedPill({ label, active, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.speedPill, active ? styles.speedPillActive : null]}
    >
      <AppText
        weight="semibold"
        style={[styles.speedPillText, active ? styles.speedPillTextActive : null]}
      >
        {label}
      </AppText>
    </Pressable>
  );
}

export default function SortingVisualizerScreen({ route }) {
  const { algorithmId } = route.params;

  const algorithm = useMemo(
    () => sortingAlgorithms.find((a) => a.id === algorithmId),
    [algorithmId]
  );

  const [baseArray, setBaseArray] = useState(() => generateRandomArray(22));
  const [steps, setSteps] = useState(() => algorithm.getSteps(baseArray));
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState(SPEEDS[1].ms);
  const [viewMode, setViewMode] = useState(VIEW_MODE.bars);

  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!isPlaying) {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    timerRef.current = setInterval(() => {
      setStepIndex((prev) => {
        const next = prev + 1;
        if (next >= steps.length) {
          setIsPlaying(false);
          return prev;
        }
        return next;
      });
    }, speedMs);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [isPlaying, speedMs, steps.length]);

  useEffect(() => {
    setIsPlaying(false);
    setStepIndex(0);
    setSteps(algorithm.getSteps(baseArray));
  }, [algorithm, baseArray]);

  if (!algorithm) {
    return (
      <Screen style={styles.center}>
        <AppText>Algorithm not found.</AppText>
      </Screen>
    );
  }

  const step = steps[stepIndex] ?? steps[0];
  const maxVal = Math.max(...step.array, 1);

  const onReset = () => {
    setIsPlaying(false);
    setStepIndex(0);
  };

  const onNewArray = () => {
    setIsPlaying(false);
    setBaseArray(generateRandomArray(22));
  };

  const onStep = () => {
    setIsPlaying(false);
    setStepIndex((prev) => Math.min(prev + 1, steps.length - 1));
  };

  return (
    <Screen>
      <View style={styles.header}>
        <AppText weight="bold" style={styles.title}>
          {algorithm.title}
        </AppText>
        <AppText muted numberOfLines={2}>
          {algorithm.subtitle}
        </AppText>
      </View>

      <View style={styles.controlsWrap}>
        <SegmentedControl
          options={[
            { label: 'Bars', value: VIEW_MODE.bars },
            { label: 'Trace', value: VIEW_MODE.trace },
          ]}
          value={viewMode}
          onChange={setViewMode}
        />

        <View style={styles.controlsRow}>
          <PrimaryButton
            title={isPlaying ? 'Pause' : 'Play'}
            onPress={() => setIsPlaying((v) => !v)}
            style={styles.controlButton}
          />
          <PrimaryButton
            title="Step"
            onPress={onStep}
            disabled={stepIndex >= steps.length - 1}
            style={styles.controlButton}
          />
        </View>

        <View style={styles.controlsRow}>
          <PrimaryButton title="Reset" onPress={onReset} style={styles.controlButton} />
          <PrimaryButton
            title="New Array"
            onPress={onNewArray}
            style={styles.controlButton}
          />
        </View>

        <View style={styles.speedRow}>
          <AppText muted style={styles.speedLabel}>
            Speed
          </AppText>
          <View style={styles.speedPillsRow}>
            {SPEEDS.map((s) => (
              <SpeedPill
                key={s.label}
                label={s.label}
                active={speedMs === s.ms}
                onPress={() => setSpeedMs(s.ms)}
              />
            ))}
          </View>
        </View>
      </View>

      <View style={styles.content}>
        <Card style={styles.statusCard}>
          <AppText weight="semibold" style={styles.statusTitle}>
            Step {stepIndex + 1} / {steps.length}
          </AppText>
          <AppText muted numberOfLines={2}>
            {step.note || ' '}
          </AppText>
        </Card>

        {viewMode === VIEW_MODE.bars ? (
          <View style={styles.barsWrap}>
            {step.array.map((val, idx) => {
              const active = step.active.includes(idx);
              const h = Math.max(4, Math.round((val / maxVal) * 180));
              return (
                <View
                  key={idx}
                  style={[
                    styles.bar,
                    {
                      height: h,
                      backgroundColor: active ? theme.colors.primary : theme.colors.border,
                    },
                  ]}
                />
              );
            })}
          </View>
        ) : (
          <Card style={styles.traceCard}>
            <FlatList
              data={step.array}
              keyExtractor={(_, idx) => String(idx)}
              numColumns={6}
              columnWrapperStyle={styles.traceRow}
              renderItem={({ item, index }) => {
                const active = step.active.includes(index);
                return (
                  <View style={[styles.traceItem, active ? styles.traceItemActive : null]}>
                    <AppText
                      weight={active ? 'bold' : 'semibold'}
                      style={active ? styles.traceTextActive : null}
                    >
                      {item}
                    </AppText>
                  </View>
                );
              }}
            />
          </Card>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.xl,
  },
  header: {
    paddingHorizontal: theme.spacing.xl,
    paddingTop: theme.spacing.xl,
    paddingBottom: theme.spacing.md,
  },
  title: {
    fontSize: theme.fontSize.xl,
    marginBottom: theme.spacing.xs,
  },
  controlsWrap: {
    paddingHorizontal: theme.spacing.xl,
    paddingBottom: theme.spacing.lg,
    gap: theme.spacing.md,
  },
  controlsRow: {
    flexDirection: 'row',
    gap: theme.spacing.md,
  },
  controlButton: {
    flex: 1,
  },
  speedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  speedLabel: {
    marginRight: theme.spacing.md,
  },
  speedPillsRow: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  speedPill: {
    borderColor: theme.colors.border,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: theme.radius.md,
    paddingVertical: theme.spacing.xs,
    paddingHorizontal: theme.spacing.md,
    backgroundColor: theme.colors.surface,
  },
  speedPillActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  speedPillText: {
    fontSize: theme.fontSize.sm,
  },
  speedPillTextActive: {
    color: theme.colors.primaryText,
  },
  content: {
    flex: 1,
    paddingHorizontal: theme.spacing.xl,
    paddingBottom: theme.spacing.xl,
  },
  statusCard: {
    marginBottom: theme.spacing.md,
  },
  statusTitle: {
    marginBottom: theme.spacing.xs,
  },
  barsWrap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 3,
    padding: theme.spacing.md,
    borderColor: theme.colors.border,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: theme.radius.md,
  },
  bar: {
    flex: 1,
    borderRadius: theme.radius.sm,
  },
  traceCard: {
    flex: 1,
    padding: theme.spacing.md,
  },
  traceRow: {
    justifyContent: 'space-between',
    marginBottom: theme.spacing.sm,
  },
  traceItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing.sm,
    marginHorizontal: 4,
    borderColor: theme.colors.border,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: theme.radius.sm,
  },
  traceItemActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  traceTextActive: {
    color: theme.colors.primaryText,
  },
});
