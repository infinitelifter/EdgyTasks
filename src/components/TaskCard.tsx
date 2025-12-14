import React, { useMemo } from 'react';
import { Image, Pressable, View } from 'react-native';
import { Task } from '../types/task';
import Text from './Text';
import { useTheme } from '../theme/useTheme';
import { icons } from '../../assets/icons';
import getInitials from '../utils/getInitials';

type Layout = 'row' | 'grid';

type Props = {
  task: Task;
  layout: Layout;
  onPress: () => void;
};

const isHighPriority = (name: string) => name.toLowerCase().includes('high priority');

const TaskCard: React.FC<Props> = ({ task, layout, onPress }) => {
  const { colors, spacing } = useTheme();
  const isGrid = layout === 'grid';

  const initials = useMemo(
    () => getInitials(task.user.first_name, task.user.last_name),
    [task.user.first_name, task.user.last_name],
  );

  const taskIcon = useMemo(() => {
    if (task.status === 'done') return icons.taskDone;
    if (isHighPriority(task.name)) return icons.taskHeart;
    return icons.task;
  }, [task.name, task.status]);

  const IconBox = (
    <View
      style={{
        width: 44,
        height: 44,
        borderRadius: 16,
        backgroundColor: colors.grey200,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: colors.grey100,
      }}
    >
      <Image source={taskIcon} style={{ width: 22, height: 22 }} resizeMode="contain" />
    </View>
  );

  const Initials = (
    <View
      style={{
        width: 30,
        height: 30,
        borderRadius: 15,
        backgroundColor: colors.grey300,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Text
        color={colors.white}
        numberOfLines={1}
        style={{
          fontFamily: 'ObjektivMk1-XBold',
          fontSize: 12,
          lineHeight: 12,
          letterSpacing: 1.2,
          textAlign: 'center',
          includeFontPadding: false,
        }}
      >
        {initials}
      </Text>
    </View>
  );

  const Title = (
    <Text
      color={colors.black}
      numberOfLines={1}
      style={{
        fontFamily: 'ObjektivMk1-Bold',
        fontSize: 14,
        lineHeight: 14,
        marginBottom: spacing.xs / 2,
        includeFontPadding: false,
      }}
    >
      {task.name}
    </Text>
  );

  const Subtitle = task.estimation ? (
    <Text
      color={colors.textSecondary}
      numberOfLines={1}
      style={{
        fontFamily: 'ObjektivMk1-Medium',
        fontSize: 14,
        lineHeight: 14,
        includeFontPadding: false,
      }}
    >
      {task.estimation}
    </Text>
  ) : null;

  if (!isGrid) {
    return (
      <Pressable
        onPress={onPress}
        style={{
          backgroundColor: colors.surface,
          borderRadius: 16,
          padding: spacing.md,
          marginBottom: spacing.sm,
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          {IconBox}

          <View style={{ flex: 1, marginLeft: spacing.md, marginRight: spacing.md }}>
            {Title}
            {Subtitle}
          </View>

          {Initials}
        </View>
      </Pressable>
    );
  }

  return (
    <Pressable
      onPress={onPress}
      style={{
        backgroundColor: colors.surface,
        borderRadius: 16,
        padding: spacing.md,
        flex: 1,
        marginBottom: spacing.sm,
      }}
    >
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        {IconBox}
        {Initials}
      </View>

      <View style={{ marginTop: spacing.md }}>
        {Title}
        {Subtitle}
      </View>
    </Pressable>
  );
};

export default TaskCard;
