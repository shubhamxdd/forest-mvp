import { getDatabase } from './schema';
import { getAllSessions } from './sessionService';
import {
  OverviewStats,
  DailyStats,
  CategoryStats,
  HourlyDistribution,
} from '../../types';
import {
  calculateStreak,
  calculateCompletionRate,
  getMostProductiveDay,
  getMostProductiveHour,
} from '../../utils/analytics';
import { format, subDays, startOfDay } from 'date-fns';

export const getOverviewStats = async (): Promise<OverviewStats> => {
  const sessions = await getAllSessions();
  const completedSessions = sessions.filter((s) => s.completed);

  const totalFocusTime = completedSessions.reduce(
    (sum, session) => sum + session.duration,
    0
  );

  const streak = calculateStreak(sessions);
  const completionRate = calculateCompletionRate(sessions);

  const averageSessionLength =
    completedSessions.length > 0
      ? Math.round(totalFocusTime / completedSessions.length)
      : 0;

  return {
    totalFocusTime,
    totalSessions: completedSessions.length,
    currentStreak: streak.current,
    longestStreak: streak.longest,
    averageSessionLength,
    mostProductiveDay: getMostProductiveDay(completedSessions),
    mostProductiveHour: getMostProductiveHour(completedSessions),
    completionRate,
  };
};

export const getDailyStats = async (date: string): Promise<DailyStats | null> => {
  const db = await getDatabase();
  const result = await db.getFirstAsync<any>(
    'SELECT * FROM daily_stats WHERE date = ?',
    [date]
  );

  if (!result) return null;

  return {
    id: result.id,
    date: result.date,
    totalFocusTime: result.totalFocusTime,
    sessionsCount: result.sessionsCount,
    currentStreak: result.currentStreak,
    longestStreak: result.longestStreak,
  };
};

export const getWeeklyStats = async (
  startDate: Date = subDays(new Date(), 7)
): Promise<DailyStats[]> => {
  const db = await getDatabase();
  const endDate = new Date();
  const startDateStr = format(startOfDay(startDate), 'yyyy-MM-dd');
  const endDateStr = format(startOfDay(endDate), 'yyyy-MM-dd');

  const results = await db.getAllAsync<any>(
    `SELECT * FROM daily_stats 
     WHERE date >= ? AND date <= ?
     ORDER BY date ASC`,
    [startDateStr, endDateStr]
  );

  return results.map((row) => ({
    id: row.id,
    date: row.date,
    totalFocusTime: row.totalFocusTime,
    sessionsCount: row.sessionsCount,
    currentStreak: row.currentStreak,
    longestStreak: row.longestStreak,
  }));
};

export const getCategoryStats = async (): Promise<CategoryStats[]> => {
  const db = await getDatabase();
  const results = await db.getAllAsync<any>(`
    SELECT 
      category,
      SUM(duration) as totalTime,
      COUNT(*) as sessionsCount
    FROM sessions
    WHERE completed = 1 AND category IS NOT NULL
    GROUP BY category
    ORDER BY totalTime DESC
  `);

  const totalTime = results.reduce((sum, row) => sum + row.totalTime, 0);

  return results.map((row) => ({
    category: row.category,
    totalTime: row.totalTime,
    percentage: totalTime > 0 ? Math.round((row.totalTime / totalTime) * 100) : 0,
    sessionsCount: row.sessionsCount,
  }));
};

export const getHourlyDistribution = async (): Promise<HourlyDistribution[]> => {
  const sessions = await getAllSessions();
  const completedSessions = sessions.filter((s) => s.completed);

  const hourlyData: { [hour: number]: { time: number; count: number } } = {};

  // Initialize all hours
  for (let i = 0; i < 24; i++) {
    hourlyData[i] = { time: 0, count: 0 };
  }

  completedSessions.forEach((session) => {
    const hour = new Date(session.startTime).getHours();
    hourlyData[hour].time += session.duration;
    hourlyData[hour].count += 1;
  });

  return Object.entries(hourlyData).map(([hour, data]) => ({
    hour: parseInt(hour),
    focusTime: data.time,
    sessionsCount: data.count,
  }));
};
