import React from 'react';
import { View, ViewStyle } from 'react-native';
import Text from './Text';
import { useTheme } from '../theme/useTheme';

type PillVariant = 'brandSolid' | 'outline';

type PillProps = {
  label: string;
  variant?: PillVariant;
  style?: ViewStyle;
};

const Pill: React.FC<PillProps> = ({ label, variant = 'outline', style }) => {
  const { components } = useTheme();
  const pillStyle = components.pill[variant];

  return (
    <View
      style={[
        {
          minHeight: pillStyle.height,
          borderRadius: pillStyle.borderRadius,
          paddingHorizontal: pillStyle.paddingHorizontal,
          paddingVertical: pillStyle.paddingVertical,
          backgroundColor: pillStyle.backgroundColor,
          borderColor: pillStyle.borderColor,
          borderWidth: pillStyle.borderWidth,
          alignItems: 'center',
          justifyContent: 'center',
        },
        style,
      ]}
    >
      <Text
        variant="special/tag"
        color={pillStyle.labelColor}
        style={{
          includeFontPadding: false,
          fontSize: 10,
          lineHeight: 14,
          fontWeight: '800',
          letterSpacing: 1.5,
          textAlign: 'center',
        }}
        numberOfLines={1}
      >
        {label.toUpperCase()}
      </Text>
    </View>
  );
};

export default Pill;
