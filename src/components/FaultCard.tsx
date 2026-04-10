import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme/theme';
import { Fault } from '../models/types';

interface FaultCardProps {
  fault: Fault;
  onEdit: (fault: Fault) => void;
  onDelete: (id: number) => void;
  index: number;
}

const getPriorityConfig = (priority: string) => {
  switch (priority) {
    case 'high':
      return {
        label: 'HIGH',
        color: theme.colors.priorityHigh,
        bg: theme.colors.priorityHighBg,
        icon: 'alert-circle' as const,
      };
    case 'medium':
      return {
        label: 'MEDIUM',
        color: theme.colors.priorityMedium,
        bg: theme.colors.priorityMediumBg,
        icon: 'warning' as const,
      };
    default:
      return {
        label: 'LOW',
        color: theme.colors.priorityLow,
        bg: theme.colors.priorityLowBg,
        icon: 'checkmark-circle' as const,
      };
  }
};

const getStatusConfig = (status: string | undefined) => {
  switch (status) {
    case 'completed':
      return { label: 'COMPLETED', color: theme.colors.success, bg: theme.colors.successBg, icon: 'checkmark-circle' as const };
    case 'in-progress':
      return { label: 'IN PROGRESS', color: theme.colors.primary, bg: theme.colors.primaryGhost, icon: 'sync-circle' as const };
    default:
      return { label: 'UNSOLVED', color: theme.colors.textSecondary, bg: theme.colors.borderLight, icon: 'help-circle' as const };
  }
};

const formatDate = (dateStr: string) => {
  try {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return dateStr;
  }
};

export const FaultCard: React.FC<FaultCardProps> = ({ fault, onEdit, onDelete, index }) => {
  const priorityConfig = getPriorityConfig(fault.priority);
  const statusConfig = getStatusConfig(fault.status);

  return (
    <Animated.View style={[styles.card]}>
      {/* Priority accent bar */}
      <View style={[styles.accentBar, { backgroundColor: priorityConfig.color }]} />
      
      <View style={styles.cardContent}>
        {/* Header row */}
        <View style={styles.titleRow}>
          <Text style={[styles.title, fault.status === 'completed' && styles.titleCompleted]} numberOfLines={1}>
            {fault.title}
          </Text>
          <View style={[styles.badge, { backgroundColor: priorityConfig.bg }]}>
            <Ionicons name={priorityConfig.icon} size={12} color={priorityConfig.color} />
            <Text style={[styles.badgeText, { color: priorityConfig.color }]}>
              {priorityConfig.label}
            </Text>
          </View>
        </View>
        <View style={[styles.badge, styles.statusBadge, { backgroundColor: statusConfig.bg }]}>
          <Ionicons name={statusConfig.icon} size={12} color={statusConfig.color} />
          <Text style={[styles.badgeText, { color: statusConfig.color }]}>
            {statusConfig.label}
          </Text>
        </View>

        {/* Description */}
        <Text style={styles.description} numberOfLines={2}>
          {fault.description}
        </Text>

        {/* Footer */}
        <View style={styles.footer}>
          <View style={styles.dateRow}>
            <Ionicons name="time-outline" size={13} color={theme.colors.textTertiary} />
            <Text style={styles.dateText}>{formatDate(fault.createdAt)}</Text>
          </View>

          <View style={styles.actions}>
            <TouchableOpacity
              style={styles.actionBtn}
              onPress={() => onEdit(fault)}
              activeOpacity={0.7}
            >
              <Ionicons name="create-outline" size={18} color={theme.colors.primary} />
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionBtn, styles.deleteBtn]}
              onPress={() => fault.id && onDelete(fault.id)}
              activeOpacity={0.7}
            >
              <Ionicons name="trash-outline" size={18} color={theme.colors.error} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.md,
    flexDirection: 'row',
    overflow: 'hidden',
    ...theme.shadows.md,
  },
  accentBar: {
    width: 4,
  },
  cardContent: {
    flex: 1,
    padding: theme.spacing.md,
  },
  headerRow: {
    marginBottom: theme.spacing.sm,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    ...theme.typography.h3,
    color: theme.colors.textPrimary,
    flex: 1,
    marginRight: theme.spacing.sm,
  },
  titleCompleted: {
    color: theme.colors.textTertiary,
    textDecorationLine: 'line-through',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.full,
    gap: 4,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    marginTop: 6,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  description: {
    ...theme.typography.bodySmall,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.md,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: theme.colors.divider,
    paddingTop: theme.spacing.sm,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  dateText: {
    ...theme.typography.caption,
    color: theme.colors.textTertiary,
  },
  actions: {
    flexDirection: 'row',
    gap: 4,
  },
  actionBtn: {
    padding: 8,
    borderRadius: theme.borderRadius.sm,
    backgroundColor: theme.colors.primaryGhost,
  },
  deleteBtn: {
    backgroundColor: theme.colors.errorBg,
  },
});
