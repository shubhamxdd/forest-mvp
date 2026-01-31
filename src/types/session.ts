export interface Session {
  id: string; // UUID
  startTime: number; // Unix timestamp
  endTime: number | null; // Unix timestamp
  duration: number; // Minutes
  sessionType: 'timer' | 'stopwatch';
  treeId: string | null; // FK to trees
  category: string | null; // "Work", "Study", etc.
  completed: boolean;
  paused: boolean;
  pausedDuration: number; // Total paused time in ms
  createdAt: number;
}

export interface CreateSessionInput {
  duration: number;
  sessionType: 'timer' | 'stopwatch';
  category?: string;
}

export type SessionStatus = 'idle' | 'running' | 'paused' | 'completed';
