import { apiClient } from './client';
import { RegisterDevicePayload, UpdateTokenPayload } from '../types/device.types';

export const registerDevice = async (data: RegisterDevicePayload) => {
  const response = await apiClient.post('/device/register', data);
  return response.data;
};

export const updateDeviceToken = async (data: UpdateTokenPayload) => {
  const response = await apiClient.patch('/device/update-token', data);
  return response.data;
};

export const logoutDevice = async (platform: string) => {
  const response = await apiClient.delete('/device/logout', { data: { platform } });
  return response.data;
};
