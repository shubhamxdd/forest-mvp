import React from 'react';
import { View, StyleSheet, Text, ScrollView, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { Card } from '@/src/components/common/Card';
import { useDatabase } from '@/src/hooks/useDatabase';
import { useStats } from '@/src/hooks/useStats';
import { colors, spacing, typography, borderRadius } from '@/src/theme';
import { formatDuration } from '@/src/utils/time';

const { width } = Dimensions.get('window');

export default function StatsScreen() {
  const { isReady } = useDatabase();
  const { overviewStats, weeklyStats, loading } = useStats();

  const renderStatCard = (
    icon: string,
    label: string,
    value: string | number,
    color: string = colors.primary.main
  ) => (
    <Card style={styles.statCard}>
      <View style={[styles.iconContainer, { backgroundColor: color + '20' }]}>
        <Ionicons name={icon as any} size={24} color={color} />
      </View>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </Card>
  );

  if (loading || !overviewStats) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.header}>
          <Text style={styles.title}>Statistics</Text>
        </View>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading stats...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Statistics</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Overview Stats */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Overview</Text>
          <View style={styles.statsGrid}>
            {renderStatCard(
              'time-outline',
              'Total Focus Time',
              formatDuration(overviewStats.totalFocusTime),
              colors.primary.main
            )}
            {renderStatCard(
              'flame-outline',
              'Current Streak',
              `${overviewStats.currentStreak} days`,
              colors.warning
            )}
            {renderStatCard(
              'checkmark-circle-outline',
              'Total Sessions',
              overviewStats.totalSessions,
              colors.success
            )}
            {renderStatCard(
              'trending-up-outline',
              'Avg Session',
              formatDuration(overviewStats.averageSessionLength),
              colors.secondary.main
            )}
          </View>
        </View>

        {/* Weekly Stats */}
        {weeklyStats.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>This Week</Text>
            <Card>
              {weeklyStats.map((day, index) => (
                <View key={day.date}>
                  {index > 0 && <View style={styles.divider} />}
                  <View style={styles.weekDayRow}>
                    <Text style={styles.weekDayLabel}>
                      {new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' })}
                    </Text>
                    <View style={styles.weekDayRight}>
                      <Text style={styles.weekDayValue}>{formatDuration(day.totalFocusTime)}</Text>
                      <Text style={styles.weekDayCount}>({day.sessionsCount} sessions)</Text>
                    </View>
                  </View>
                </View>
              ))}
            </Card>
          </View>
        )}

        {/* Insights */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Insights</Text>
          <Card>
            <InsightRow
              icon="calendar-outline"
              label="Most Productive Day"
              value={overviewStats.mostProductiveDay}
            />
            <View style={styles.divider} />
            <InsightRow
              icon="time-outline"
              label="Most Productive Hour"
              value={`${overviewStats.mostProductiveHour}:00`}
            />
            <View style={styles.divider} />
            <InsightRow
              icon="trophy-outline"
              label="Longest Streak"
              value={`${overviewStats.longestStreak} days`}
            />
            <View style={styles.divider} />
            <InsightRow
              icon="stats-chart-outline"
              label="Completion Rate"
              value={`${overviewStats.completionRate}%`}
            />
          </Card>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const InsightRow: React.FC<{
  icon: string;
  label: string;
  value: string;
}> = ({ icon, label, value }) => (
  <View style={styles.insightRow}>
    <View style={styles.insightLeft}>
      <Ionicons name={icon as any} size={20} color={colors.primary.main} />
      <Text style={styles.insightLabel}>{label}</Text>
    </View>
    <Text style={styles.insightValue}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
  },
  title: {
    ...typography.h1,
    color: colors.text.primary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.lg,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    ...typography.body,
    color: colors.text.secondary,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.text.primary,
    marginBottom: spacing.md,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  statCard: {
    width: (width - spacing.lg * 2 - spacing.md) / 2,
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  statValue: {
    ...typography.h2,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  statLabel: {
    ...typography.caption,
    color: colors.text.secondary,
    textAlign: 'center',
  },
  chartLabel: {
    ...typography.caption,
    color: colors.text.secondary,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  insightRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  insightLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  insightLabel: {
    ...typography.body,
    color: colors.text.primary,
  },
  insightValue: {
    ...typography.body,
    color: colors.primary.main,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.sm,
  },
  weekDayRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  weekDayLabel: {
    ...typography.body,
    color: colors.text.primary,
    fontWeight: '600',
  },
  weekDayRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  weekDayValue: {
    ...typography.body,
    color: colors.primary.main,
    fontWeight: '600',
  },
  weekDayCount: {
    ...typography.caption,
    color: colors.text.secondary,
  },
});
