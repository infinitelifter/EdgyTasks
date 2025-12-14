import { api } from './client';
import { User } from '../types/user';

const getUsers = async (): Promise<User[]> => {
  const response = await api.get<{ data: User[] }>('/users');
  return response.data.data;
};

export { getUsers };
