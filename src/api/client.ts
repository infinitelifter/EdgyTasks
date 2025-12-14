import axios, { InternalAxiosRequestConfig } from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { emitUnauthorized } from '../events/authEvents';

const API_BASE_URL = 'https://rn-test-api.edgy-dev.com/api/v1';
const AUTH_HEADER_KEY = 'X-AUTH-KEY';
const TOKEN_STORAGE_KEY = 'accessToken';
const API_KEY = 'KI4u8gbrgRh19ggXQwbo';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    [AUTH_HEADER_KEY]: API_KEY,
  },
});

apiClient.interceptors.request.use(
  async (config: InternalAxiosRequestConfig): Promise<InternalAxiosRequestConfig> => {
    const storedToken = await AsyncStorage.getItem(TOKEN_STORAGE_KEY);

    if (storedToken) {
      config.headers.Authorization = `Bearer ${storedToken}`;
    }

    return config;
  },
);

apiClient.interceptors.response.use(
  response => response,
  async error => {
    const status = error?.response?.status;

    if (status === 401) {
      await AsyncStorage.removeItem(TOKEN_STORAGE_KEY);
      emitUnauthorized();
    }

    return Promise.reject(error);
  },
);

export { apiClient as api };
