import { 
  getMessaging, 
  requestPermission as rnfRequestPermission, 
  registerDeviceForRemoteMessages, 
  getToken, 
  onTokenRefresh, 
  onMessage 
} from '@react-native-firebase/messaging';
import { Platform, Alert } from 'react-native';
import { registerDevice, updateDeviceToken } from '../api/device.api';

export const requestUserPermission = async () => {
  try {
    const messaging = getMessaging();
    const authStatus = await rnfRequestPermission(messaging);
    const enabled =
      authStatus === 1 || // AUTHORIZED
      authStatus === 2;   // PROVISIONAL

    if (enabled) {
      console.log('Authorization status:', authStatus);
      await registerAppWithFCM();
    }
  } catch (error) {
    console.error('Permission request failed', error);
  }
};

export const registerAppWithFCM = async () => {
  try {
    const messaging = getMessaging();
    if (Platform.OS === 'ios') {
      await registerDeviceForRemoteMessages(messaging);
    }
    const token = await getToken(messaging);
    console.log('FCM Token:', token);
    
    // Send token to backend
    await registerDevice({ fcmToken: token, platform: Platform.OS as any });
  } catch (error) {
    console.error('FCM Registration failed', error);
  }
};

export const listenToTokenRefresh = () => {
  const messaging = getMessaging();
  return onTokenRefresh(messaging, async (newToken: string) => {
    console.log('Token refreshed:', newToken);
    try {
      await updateDeviceToken({ newfcmToken: newToken, platform: Platform.OS as any });
    } catch (error) {
      console.error('Failed to update refreshed token on backend', error);
    }
  });
};

export const listenToForegroundMessages = () => {
  const messaging = getMessaging();
  return onMessage(messaging, async (remoteMessage: any) => {
    console.log('A new FCM message arrived!', JSON.stringify(remoteMessage));
    // Usually you'd use a custom toast here instead of Alert
    Alert.alert(
      remoteMessage.notification?.title || 'New Notification', 
      remoteMessage.notification?.body || 'You have a new message'
    );
  });
};
