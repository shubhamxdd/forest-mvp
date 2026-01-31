import { format, startOfWeek, endOfWeek, eachDayOfInterval, isToday, isYesterday } from 'date-fns';

export const formatDate = (timestamp: number, formatStr: string = 'MMM dd, yyyy'): string => {
  return format(new Date(timestamp), formatStr);
};

export const formatRelativeDate = (timestamp: number): string => {
  const date = new Date(timestamp);
  
  if (isToday(date)) {
    return 'Today';
  }
  
  if (isYesterday(date)) {
    return 'Yesterday';
  }
  
  return format(date, 'MMM dd, yyyy');
};

export const getWeekDays = (date: Date = new Date()): Date[] => {
  const start = startOfWeek(date, { weekStartsOn: 1 }); // Monday
  const end = endOfWeek(date, { weekStartsOn: 1 });
  return eachDayOfInterval({ start, end });
};

export const getDayOfWeek = (timestamp: number): string => {
  return format(new Date(timestamp), 'EEEE');
};

export const getDateKey = (timestamp: number): string => {
  return format(new Date(timestamp), 'yyyy-MM-dd');
};
