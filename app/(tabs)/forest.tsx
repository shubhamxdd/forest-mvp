import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  Modal,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { Card } from '@/src/components/common/Card';
import { useDatabase } from '@/src/hooks/useDatabase';
import { getUserTrees, getTreeCount } from '@/src/services/database/treeService';
import { TreeWithDetails } from '@/src/types';
import { colors, spacing, typography, borderRadius } from '@/src/theme';
import { formatRelativeDate } from '@/src/utils/formatting';
import { formatDuration } from '@/src/utils/time';

export default function ForestScreen() {
  const { isReady } = useDatabase();
  const [trees, setTrees] = useState<TreeWithDetails[]>([]);
  const [totalTrees, setTotalTrees] = useState(0);
  const [selectedTree, setSelectedTree] = useState<TreeWithDetails | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isReady) {
      loadTrees();
    }
  }, [isReady]);

  const loadTrees = async () => {
    try {
      setLoading(true);
      const [userTrees, count] = await Promise.all([
        getUserTrees(),
        getTreeCount(),
      ]);
      setTrees(userTrees);
      setTotalTrees(count);
    } catch (error) {
      console.error('Error loading trees:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderTreeCard = (treeData: TreeWithDetails, index: number) => (
    <Animated.View
      key={treeData.id}
      entering={FadeInDown.delay(index * 100)}
      style={styles.treeCardWrapper}
    >
      <TouchableOpacity
        onPress={() => setSelectedTree(treeData)}
        activeOpacity={0.7}
      >
        <Card style={styles.treeCard}>
          <View style={styles.treeIconContainer}>
            <Ionicons name="leaf" size={48} color={colors.success} />
          </View>
          <Text style={styles.treeName}>{treeData.tree.name}</Text>
          <Text style={styles.treeRarity}>{treeData.tree.rarity}</Text>
        </Card>
      </TouchableOpacity>
    </Animated.View>
  );

  const renderTreeModal = () => {
    if (!selectedTree) return null;

    return (
      <Modal
        visible={!!selectedTree}
        transparent
        animationType="fade"
        onRequestClose={() => setSelectedTree(null)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setSelectedTree(null)}
        >
          <Pressable style={styles.modalContent} onPress={(e) => e.stopPropagation()}>
            <View style={styles.modalHeader}>
              <TouchableOpacity
                onPress={() => setSelectedTree(null)}
                style={styles.closeButton}
              >
                <Ionicons name="close" size={24} color={colors.text.primary} />
              </TouchableOpacity>
            </View>

            <View style={styles.modalBody}>
              <View style={styles.modalIconContainer}>
                <Ionicons name="leaf" size={80} color={colors.success} />
              </View>

              <Text style={styles.modalTitle}>{selectedTree.tree.name}</Text>
              <Text style={styles.modalRarity}>{selectedTree.tree.rarity.toUpperCase()}</Text>
              <Text style={styles.modalDescription}>{selectedTree.tree.description}</Text>

              <View style={styles.divider} />

              <View style={styles.detailsSection}>
                <DetailRow
                  icon="calendar-outline"
                  label="Earned"
                  value={formatRelativeDate(selectedTree.earnedAt)}
                />
                <DetailRow
                  icon="timer-outline"
                  label="Session Duration"
                  value={formatDuration(selectedTree.sessionDuration || 0)}
                />
                {selectedTree.sessionCategory && (
                  <DetailRow
                    icon="pricetag-outline"
                    label="Category"
                    value={selectedTree.sessionCategory}
                  />
                )}
              </View>
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>My Forest</Text>
        <View style={styles.badge}>
          <Ionicons name="leaf" size={16} color={colors.text.inverse} />
          <Text style={styles.badgeText}>{totalTrees} Trees</Text>
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {loading ? (
          <Text style={styles.emptyText}>Loading your forest...</Text>
        ) : trees.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="leaf-outline" size={64} color={colors.text.secondary} />
            <Text style={styles.emptyText}>No trees yet</Text>
            <Text style={styles.emptySubtext}>
              Complete focus sessions to grow your forest
            </Text>
          </View>
        ) : (
          <View style={styles.grid}>
            {trees.map((tree, index) => renderTreeCard(tree, index))}
          </View>
        )}
      </ScrollView>

      {renderTreeModal()}
    </SafeAreaView>
  );
}

const DetailRow: React.FC<{ icon: string; label: string; value: string }> = ({
  icon,
  label,
  value,
}) => (
  <View style={styles.detailRow}>
    <View style={styles.detailLeft}>
      <Ionicons name={icon as any} size={20} color={colors.text.secondary} />
      <Text style={styles.detailLabel}>{label}</Text>
    </View>
    <Text style={styles.detailValue}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
  },
  title: {
    ...typography.h1,
    color: colors.text.primary,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary.main,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    gap: spacing.xs,
  },
  badgeText: {
    ...typography.caption,
    color: colors.text.inverse,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.lg,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  treeCardWrapper: {
    width: '48%',
  },
  treeCard: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  treeIconContainer: {
    marginBottom: spacing.md,
  },
  treeName: {
    ...typography.body,
    fontWeight: '600',
    color: colors.text.primary,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  treeRarity: {
    ...typography.small,
    color: colors.text.secondary,
    textTransform: 'uppercase',
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xxl,
  },
  emptyText: {
    ...typography.h3,
    color: colors.text.secondary,
    marginTop: spacing.md,
  },
  emptySubtext: {
    ...typography.body,
    color: colors.text.secondary,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: colors.background.card,
    borderRadius: borderRadius.lg,
    width: '85%',
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    padding: spacing.md,
  },
  closeButton: {
    padding: spacing.xs,
  },
  modalBody: {
    padding: spacing.lg,
    paddingTop: 0,
  },
  modalIconContainer: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  modalTitle: {
    ...typography.h2,
    color: colors.text.primary,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  modalRarity: {
    ...typography.caption,
    color: colors.primary.main,
    textAlign: 'center',
    fontWeight: '600',
    marginBottom: spacing.md,
  },
  modalDescription: {
    ...typography.body,
    color: colors.text.secondary,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.lg,
  },
  detailsSection: {
    gap: spacing.md,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  detailLabel: {
    ...typography.body,
    color: colors.text.secondary,
  },
  detailValue: {
    ...typography.body,
    color: colors.text.primary,
    fontWeight: '600',
  },
});
