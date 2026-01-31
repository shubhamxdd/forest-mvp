import { getDatabase } from './schema';
import { UserTree, TreeWithDetails } from '../../types';
import { getTreeById } from '../../constants/trees';

export const earnTree = async (
  treeId: string,
  sessionId: string
): Promise<UserTree> => {
  const db = await getDatabase();
  const now = Date.now();
  const id = `tree_${now}_${Math.random().toString(36).substring(7)}`;

  const userTree: UserTree = {
    id,
    treeId,
    sessionId,
    earnedAt: now,
  };

  await db.runAsync(
    `INSERT INTO user_trees (id, treeId, sessionId, earnedAt)
     VALUES (?, ?, ?, ?)`,
    [userTree.id, userTree.treeId, userTree.sessionId, userTree.earnedAt]
  );

  return userTree;
};

export const getUserTrees = async (): Promise<TreeWithDetails[]> => {
  const db = await getDatabase();
  const results = await db.getAllAsync<any>(`
    SELECT 
      ut.id,
      ut.treeId,
      ut.sessionId,
      ut.earnedAt,
      s.duration as sessionDuration,
      s.category as sessionCategory
    FROM user_trees ut
    LEFT JOIN sessions s ON ut.sessionId = s.id
    ORDER BY ut.earnedAt DESC
  `);

  return results.map((row) => {
    const tree = getTreeById(row.treeId);
    if (!tree) {
      throw new Error(`Tree not found: ${row.treeId}`);
    }

    return {
      id: row.id,
      treeId: row.treeId,
      sessionId: row.sessionId,
      earnedAt: row.earnedAt,
      tree,
      sessionDuration: row.sessionDuration,
      sessionCategory: row.sessionCategory,
    };
  });
};

export const getTreeCount = async (): Promise<number> => {
  const db = await getDatabase();
  const result = await db.getFirstAsync<{ count: number }>(
    'SELECT COUNT(*) as count FROM user_trees'
  );
  return result?.count || 0;
};

export const hasEarnedTree = async (treeId: string): Promise<boolean> => {
  const db = await getDatabase();
  const result = await db.getFirstAsync<{ count: number }>(
    'SELECT COUNT(*) as count FROM user_trees WHERE treeId = ?',
    [treeId]
  );
  return (result?.count || 0) > 0;
};
