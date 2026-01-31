import * as SQLite from 'expo-sqlite';

let db: SQLite.SQLiteDatabase | null = null;

export const initDatabase = async (): Promise<SQLite.SQLiteDatabase> => {
  if (db) {
    return db;
  }

  db = await SQLite.openDatabaseAsync('focushour.db');

  // Create tables
  await db.execAsync(`
    PRAGMA journal_mode = WAL;

    CREATE TABLE IF NOT EXISTS sessions (
      id TEXT PRIMARY KEY NOT NULL,
      startTime INTEGER NOT NULL,
      endTime INTEGER,
      duration INTEGER NOT NULL,
      sessionType TEXT NOT NULL,
      treeId TEXT,
      category TEXT,
      completed INTEGER NOT NULL DEFAULT 0,
      paused INTEGER NOT NULL DEFAULT 0,
      pausedDuration INTEGER NOT NULL DEFAULT 0,
      createdAt INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS user_trees (
      id TEXT PRIMARY KEY NOT NULL,
      treeId TEXT NOT NULL,
      sessionId TEXT NOT NULL,
      earnedAt INTEGER NOT NULL,
      FOREIGN KEY (sessionId) REFERENCES sessions (id)
    );

    CREATE TABLE IF NOT EXISTS daily_stats (
      id TEXT PRIMARY KEY NOT NULL,
      date TEXT UNIQUE NOT NULL,
      totalFocusTime INTEGER NOT NULL DEFAULT 0,
      sessionsCount INTEGER NOT NULL DEFAULT 0,
      currentStreak INTEGER NOT NULL DEFAULT 0,
      longestStreak INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS user_settings (
      id TEXT PRIMARY KEY NOT NULL,
      defaultDuration INTEGER NOT NULL DEFAULT 25,
      soundEnabled INTEGER NOT NULL DEFAULT 1,
      hapticsEnabled INTEGER NOT NULL DEFAULT 1,
      notificationsEnabled INTEGER NOT NULL DEFAULT 1,
      theme TEXT NOT NULL DEFAULT 'light'
    );

    CREATE INDEX IF NOT EXISTS idx_sessions_created 
      ON sessions(createdAt);
    
    CREATE INDEX IF NOT EXISTS idx_sessions_completed 
      ON sessions(completed);
    
    CREATE INDEX IF NOT EXISTS idx_daily_stats_date 
      ON daily_stats(date);
  `);

  // Insert default settings if not exists
  await db.runAsync(
    `INSERT OR IGNORE INTO user_settings (id, defaultDuration, soundEnabled, hapticsEnabled, notificationsEnabled, theme)
     VALUES ('default', 25, 1, 1, 1, 'light')`
  );

  return db;
};

export const getDatabase = async (): Promise<SQLite.SQLiteDatabase> => {
  if (!db) {
    return await initDatabase();
  }
  return db;
};

export const closeDatabase = async (): Promise<void> => {
  if (db) {
    await db.closeAsync();
    db = null;
  }
};
