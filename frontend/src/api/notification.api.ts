import { apiClient } from './client';
import { AppNotification, SendNotificationPayload } from '../types/notification.types';

export const getNotificationHistory = async (): Promise<AppNotification[]> => {
  const response = await apiClient.get('/notification/history');
  return response.data.notifications || response.data; 
};

export const getNotificationStatus = async (notificationId: string): Promise<{ status: string }> => {
  const response = await apiClient.get(`/notification/status/${notificationId}`);
  return response.data;
};

export const sendNotification = async (data: SendNotificationPayload) => {
  const response = await apiClient.post('/notification/send', data);
  return response.data;
};
