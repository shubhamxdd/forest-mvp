export interface DailyStats {
  id: string;
  date: string; // YYYY-MM-DD
  totalFocusTime: number; // Minutes
  sessionsCount: number;
  currentStreak: number;
  longestStreak: number;
}

export interface WeeklyStats {
  week: string; // ISO week format
  totalFocusTime: number;
  sessionsCount: number;
  dailyBreakdown: Array<{
    date: string;
    focusTime: number;
    sessions: number;
  }>;
}

export interface MonthlyStats {
  month: string; // YYYY-MM
  totalFocusTime: number;
  sessionsCount: number;
  dailyHeatmap: Array<{
    date: string;
    value: number; // focus time in minutes
  }>;
}

export interface OverviewStats {
  totalFocusTime: number; // All-time in minutes
  totalSessions: number;
  currentStreak: number;
  longestStreak: number;
  averageSessionLength: number; // In minutes
  mostProductiveDay: string; // Day of week
  mostProductiveHour: number; // 0-23
  completionRate: number; // Percentage
}

export interface CategoryStats {
  category: string;
  totalTime: number;
  percentage: number;
  sessionsCount: number;
}

export interface HourlyDistribution {
  hour: number; // 0-23
  focusTime: number; // minutes
  sessionsCount: number;
}
