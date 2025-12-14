import React, { useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, View, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import Text from '../../components/Text';
import TaskCard from '../../components/TaskCard';
import Button from '../../components/Button';
import { useTheme } from '../../theme/useTheme';
import { Task, TaskStatus } from '../../types/task';
import { User } from '../../types/user';
import { TaskStackParamList } from '../../navigation/TasksStack';
import { icons } from '../../../assets/icons';

import TasksHeader from './components/TasksHeader';
import TasksStatusTabs from './components/TasksStatusTabs';
import TasksFiltersSheet from './components/TasksFiltersSheet';
import TaskDetailSheet from './components/TaskDetailSheet';

import { useTasksQuery, useUpdateTaskMutation, useDeleteTaskMutation } from '../../queries/tasks';
import { useUsersQuery } from '../../queries/users';

type ViewMode = 'rows' | 'columns';

type TaskListNavProp = NativeStackNavigationProp<TaskStackParamList, 'TaskList'>;

const TaskListScreen: React.FC = () => {
  const { colors, spacing } = useTheme();
  const navigation = useNavigation<TaskListNavProp>();

  const [selectedStatus, setSelectedStatus] = useState<TaskStatus>('backlog');
  const [viewMode, setViewMode] = useState<ViewMode>('rows');

  const [isFilterVisible, setIsFilterVisible] = useState(false);
  const [highPriorityOnly, setHighPriorityOnly] = useState(false);
  const [selectedAuthorIds, setSelectedAuthorIds] = useState<number[]>([]);

  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isTaskDetailVisible, setIsTaskDetailVisible] = useState(false);

  const tasksQuery = useTasksQuery();
  const usersQuery = useUsersQuery();

  const updateTaskMutation = useUpdateTaskMutation();
  const deleteTaskMutation = useDeleteTaskMutation();

  const allTasks = (tasksQuery.data ?? []) as Task[];
  const allUsers = (usersQuery.data ?? []) as User[];

  const loading = tasksQuery.isLoading || usersQuery.isLoading;
  const updatingTask = updateTaskMutation.isPending || deleteTaskMutation.isPending;

  const isHighPriority = (task: Task) => task.name.toLowerCase().includes('high priority');

  const filteredTasks = useMemo(() => {
    let tasks = allTasks.filter(task => task.status === selectedStatus);

    if (highPriorityOnly) {
      tasks = tasks.filter(isHighPriority);
    }

    if (selectedAuthorIds.length > 0) {
      tasks = tasks.filter(task => selectedAuthorIds.includes(task.user.id));
    }

    return tasks;
  }, [allTasks, selectedStatus, highPriorityOnly, selectedAuthorIds]);

  const handleToggleAuthor = (userId: number) => {
    setSelectedAuthorIds(prev => (prev.includes(userId) ? prev.filter(id => id !== userId) : [...prev, userId]));
  };

  const handleResetFilters = () => {
    setHighPriorityOnly(false);
    setSelectedAuthorIds([]);
  };

  const handleTaskPress = (task: Task) => {
    setSelectedTask(task);
    setIsTaskDetailVisible(true);
  };

  const handleChangeStatus = async (status: TaskStatus) => {
    if (!selectedTask) return;
    const updated = await updateTaskMutation.mutateAsync({ id: selectedTask.id, payload: { status } });
    setSelectedTask(updated);
  };

  const handleDeleteTask = async () => {
    if (!selectedTask) return;
    await deleteTaskMutation.mutateAsync(selectedTask.id);
    setIsTaskDetailVisible(false);
    setSelectedTask(null);
  };

  const handleOpenEdit = () => {
    if (!selectedTask) return;
    navigation.navigate('TaskEdit', { taskId: selectedTask.id });
  };

  const handleAddTask = () => {
    navigation.getParent()?.navigate('NewTask' as never);
  };

  const renderTaskItem = ({ item }: { item: Task; index: number }) => (
    <TaskCard task={item} layout={viewMode === 'columns' ? 'grid' : 'row'} onPress={() => handleTaskPress(item)} />
  );

  const emptyStateTitle = selectedStatus === 'done' ? 'Nothing to see here.' : 'All done!';

  if (loading) {
    return (
      <SafeAreaView
        style={{
          flex: 1,
          backgroundColor: colors.background,
          justifyContent: 'center',
          alignItems: 'center',
        }}
        edges={['top']}
      >
        <ActivityIndicator color={colors.primary} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={['top']}>
      <TasksHeader
        viewMode={viewMode}
        onToggleViewMode={() => setViewMode(prev => (prev === 'rows' ? 'columns' : 'rows'))}
        onOpenFilters={() => setIsFilterVisible(true)}
      />

      <TasksStatusTabs selectedStatus={selectedStatus} onChangeStatus={setSelectedStatus} />

      <FlatList
        data={filteredTasks}
        key={viewMode === 'columns' ? 'grid' : 'list'}
        numColumns={viewMode === 'columns' ? 2 : 1}
        columnWrapperStyle={viewMode === 'columns' ? { columnGap: spacing.sm } : undefined}
        keyExtractor={item => String(item.id)}
        contentContainerStyle={{
          paddingTop: spacing.lg,
          paddingHorizontal: spacing.md,
          paddingBottom: spacing.xxl,
        }}
        renderItem={renderTaskItem}
        ListEmptyComponent={
          <View style={{ alignItems: 'center', marginTop: spacing.xl }}>
            <View
              style={{
                width: 56,
                height: 56,
                borderRadius: 16,
                backgroundColor: colors.surface,
                justifyContent: 'center',
                alignItems: 'center',
                marginBottom: spacing.sm,
              }}
            >
              <Image source={icons.check} style={{ width: 24, height: 24 }} resizeMode="contain" />
            </View>
            <Text variant="body/regular" color={colors.textSecondary} style={{ marginBottom: selectedStatus === 'done' ? spacing.md : 0 }}>
              {emptyStateTitle}
            </Text>
            {selectedStatus === 'done' && (
              <View style={{ marginTop: spacing.sm, width: '60%' }}>
                <Button variant="secondary" title="Add task" onPress={handleAddTask} />
              </View>
            )}
          </View>
        }
      />

      <TaskDetailSheet
        visible={isTaskDetailVisible}
        task={selectedTask}
        updating={updatingTask}
        onClose={() => setIsTaskDetailVisible(false)}
        onChangeStatus={handleChangeStatus}
        onDelete={handleDeleteTask}
        onEdit={handleOpenEdit}
      />

      <TasksFiltersSheet
        visible={isFilterVisible}
        onClose={() => setIsFilterVisible(false)}
        highPriorityOnly={highPriorityOnly}
        onToggleHighPriority={() => setHighPriorityOnly(prev => !prev)}
        users={allUsers}
        selectedAuthorIds={selectedAuthorIds}
        onToggleAuthor={handleToggleAuthor}
        onReset={handleResetFilters}
        resultCount={filteredTasks.length}
      />
    </SafeAreaView>
  );
};

export default TaskListScreen;
