export type TreeRarity = 'common' | 'rare' | 'epic' | 'legendary';
export type UnlockType = 'duration' | 'milestone' | 'streak';

export interface Tree {
  id: string;
  name: string; // "Pine Tree", "Cherry Blossom"
  imageAsset: string; // Path to image
  unlockType: UnlockType;
  unlockValue: number; // e.g., 60 (minutes) or 10 (sessions)
  rarity: TreeRarity;
  description: string;
}

export interface UserTree {
  id: string;
  treeId: string; // FK to trees
  sessionId: string; // FK to sessions
  earnedAt: number; // Unix timestamp
}

export interface TreeWithDetails extends UserTree {
  tree: Tree;
  sessionDuration?: number;
  sessionCategory?: string;
}
