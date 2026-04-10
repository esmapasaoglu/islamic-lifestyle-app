import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Colors, CategoryColors } from '@/constants/Colors';
import { BorderRadius, Spacing, FontSizes } from '@/constants/theme';

interface BadgeProps {
  label: string;
  color?: string;
  category?: string;
  size?: 'small' | 'medium';
  style?: ViewStyle;
}

export default function Badge({ label, color, category, size = 'small', style }: BadgeProps) {
  const bgColor = color || (category ? CategoryColors[category] : Colors.softTeal) || Colors.softTeal;

  return (
    <View
      style={[
        styles.badge,
        size === 'medium' && styles.badgeMedium,
        { backgroundColor: bgColor + '25' }, // 15% opacity
        style,
      ]}
    >
      <Text
        style={[
          styles.text,
          size === 'medium' && styles.textMedium,
          { color: bgColor },
        ]}
      >
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
    alignSelf: 'flex-start',
  },
  badgeMedium: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
  },
  text: {
    fontSize: FontSizes.xs,
    fontWeight: '600',
  },
  textMedium: {
    fontSize: FontSizes.sm,
  },
});
