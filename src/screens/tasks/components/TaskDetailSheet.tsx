import React, { useMemo } from 'react';
import { Modal, Pressable, View, Image } from 'react-native';
import Text from '../../../components/Text';
import Button from '../../../components/Button';
import Pill from '../../../components/Pill';
import { useTheme } from '../../../theme/useTheme';
import { Task, TaskStatus } from '../../../types/task';
import { icons } from '../../../../assets/icons';

type TaskDetailSheetProps = {
  visible: boolean;
  task: Task | null;
  updating: boolean;
  onClose: () => void;
  onChangeStatus: (status: TaskStatus) => Promise<void> | void;
  onDelete: () => Promise<void> | void;
  onEdit: () => void;
};

const statusLabels: Record<TaskStatus, string> = {
  backlog: 'Backlog',
  in_progress: 'Doing',
  done: 'Done',
};

const TaskDetailSheet: React.FC<TaskDetailSheetProps> = ({
  visible,
  task,
  updating,
  onClose,
  onChangeStatus,
  onDelete,
  onEdit,
}) => {
  const { colors, spacing } = useTheme();

  const isHighPriority = (t: Task | null) => t?.name?.toLowerCase().includes('high priority');

  const actions = useMemo(() => {
    if (!task) return { leftLabel: '', rightLabel: '' as const };

    if (task.status === 'backlog') return { leftLabel: "IT'S DONE", rightLabel: "I'M ON IT" } as const;
    if (task.status === 'in_progress') return { leftLabel: 'BACK TO TO-DO', rightLabel: "IT'S DONE" } as const;

    return { leftLabel: 'DELETE', rightLabel: 'BACK TO TO-DO' } as const;
  }, [task]);

  if (!task) return null;

  const highPriority = isHighPriority(task);

  const taskIcon =
    task.status === 'done' ? icons.taskDone : highPriority ? icons.taskHeart : icons.task;

  const handleLeft = async () => {
    if (task.status === 'backlog') return onChangeStatus('done');
    if (task.status === 'in_progress') return onChangeStatus('backlog');
    if (task.status === 'done') return onDelete();
  };

  const handleRight = async () => {
    if (task.status === 'backlog') return onChangeStatus('in_progress');
    if (task.status === 'in_progress') return onChangeStatus('done');
    if (task.status === 'done') return onChangeStatus('backlog');
  };

  const handleEdit = () => {
    onClose();
    requestAnimationFrame(() => {
      onEdit();
    });
  };

  return (
    <Modal transparent visible={visible} animationType="slide" onRequestClose={onClose}>
      <Pressable style={{ flex: 1, backgroundColor: colors.overlay }} onPress={onClose} />

      <View
        style={{
          width: '100%',
          backgroundColor: colors.card,
          paddingTop: spacing.lg,
          paddingBottom: spacing.xl,
          paddingHorizontal: spacing.lg,
          borderTopLeftRadius: 12,
          borderTopRightRadius: 12,
          borderTopWidth: 2,
          borderTopColor: colors.grey200,
          shadowColor: '#000000',
          shadowOpacity: 0.15,
          shadowRadius: 20,
          shadowOffset: { width: 0, height: -12 },
          elevation: 20,
        }}
      >
        <View
          style={{
            alignSelf: 'center',
            width: 40,
            height: 3,
            borderRadius: 2,
            backgroundColor: colors.textSecondary,
            opacity: 0.5,
            marginBottom: spacing.lg,
          }}
        />

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: spacing.xl,
          }}
        >
          <View
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              borderWidth: 1,
              borderColor: colors.grey200,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Image source={taskIcon} style={{ width: 20, height: 20 }} resizeMode="contain" />
          </View>

          <Pressable onPress={handleEdit}>
            <Text variant="special/tag" color={colors.grey400}>
              EDIT
            </Text>
          </Pressable>
        </View>

        <View style={{ flexDirection: 'row', marginBottom: spacing.sm, columnGap: spacing.xs }}>
          {task.estimation ? <Pill label={task.estimation} variant="brandSolid" /> : null}
          <Pill label={statusLabels[task.status]} variant="outline" />
          {highPriority ? <Pill label="High-priority" variant="outline" /> : null}
        </View>

        <Text variant="body/highlight" color={colors.textPrimary} style={{ marginBottom: spacing.sm, marginTop: spacing.lg }}>
          {task.name}
        </Text>

        {task.description ? (
          <Text variant="body/regular" color={colors.textSecondary} style={{ marginBottom: spacing.xl }}>
            {task.description}
          </Text>
        ) : null}

        <View style={{ flexDirection: 'row', columnGap: spacing.sm }}>
          <View style={{ flex: 1 }}>
            <Button variant="secondary" title={actions.leftLabel} onPress={handleLeft} disabled={updating} />
          </View>
          <View style={{ flex: 1 }}>
            <Button title={actions.rightLabel} onPress={handleRight} disabled={updating} />
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default TaskDetailSheet;
