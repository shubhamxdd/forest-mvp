import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Text, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';

import { CircularTimer } from '@/src/components/timer/CircularTimer';
import { TimerControls } from '@/src/components/timer/TimerControls';
import { DurationPicker } from '@/src/components/timer/DurationPicker';
import { useTimer } from '@/src/hooks/useTimer';
import { useDatabase } from '@/src/hooks/useDatabase';
import { createSession, completeSession } from '@/src/services/database/sessionService';
import { earnTree } from '@/src/services/database/treeService';
import { getTreeByDuration } from '@/src/constants/trees';
import { DEFAULT_DURATION } from '@/src/constants/durations';
import { colors, spacing, typography } from '@/src/theme';
import { Session } from '@/src/types';

export default function FocusScreen() {
  const { isReady } = useDatabase();
  const [selectedDuration, setSelectedDuration] = useState(DEFAULT_DURATION);
  const [currentSession, setCurrentSession] = useState<Session | null>(null);
  
  const {
    timeRemaining,
    isRunning,
    isPaused,
    status,
    progress,
    start,
    pause,
    resume,
    stop,
    reset,
    setDuration,
  } = useTimer(selectedDuration);

  useEffect(() => {
    if (status === 'completed' && currentSession) {
      handleSessionComplete();
    }
  }, [status]);

  const handleStart = async () => {
    if (!isReady) {
      Alert.alert('Error', 'Database not ready');
      return;
    }

    try {
      const session = await createSession({
        duration: selectedDuration,
        sessionType: 'timer',
      });
      setCurrentSession(session);
      start();
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch (error) {
      console.error('Error creating session:', error);
      Alert.alert('Error', 'Failed to start session');
    }
  };

  const handleSessionComplete = async () => {
    if (!currentSession) return;

    try {
      const tree = getTreeByDuration(selectedDuration);
      const treeId = tree?.id || null;

      await completeSession(currentSession.id, treeId);

      if (tree) {
        await earnTree(tree.id, currentSession.id);
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        Alert.alert(
          'Session Complete!',
          `Great job! You earned a ${tree.name}!`,
          [{ text: 'OK', onPress: () => reset() }]
        );
      } else {
        Alert.alert(
          'Session Complete!',
          'Great focus session!',
          [{ text: 'OK', onPress: () => reset() }]
        );
      }
    } catch (error) {
      console.error('Error completing session:', error);
      reset();
    }
  };

  const handleStop = () => {
    Alert.alert(
      'Stop Session',
      'Are you sure you want to stop this session?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Stop',
          style: 'destructive',
          onPress: () => {
            stop();
            setCurrentSession(null);
          },
        },
      ]
    );
  };

  const handleDurationSelect = (duration: number) => {
    setSelectedDuration(duration);
    setDuration(duration);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Focus Hour</Text>
        <Text style={styles.subtitle}>Stay focused, grow your forest</Text>
      </View>

      <View style={styles.content}>
        <DurationPicker
          selectedDuration={selectedDuration}
          onSelectDuration={handleDurationSelect}
          disabled={status !== 'idle'}
        />

        <View style={styles.timerContainer}>
          <CircularTimer
            timeRemaining={timeRemaining}
            progress={progress}
          />
        </View>

        <View style={styles.controlsContainer}>
          <TimerControls
            status={status}
            onStart={handleStart}
            onPause={pause}
            onResume={resume}
            onStop={handleStop}
            onReset={reset}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
    alignItems: 'center',
  },
  title: {
    ...typography.h1,
    color: colors.text.primary,
  },
  subtitle: {
    ...typography.caption,
    color: colors.text.secondary,
    marginTop: spacing.xs,
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
    paddingBottom: spacing.xl,
  },
  timerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  controlsContainer: {
    paddingTop: spacing.lg,
  },
});
