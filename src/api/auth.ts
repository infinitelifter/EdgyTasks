import { api } from './client';
import { AuthResponse } from '../types/auth';

type RegisterPayload = {
  email: string;
  first_name: string;
  last_name: string;
  password: string;
};

const login = async (email: string, password: string): Promise<AuthResponse> => {
  const response = await api.post<AuthResponse>('/auth/login', { email, password });
  return response.data;
};

const register = async (payload: RegisterPayload): Promise<AuthResponse> => {
  const response = await api.post<AuthResponse>('/auth/register', payload);
  return response.data;
};

const refreshToken = async (): Promise<AuthResponse> => {
  const response = await api.post<AuthResponse>('/auth/refresh');
  return response.data;
};

export { login, register, refreshToken };
