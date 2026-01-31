import { useState, useEffect, useCallback } from 'react';
import {
  getOverviewStats,
  getWeeklyStats,
  getCategoryStats,
  getHourlyDistribution,
} from '../services/database/statsService';
import {
  OverviewStats,
  DailyStats,
  CategoryStats,
  HourlyDistribution,
} from '../types';

export const useStats = () => {
  const [overviewStats, setOverviewStats] = useState<OverviewStats | null>(null);
  const [weeklyStats, setWeeklyStats] = useState<DailyStats[]>([]);
  const [categoryStats, setCategoryStats] = useState<CategoryStats[]>([]);
  const [hourlyDistribution, setHourlyDistribution] = useState<HourlyDistribution[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const loadStats = useCallback(async () => {
    try {
      setLoading(true);
      const [overview, weekly, categories, hourly] = await Promise.all([
        getOverviewStats(),
        getWeeklyStats(),
        getCategoryStats(),
        getHourlyDistribution(),
      ]);

      setOverviewStats(overview);
      setWeeklyStats(weekly);
      setCategoryStats(categories);
      setHourlyDistribution(hourly);
      setError(null);
    } catch (err) {
      setError(err as Error);
      console.error('Error loading stats:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  return {
    overviewStats,
    weeklyStats,
    categoryStats,
    hourlyDistribution,
    loading,
    error,
    refresh: loadStats,
  };
};
