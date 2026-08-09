export interface RegisterDevicePayload {
  fcmToken: string;
  platform: 'ios' | 'android' | 'web';
}

export interface UpdateTokenPayload {
  newfcmToken: string;
  platform: 'ios' | 'android' | 'web';
}
