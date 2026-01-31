import { Tree } from '../types';

export const TREES: Tree[] = [
  {
    id: '1',
    name: 'Seedling',
    imageAsset: 'seedling',
    unlockType: 'duration',
    unlockValue: 5,
    rarity: 'common',
    description: 'Your first small tree. Everyone starts here!',
  },
  {
    id: '2',
    name: 'Pine Tree',
    imageAsset: 'pine',
    unlockType: 'duration',
    unlockValue: 15,
    rarity: 'common',
    description: 'A sturdy pine tree. Grows from 15 minutes of focus.',
  },
  {
    id: '3',
    name: 'Oak Tree',
    imageAsset: 'oak',
    unlockType: 'duration',
    unlockValue: 25,
    rarity: 'common',
    description: 'A mighty oak. Earned through 25 minutes of concentration.',
  },
  {
    id: '4',
    name: 'Cherry Blossom',
    imageAsset: 'cherry',
    unlockType: 'duration',
    unlockValue: 30,
    rarity: 'rare',
    description: 'Beautiful pink blossoms reward 30 minutes of focus.',
  },
  {
    id: '5',
    name: 'Maple Tree',
    imageAsset: 'maple',
    unlockType: 'duration',
    unlockValue: 45,
    rarity: 'rare',
    description: 'Vibrant autumn colors for 45 minutes of dedication.',
  },
  {
    id: '6',
    name: 'Willow Tree',
    imageAsset: 'willow',
    unlockType: 'duration',
    unlockValue: 60,
    rarity: 'epic',
    description: 'Graceful and wise. Unlocked after 1 hour of focus.',
  },
  {
    id: '7',
    name: 'Bamboo Grove',
    imageAsset: 'bamboo',
    unlockType: 'milestone',
    unlockValue: 10,
    rarity: 'rare',
    description: 'Complete 10 focus sessions to grow bamboo.',
  },
  {
    id: '8',
    name: 'Redwood',
    imageAsset: 'redwood',
    unlockType: 'duration',
    unlockValue: 90,
    rarity: 'epic',
    description: 'Ancient and towering. Requires 90 minutes of focus.',
  },
  {
    id: '9',
    name: 'Bonsai',
    imageAsset: 'bonsai',
    unlockType: 'milestone',
    unlockValue: 25,
    rarity: 'epic',
    description: 'Patience perfected. Earned after 25 completed sessions.',
  },
  {
    id: '10',
    name: 'Sakura Imperial',
    imageAsset: 'sakura_imperial',
    unlockType: 'streak',
    unlockValue: 7,
    rarity: 'legendary',
    description: 'The ultimate reward. Maintain a 7-day streak.',
  },
];

export const getTreeByDuration = (durationMinutes: number): Tree | null => {
  const eligibleTrees = TREES.filter(
    (tree) =>
      tree.unlockType === 'duration' &&
      durationMinutes >= tree.unlockValue
  ).sort((a, b) => b.unlockValue - a.unlockValue);

  return eligibleTrees[0] || null;
};

export const getTreeById = (id: string): Tree | undefined => {
  return TREES.find((tree) => tree.id === id);
};
