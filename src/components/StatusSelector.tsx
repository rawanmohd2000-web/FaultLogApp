import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { theme } from '../theme/theme';

interface StatusSelectorProps {
  value: 'unsolved' | 'in-progress' | 'completed';
  onChange: (status: 'unsolved' | 'in-progress' | 'completed') => void;
}

const statuses: Array<{ key: 'unsolved' | 'in-progress' | 'completed'; label: string; color: string; bg: string }> = [
  { key: 'unsolved', label: 'Unsolved', color: theme.colors.textSecondary, bg: theme.colors.borderLight },
  { key: 'in-progress', label: 'In Progress', color: theme.colors.primary, bg: theme.colors.primaryGhost },
  { key: 'completed', label: 'Completed', color: theme.colors.success, bg: theme.colors.successBg },
];

export const StatusSelector: React.FC<StatusSelectorProps> = ({ value, onChange }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>STATUS</Text>
      <View style={styles.row}>
        {statuses.map((p) => {
          const isSelected = value === p.key;
          return (
            <TouchableOpacity
              key={p.key}
              style={[
                styles.chip,
                { borderColor: p.color },
                isSelected && { backgroundColor: p.color },
              ]}
              onPress={() => onChange(p.key)}
              activeOpacity={0.8}
            >
              <View
                style={[
                  styles.dot,
                  { backgroundColor: isSelected ? '#FFFFFF' : p.color },
                ]}
              />
              <Text
                style={[
                  styles.chipText,
                  { color: isSelected ? '#FFFFFF' : p.color },
                ]}
              >
                {p.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.md,
  },
  label: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    marginBottom: 6,
    letterSpacing: 0.8,
  },
  row: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  chip: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 4,
    borderRadius: theme.borderRadius.md,
    borderWidth: 1.5,
    gap: 4,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
