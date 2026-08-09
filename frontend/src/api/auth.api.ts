import { apiClient } from './client';
import { AuthResponse } from '../types/auth.types';

export const register = async (data: any): Promise<AuthResponse> => {
  const response = await apiClient.post('/auth/register', data);
  return response.data;
};

export const login = async (data: any): Promise<AuthResponse> => {
  const response = await apiClient.post('/auth/login', data);
  return response.data;
};
