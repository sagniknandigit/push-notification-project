import React, { createContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '../types/auth.types';
import { Platform } from 'react-native';
import { logoutDevice } from '../api/device.api';

interface AuthContextProps {
  user: User | null;
  isLoading: boolean;
  login: (token: string, user: User) => Promise<void>;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextProps>({
  user: null,
  isLoading: true,
  login: async () => {},
  logout: async () => {},
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const loadSession = async () => {
      try {
        const storedToken = await AsyncStorage.getItem('@jwt_token');
        const storedUser = await AsyncStorage.getItem('@user_data');
        if (storedToken && storedUser) {
          setUser(JSON.parse(storedUser));
          import('../services/firebaseMessaging').then(m => m.registerAppWithFCM());
        }
      } catch (e) {
        console.error('Failed to restore session', e);
      } finally {
        setIsLoading(false);
      }
    };
    loadSession();
  }, []);

  const login = async (token: string, userData: User) => {
    try {
      await AsyncStorage.setItem('@jwt_token', token);
      await AsyncStorage.setItem('@user_data', JSON.stringify(userData));
      setUser(userData);
      import('../services/firebaseMessaging').then(m => m.registerAppWithFCM());
    } catch (e) {
      console.error('Failed to save session', e);
    }
  };

  const logout = async () => {
    try {
      await logoutDevice(Platform.OS);
    } catch (e) {
      console.error('Error logging out device', e);
    }
    try {
      await AsyncStorage.removeItem('@jwt_token');
      await AsyncStorage.removeItem('@user_data');
      setUser(null);
    } catch (e) {
      console.error('Failed to clear session', e);
    }
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
