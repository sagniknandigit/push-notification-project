export type NotificationStatus = 'pending' | 'sent' | 'failed';

export interface AppNotification {
  _id: string;
  title: string;
  body: string;
  status: NotificationStatus;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface SendNotificationPayload {
  title: string;
  body: string;
}
