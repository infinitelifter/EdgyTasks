import React from 'react';
import { Pressable, View } from 'react-native';
import Text from '../../../components/Text';
import { useTheme } from '../../../theme/useTheme';
import { TaskStatus } from '../../../types/task';

type TasksStatusTabsProps = {
  selectedStatus: TaskStatus;
  onChangeStatus: (status: TaskStatus) => void;
};

const tabs: { key: TaskStatus; label: string }[] = [
  { key: 'backlog', label: 'Backlog' },
  { key: 'in_progress', label: 'Doing' },
  { key: 'done', label: 'Done' },
];

const TasksStatusTabs: React.FC<TasksStatusTabsProps> = ({ selectedStatus, onChangeStatus }) => {
  const { colors, spacing } = useTheme();

  return (
    <View
      style={{
        flexDirection: 'row',
        paddingHorizontal: spacing.md,
        justifyContent: 'space-between',
      }}
    >
      {tabs.map(tab => {
        const isSelected = tab.key === selectedStatus;

        return (
          <Pressable
            key={tab.key}
            onPress={() => onChangeStatus(tab.key)}
            style={{
              flex: 1,
              alignItems: 'center',
              paddingBottom: spacing.sm,
              borderBottomWidth: 2,
              borderBottomColor: isSelected ? colors.primary : 'transparent',
            }}
          >
            <Text
              color={isSelected ? colors.primary : colors.textSecondary}
              style={{
                fontFamily: 'ObjektivMk1-Bold',
                fontSize: 14,
                lineHeight: 14,
                includeFontPadding: false,
              }}
              numberOfLines={1}
            >
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};

export default TasksStatusTabs;
