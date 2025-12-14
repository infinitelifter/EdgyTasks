import React from 'react';
import { Pressable, View } from 'react-native';
import { useTheme } from '../theme/useTheme';

type ToggleSwitchProps = {
  value: boolean;
  onValueChange?: (next: boolean) => void;
  onChange?: (next: boolean) => void;
  disabled?: boolean;
};

const ToggleSwitch: React.FC<ToggleSwitchProps> = ({ value, onValueChange, onChange, disabled = false }) => {
  const { colors } = useTheme();

  const handlePress = () => {
    if (disabled) return;
    const next = !value;
    if (onValueChange) onValueChange(next);
    else if (onChange) onChange(next);
  };

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled}
      style={{
        width: 36,
        height: 24,
        borderRadius: 999,
        padding: 4,
        borderWidth: value ? 0 : 2,
        borderColor: colors.grey100,
        backgroundColor: value ? colors.primary : 'transparent',
        justifyContent: 'center',
      }}
    >
      <View
        style={{
          width: 16,
          height: 16,
          borderRadius: 999,
          backgroundColor: value ? colors.white : colors.textSecondary,
          alignSelf: value ? 'flex-end' : 'flex-start',
        }}
      />
    </Pressable>
  );
};

export default ToggleSwitch;
