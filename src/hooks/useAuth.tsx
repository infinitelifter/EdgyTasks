import React, { createContext, useContext, useEffect, useMemo, useState, ReactNode, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { jwtDecode } from 'jwt-decode';
import { login as loginRequest } from '../api/auth';
import { AuthResponse } from '../types/auth';
import { User } from '../types/user';
import { subscribeUnauthorized } from '../events/authEvents';

type JwtPayload = {
  sub: string;
  email: string;
  first_name: string;
  last_name: string;
};

type AuthContextValue = {
  user: User | null;
  accessToken: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const ACCESS_TOKEN_KEY = 'accessToken';

const decodeUserFromToken = (token: string): User => {
  const decoded = jwtDecode<JwtPayload>(token);
  return {
    id: Number(decoded.sub),
    email: decoded.email,
    first_name: decoded.first_name,
    last_name: decoded.last_name,
  };
};

const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const logout = useCallback(async () => {
    setUser(null);
    setAccessToken(null);
    await AsyncStorage.removeItem(ACCESS_TOKEN_KEY);
  }, []);

  useEffect(() => {
    const restoreSession = async () => {
      try {
        const storedToken = await AsyncStorage.getItem(ACCESS_TOKEN_KEY);
        if (storedToken) {
          setAccessToken(storedToken);
          setUser(decodeUserFromToken(storedToken));
        }
      } finally {
        setLoading(false);
      }
    };

    restoreSession();
  }, []);

  useEffect(() => {
    const unsub = subscribeUnauthorized(() => {
      logout();
    });
    return unsub;
  }, [logout]);

  const login = useCallback(async (email: string, password: string) => {
    const response: AuthResponse = await loginRequest(email, password);
    await AsyncStorage.setItem(ACCESS_TOKEN_KEY, response.access_token);
    setAccessToken(response.access_token);
    setUser(decodeUserFromToken(response.access_token));
  }, []);

  const value = useMemo(
    () => ({
      user,
      accessToken,
      loading,
      login,
      logout,
    }),
    [accessToken, loading, login, logout, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

const useAuth = (): AuthContextValue => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export { AuthProvider, useAuth };
