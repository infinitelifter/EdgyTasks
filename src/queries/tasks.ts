import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createTask, deleteTask, getTaskDetail, getTasks, updateTask } from '../api/tasks';
import { Task } from '../types/task';
import { TaskStatus } from '../types/task';

export const taskKeys = {
  all: ['tasks'] as const,
  list: () => ['tasks'] as const,
  detail: (id: number) => ['task', id] as const,
};

export const useTasksQuery = () => {
  return useQuery({
    queryKey: taskKeys.list(),
    queryFn: getTasks,
  });
};

export const useTaskDetailQuery = (id: number, enabled = true) => {
  return useQuery({
    queryKey: taskKeys.detail(id),
    queryFn: () => getTaskDetail(id),
    enabled,
  });
};

export const useCreateTaskMutation = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: createTask,
    onSuccess: (created) => {
      qc.setQueryData<Task[]>(taskKeys.list(), (prev) => (prev ? [created, ...prev] : [created]));
      qc.setQueryData(taskKeys.detail(created.id), created);
    },
    onSettled: () => {
      qc.invalidateQueries({ queryKey: taskKeys.list() });
    },
  });
};

export const useUpdateTaskMutation = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (vars: { id: number; payload: Partial<{ name: string; description: string; estimation: string; status: TaskStatus }> }) =>
      updateTask(vars.id, vars.payload),
    onSuccess: (updated) => {
      qc.setQueryData<Task[]>(taskKeys.list(), (prev) => prev?.map(t => (t.id === updated.id ? updated : t)) ?? prev);
      qc.setQueryData(taskKeys.detail(updated.id), updated);
    },
    onSettled: () => {
      qc.invalidateQueries({ queryKey: taskKeys.list() });
    },
  });
};

export const useDeleteTaskMutation = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => deleteTask(id),
    onSuccess: (_, id) => {
      qc.setQueryData<Task[]>(taskKeys.list(), (prev) => prev?.filter(t => t.id !== id) ?? prev);
      qc.removeQueries({ queryKey: taskKeys.detail(id) });
    },
    onSettled: () => {
      qc.invalidateQueries({ queryKey: taskKeys.list() });
    },
  });
};
