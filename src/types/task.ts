import { User } from './user';

export type TaskStatus = 'backlog' | 'in_progress' | 'done';

export type Task = {
  id: number;
  name: string;
  description: string | null;
  estimation: string | null;
  status: TaskStatus;
  created_at: string;
  updated_at: string;
  user: User;
};
