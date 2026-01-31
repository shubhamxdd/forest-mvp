import { Session } from '../types';

export const calculateStreak = (sessions: Session[]): { current: number; longest: number } => {
  if (sessions.length === 0) {
    return { current: 0, longest: 0 };
  }

  const sortedSessions = [...sessions]
    .filter((s) => s.completed)
    .sort((a, b) => b.createdAt - a.createdAt);

  const dateSet = new Set<string>();
  sortedSessions.forEach((session) => {
    const date = new Date(session.createdAt).toISOString().split('T')[0];
    dateSet.add(date);
  });

  const dates = Array.from(dateSet).sort().reverse();

  let currentStreak = 0;
  let longestStreak = 0;
  let tempStreak = 0;

  const today = new Date().toISOString().split('T')[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

  for (let i = 0; i < dates.length; i++) {
    if (i === 0) {
      if (dates[i] === today || dates[i] === yesterday) {
        currentStreak = 1;
        tempStreak = 1;
      }
    } else {
      const prevDate = new Date(dates[i - 1]);
      const currDate = new Date(dates[i]);
      const diffDays = Math.floor((prevDate.getTime() - currDate.getTime()) / 86400000);

      if (diffDays === 1) {
        tempStreak++;
        if (i === 1 || currentStreak > 0) {
          currentStreak++;
        }
      } else {
        if (tempStreak > longestStreak) {
          longestStreak = tempStreak;
        }
        tempStreak = 1;
        if (currentStreak > 0) {
          currentStreak = 0;
        }
      }
    }
  }

  longestStreak = Math.max(longestStreak, tempStreak, currentStreak);

  return { current: currentStreak, longest: longestStreak };
};

export const calculateCompletionRate = (sessions: Session[]): number => {
  if (sessions.length === 0) return 0;
  const completed = sessions.filter((s) => s.completed).length;
  return Math.round((completed / sessions.length) * 100);
};

export const getMostProductiveDay = (sessions: Session[]): string => {
  const dayCount: { [key: string]: number } = {};
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  sessions.forEach((session) => {
    const day = days[new Date(session.createdAt).getDay()];
    dayCount[day] = (dayCount[day] || 0) + session.duration;
  });

  let maxDay = 'N/A';
  let maxTime = 0;

  Object.entries(dayCount).forEach(([day, time]) => {
    if (time > maxTime) {
      maxTime = time;
      maxDay = day;
    }
  });

  return maxDay;
};

export const getMostProductiveHour = (sessions: Session[]): number => {
  const hourCount: { [key: number]: number } = {};

  sessions.forEach((session) => {
    const hour = new Date(session.startTime).getHours();
    hourCount[hour] = (hourCount[hour] || 0) + session.duration;
  });

  let maxHour = 0;
  let maxTime = 0;

  Object.entries(hourCount).forEach(([hour, time]) => {
    if (time > maxTime) {
      maxTime = time;
      maxHour = parseInt(hour);
    }
  });

  return maxHour;
};
