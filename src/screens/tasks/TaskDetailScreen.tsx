import React from 'react';
import { View } from 'react-native';
import Text from '../../components/Text';
import { useTheme } from '../../theme/useTheme';

const TaskDetailScreen: React.FC = () => {
  const { colors } = useTheme();

  return (
    <View style={{ flex: 1, backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center' }}>
      <Text variant="body/regular" color={colors.textPrimary}>
        Task Detail – TODO
      </Text>
    </View>
  );
};

export default TaskDetailScreen;
