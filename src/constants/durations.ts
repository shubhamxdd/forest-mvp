// Preset timer durations in minutes
export const PRESET_DURATIONS = [15, 25, 30, 45, 60, 90] as const;

export const DEFAULT_DURATION = 25;

export const MIN_DURATION = 1;
export const MAX_DURATION = 180; // 3 hours

export type PresetDuration = typeof PRESET_DURATIONS[number];
