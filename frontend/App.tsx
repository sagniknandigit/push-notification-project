import React, { useEffect } from 'react';
import { AuthProvider } from './src/context/AuthContext';
import { RootNavigator } from './src/navigation/RootNavigator';
import { requestUserPermission, listenToTokenRefresh, listenToForegroundMessages } from './src/services/firebaseMessaging';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { LogBox } from 'react-native';

// Ignore specific warnings if necessary
LogBox.ignoreLogs(['new NativeEventEmitter']); 

const App = () => {
  useEffect(() => {
    requestUserPermission();
    const unsubscribeTokenRefresh = listenToTokenRefresh();
    const unsubscribeForegroundMessage = listenToForegroundMessages();

    return () => {
      unsubscribeTokenRefresh();
      unsubscribeForegroundMessage();
    };
  }, []);

  return (
    <SafeAreaProvider>
      <AuthProvider>
        <RootNavigator />
      </AuthProvider>
    </SafeAreaProvider>
  );
};

export default App;
