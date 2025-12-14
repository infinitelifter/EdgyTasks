import { api } from './client';
import { Task, TaskStatus } from '../types/task';

type CreateTaskPayload = {
  name: string;
  description?: string;
  estimation?: string;
  status: TaskStatus;
};

type UpdateTaskPayload = Partial<{
  name: string;
  description: string;
  estimation: string;
  status: TaskStatus;
}>;

const getTasks = async (): Promise<Task[]> => {
  const response = await api.get<{ data: Task[] }>('/tasks');
  return response.data.data;
};

const getTaskDetail = async (id: number): Promise<Task> => {
  const response = await api.get<{ data: Task }>(`/tasks/${id}`);
  return response.data.data;
};

const createTask = async (payload: CreateTaskPayload): Promise<Task> => {
  const response = await api.post<{ data: Task }>('/tasks', payload);
  return response.data.data;
};

const updateTask = async (id: number, payload: UpdateTaskPayload): Promise<Task> => {
  const response = await api.put<{ data: Task }>(`/tasks/${id}`, payload);
  return response.data.data;
};

const deleteTask = async (id: number): Promise<void> => {
  await api.delete(`/tasks/${id}`);
};

export { getTasks, getTaskDetail, createTask, updateTask, deleteTask };
