import React from 'react';
import { View, StyleSheet, Text, ScrollView } from 'react-native';
import { Button } from '../common/Button';
import { PRESET_DURATIONS } from '../../constants/durations';
import { colors, typography, spacing, borderRadius } from '../../theme';

interface DurationPickerProps {
  selectedDuration: number;
  onSelectDuration: (duration: number) => void;
  disabled?: boolean;
}

export const DurationPicker: React.FC<DurationPickerProps> = ({
  selectedDuration,
  onSelectDuration,
  disabled = false,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Choose Duration</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {PRESET_DURATIONS.map((duration) => (
          <Button
            key={duration}
            title={`${duration}m`}
            onPress={() => onSelectDuration(duration)}
            variant={selectedDuration === duration ? 'primary' : 'outline'}
            size="medium"
            disabled={disabled}
            style={styles.durationButton}
          />
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: spacing.md,
  },
  label: {
    ...typography.h3,
    color: colors.text.primary,
    marginBottom: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  durationButton: {
    minWidth: 80,
  },
});
