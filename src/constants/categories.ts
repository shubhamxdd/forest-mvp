export const CATEGORIES = [
  'Work',
  'Study',
  'Reading',
  'Writing',
  'Exercise',
  'Meditation',
  'Learning',
  'Creative',
  'Personal',
  'Other',
] as const;

export type Category = typeof CATEGORIES[number];
