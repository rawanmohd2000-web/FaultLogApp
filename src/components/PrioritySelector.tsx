import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { theme } from '../theme/theme';

interface PrioritySelectorProps {
  value: 'low' | 'medium' | 'high';
  onChange: (priority: 'low' | 'medium' | 'high') => void;
}

const priorities: Array<{ key: 'low' | 'medium' | 'high'; label: string; color: string; bg: string }> = [
  { key: 'low', label: 'Low', color: theme.colors.priorityLow, bg: theme.colors.priorityLowBg },
  { key: 'medium', label: 'Medium', color: theme.colors.priorityMedium, bg: theme.colors.priorityMediumBg },
  { key: 'high', label: 'High', color: theme.colors.priorityHigh, bg: theme.colors.priorityHighBg },
];

export const PrioritySelector: React.FC<PrioritySelectorProps> = ({ value, onChange }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>PRIORITY</Text>
      <View style={styles.row}>
        {priorities.map((p) => {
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
    paddingHorizontal: 12,
    borderRadius: theme.borderRadius.md,
    borderWidth: 1.5,
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  chipText: {
    fontSize: 14,
    fontWeight: '600',
  },
});
