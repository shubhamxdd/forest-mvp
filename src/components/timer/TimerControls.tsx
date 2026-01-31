import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { Button } from '../common/Button';
import { SessionStatus } from '../../types';
import { spacing } from '../../theme';

interface TimerControlsProps {
  status: SessionStatus;
  onStart: () => void;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
  onReset: () => void;
}

export const TimerControls: React.FC<TimerControlsProps> = ({
  status,
  onStart,
  onPause,
  onResume,
  onStop,
  onReset,
}) => {
  if (status === 'idle') {
    return (
      <View style={styles.container}>
        <Button
          title="Start Focus"
          onPress={onStart}
          variant="primary"
          size="large"
        />
      </View>
    );
  }

  if (status === 'running') {
    return (
      <View style={styles.container}>
        <View style={styles.row}>
          <Button
            title="Pause"
            onPress={onPause}
            variant="outline"
            style={styles.button}
          />
          <Button
            title="Stop"
            onPress={onStop}
            variant="secondary"
            style={styles.button}
          />
        </View>
      </View>
    );
  }

  if (status === 'paused') {
    return (
      <View style={styles.container}>
        <View style={styles.row}>
          <Button
            title="Resume"
            onPress={onResume}
            variant="primary"
            style={styles.button}
          />
          <Button
            title="Stop"
            onPress={onStop}
            variant="secondary"
            style={styles.button}
          />
        </View>
      </View>
    );
  }

  if (status === 'completed') {
    return (
      <View style={styles.container}>
        <Button
          title="Start New Session"
          onPress={onReset}
          variant="primary"
          size="large"
        />
      </View>
    );
  }

  return null;
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.lg,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  button: {
    flex: 1,
  },
});
