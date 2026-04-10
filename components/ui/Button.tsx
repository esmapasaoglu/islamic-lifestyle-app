import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
} from 'react-native';
import { Colors } from '@/constants/Colors';
import { BorderRadius, Spacing, FontSizes } from '@/constants/theme';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export default function Button({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  icon,
  style,
  textStyle,
}: ButtonProps) {
  const buttonStyles = [
    styles.base,
    styles[variant],
    styles[`size_${size}`],
    disabled && styles.disabled,
    style,
  ];

  const textStyles = [
    styles.text,
    styles[`text_${variant}`],
    styles[`textSize_${size}`],
    disabled && styles.textDisabled,
    textStyle,
  ];

  return (
    <TouchableOpacity
      style={buttonStyles}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === 'primary' ? Colors.textInverse : Colors.goldAccent}
          size="small"
        />
      ) : (
        <>
          {icon}
          <Text style={textStyles}>{title}</Text>
        </>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  primary: {
    backgroundColor: Colors.goldAccent,
    borderRadius: BorderRadius.card,
  },
  secondary: {
    backgroundColor: Colors.softBeige,
    borderRadius: BorderRadius.card,
  },
  outline: {
    backgroundColor: 'transparent',
    borderRadius: BorderRadius.card,
    borderWidth: 1.5,
    borderColor: Colors.goldAccent,
  },
  ghost: {
    backgroundColor: 'transparent',
    borderRadius: BorderRadius.card,
  },
  size_small: {
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.base,
  },
  size_medium: {
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
  },
  size_large: {
    paddingVertical: Spacing.base,
    paddingHorizontal: Spacing['2xl'],
  },
  disabled: {
    opacity: 0.5,
  },
  text: {
    fontWeight: '600',
  },
  text_primary: {
    color: Colors.textInverse,
    fontSize: FontSizes.base,
  },
  text_secondary: {
    color: Colors.textPrimary,
    fontSize: FontSizes.base,
  },
  text_outline: {
    color: Colors.goldAccent,
    fontSize: FontSizes.base,
  },
  text_ghost: {
    color: Colors.goldAccent,
    fontSize: FontSizes.base,
  },
  textSize_small: {
    fontSize: FontSizes.sm,
  },
  textSize_medium: {
    fontSize: FontSizes.base,
  },
  textSize_large: {
    fontSize: FontSizes.lg,
  },
  textDisabled: {
    opacity: 0.7,
  },
});
