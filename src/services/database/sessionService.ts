import { getDatabase } from './schema';
import { Session, CreateSessionInput } from '../../types';
import { getDateKey } from '../../utils/formatting';

export const createSession = async (input: CreateSessionInput): Promise<Session> => {
  const db = await getDatabase();
  const now = Date.now();
  const id = `session_${now}_${Math.random().toString(36).substring(7)}`;

  const session: Session = {
    id,
    startTime: now,
    endTime: null,
    duration: input.duration,
    sessionType: input.sessionType,
    treeId: null,
    category: input.category || null,
    completed: false,
    paused: false,
    pausedDuration: 0,
    createdAt: now,
  };

  await db.runAsync(
    `INSERT INTO sessions (id, startTime, endTime, duration, sessionType, treeId, category, completed, paused, pausedDuration, createdAt)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      session.id,
      session.startTime,
      session.endTime,
      session.duration,
      session.sessionType,
      session.treeId,
      session.category,
      session.completed ? 1 : 0,
      session.paused ? 1 : 0,
      session.pausedDuration,
      session.createdAt,
    ]
  );

  return session;
};

export const updateSession = async (
  id: string,
  updates: Partial<Session>
): Promise<void> => {
  const db = await getDatabase();
  const fields: string[] = [];
  const values: any[] = [];

  Object.entries(updates).forEach(([key, value]) => {
    if (key !== 'id') {
      fields.push(`${key} = ?`);
      if (typeof value === 'boolean') {
        values.push(value ? 1 : 0);
      } else {
        values.push(value);
      }
    }
  });

  if (fields.length > 0) {
    values.push(id);
    await db.runAsync(
      `UPDATE sessions SET ${fields.join(', ')} WHERE id = ?`,
      values
    );
  }
};

export const completeSession = async (
  id: string,
  treeId: string | null
): Promise<void> => {
  const db = await getDatabase();
  const endTime = Date.now();

  await db.runAsync(
    `UPDATE sessions SET completed = 1, endTime = ?, treeId = ? WHERE id = ?`,
    [endTime, treeId, id]
  );

  // Update daily stats
  const dateKey = getDateKey(endTime);
  const session = await getSessionById(id);

  if (session) {
    await db.runAsync(
      `INSERT INTO daily_stats (id, date, totalFocusTime, sessionsCount)
       VALUES (?, ?, ?, 1)
       ON CONFLICT(date) DO UPDATE SET
       totalFocusTime = totalFocusTime + ?,
       sessionsCount = sessionsCount + 1`,
      [`stats_${dateKey}`, dateKey, session.duration, session.duration]
    );
  }
};

export const getSessionById = async (id: string): Promise<Session | null> => {
  const db = await getDatabase();
  const result = await db.getFirstAsync<any>(
    'SELECT * FROM sessions WHERE id = ?',
    [id]
  );

  if (!result) return null;

  return {
    id: result.id,
    startTime: result.startTime,
    endTime: result.endTime,
    duration: result.duration,
    sessionType: result.sessionType,
    treeId: result.treeId,
    category: result.category,
    completed: result.completed === 1,
    paused: result.paused === 1,
    pausedDuration: result.pausedDuration,
    createdAt: result.createdAt,
  };
};

export const getAllSessions = async (): Promise<Session[]> => {
  const db = await getDatabase();
  const results = await db.getAllAsync<any>(
    'SELECT * FROM sessions ORDER BY createdAt DESC'
  );

  return results.map((row) => ({
    id: row.id,
    startTime: row.startTime,
    endTime: row.endTime,
    duration: row.duration,
    sessionType: row.sessionType,
    treeId: row.treeId,
    category: row.category,
    completed: row.completed === 1,
    paused: row.paused === 1,
    pausedDuration: row.pausedDuration,
    createdAt: row.createdAt,
  }));
};

export const getRecentSessions = async (limit: number = 10): Promise<Session[]> => {
  const db = await getDatabase();
  const results = await db.getAllAsync<any>(
    'SELECT * FROM sessions ORDER BY createdAt DESC LIMIT ?',
    [limit]
  );

  return results.map((row) => ({
    id: row.id,
    startTime: row.startTime,
    endTime: row.endTime,
    duration: row.duration,
    sessionType: row.sessionType,
    treeId: row.treeId,
    category: row.category,
    completed: row.completed === 1,
    paused: row.paused === 1,
    pausedDuration: row.pausedDuration,
    createdAt: row.createdAt,
  }));
};

export const deleteSession = async (id: string): Promise<void> => {
  const db = await getDatabase();
  await db.runAsync('DELETE FROM sessions WHERE id = ?', [id]);
};
