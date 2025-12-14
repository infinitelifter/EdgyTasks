import React from 'react';
import { Image, Pressable, View } from 'react-native';
import Text from '../../../components/Text';
import Button from '../../../components/Button';
import GenericModal from '../../../components/modals/GenericModal';
import { useTheme } from '../../../theme/useTheme';
import { User } from '../../../types/user';
import { icons } from '../../../../assets/icons';
import ToggleSwitch from '../../../components/ToggleSwitch';

type TasksFiltersSheetProps = {
  visible: boolean;
  onClose: () => void;
  highPriorityOnly: boolean;
  onToggleHighPriority: () => void;
  users: User[];
  selectedAuthorIds: number[];
  onToggleAuthor: (userId: number) => void;
  onReset: () => void;
  resultCount: number;
};

const TasksFiltersSheet: React.FC<TasksFiltersSheetProps> = ({
  visible,
  onClose,
  highPriorityOnly,
  onToggleHighPriority,
  users,
  selectedAuthorIds,
  onToggleAuthor,
  onReset,
  resultCount,
}) => {
  const { colors, spacing } = useTheme();

  return (
    <GenericModal visible={visible} onClose={onClose}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.xl }}>
        <View
          style={{
            width: 36,
            height: 36,
            borderRadius: 10,
            borderWidth: 1,
            borderColor: colors.border,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Image source={icons.filters} style={{ width: 20, height: 20 }} resizeMode="contain" />
        </View>

        <Pressable onPress={onClose} hitSlop={10}>
          <Text variant="special/tag" color={colors.textSecondary}>
            CLOSE
          </Text>
        </Pressable>
      </View>

      <Text variant="display/h1" color={colors.textPrimary} style={{ marginBottom: spacing.xs }}>
        Filters
      </Text>
      <Text variant="body/regular" color={colors.textSecondary} style={{ marginBottom: spacing.lg }}>
        Filter your tasks to maximize effectiveness.
      </Text>

      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingVertical: spacing.sm,
          paddingHorizontal: spacing.md,
          borderRadius: 16,
          backgroundColor: colors.surface,
          marginBottom: spacing.sm,
        }}
      >
        <Text variant="body/highlight" color={colors.textPrimary}>
          High priority tasks only
        </Text>
        <ToggleSwitch value={highPriorityOnly} onValueChange={onToggleHighPriority} />
      </View>

      {users.map(user => {
        const isSelected = selectedAuthorIds.includes(user.id);
        return (
          <View
            key={user.id}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingVertical: spacing.sm,
              paddingHorizontal: spacing.md,
              borderRadius: 16,
              backgroundColor: colors.surface,
              marginBottom: spacing.xs,
            }}
          >
            <Text variant="body/highlight" color={colors.textPrimary}>
              @{user.first_name.toLowerCase()}
            </Text>
            <ToggleSwitch value={isSelected} onValueChange={() => onToggleAuthor(user.id)} />
          </View>
        );
      })}

      <View style={{ flexDirection: 'row', marginTop: spacing.lg, columnGap: spacing.sm }}>
        <View style={{ flex: 1 }}>
          <Button variant="secondary" title="RESET" onPress={onReset} />
        </View>
        <View style={{ flex: 1 }}>
          <Button title={`SHOW (${resultCount})`} onPress={onClose} />
        </View>
      </View>
    </GenericModal>
  );
};

export default TasksFiltersSheet;
