import React from 'react';
import { ActivityIndicator, StyleSheet, TouchableOpacity, View, ViewStyle, StyleProp } from 'react-native';
import Text from './Text';
import { useTheme } from '../theme/useTheme';

type ButtonVariant = 'primary' | 'secondary';

type ButtonProps = {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
};

const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  style,
}) => {
  const { spacing, components, colors } = useTheme();
  const cfg = components.button[variant];
  const isDisabled = disabled || loading;

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      accessibilityRole="button"
      disabled={isDisabled}
      onPress={onPress}
      style={[
        styles.base,
        {
          paddingVertical: spacing.sm,
          paddingHorizontal: spacing.lg,
          backgroundColor: cfg.backgroundColor,
          borderColor: cfg.borderColor,
          borderWidth: cfg.borderWidth,
          opacity: isDisabled ? 0.6 : 1,
        },
        style,
      ]}
    >
      {loading ? (
        <View style={{ height: 12, justifyContent: 'center' }}>
          <ActivityIndicator
            size="small"
            color={variant === 'secondary' ? colors.textPrimary : cfg.labelColor}
          />
        </View>
      ) : (
        <Text variant="special/tag" color={cfg.labelColor} numberOfLines={1} style={styles.label}>
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    borderRadius: 12,
    minHeight: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    textAlign: 'center',
    includeFontPadding: false,
    fontSize: 12,
    lineHeight: 12,
    fontWeight: '800',
    letterSpacing: 1.8,
  },
});

export default Button;
