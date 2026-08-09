import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Alert } from 'react-native';
import { AppInput } from '../components/AppInput';
import { AppButton } from '../components/AppButton';
import { sendNotification } from '../api/notification.api';
import Icon from 'react-native-vector-icons/Ionicons';

import { getMessaging, getToken } from '@react-native-firebase/messaging';

export const DeveloperToolsScreen = ({ navigation }: any) => {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [loading, setLoading] = useState(false);
  const [fcmToken, setFcmToken] = useState('');

  const handleSend = async () => {
    if (!title || !body) {
      Alert.alert('Error', 'Please fill in both title and body');
      return;
    }
    setLoading(true);
    try {
      await sendNotification({ title, body });
      Alert.alert('Success', 'Notification request sent to backend');
      setTitle('');
      setBody('');
    } catch (e: any) {
      Alert.alert('Error', e.response?.data?.message || 'Failed to send notification');
    } finally {
      setLoading(false);
    }
  };

  const fetchToken = async () => {
    try {
      const messaging = getMessaging();
      const token = await getToken(messaging);
      setFcmToken(token);
    } catch (e) {
      Alert.alert('Error', 'Could not fetch token');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Icon name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Developer Tools</Text>
        </View>

        <View style={styles.content}>
          <Text style={styles.sectionTitle}>Send Test Notification</Text>
          <Text style={styles.description}>
            This tool sends a POST request to /notification/send. The backend will process this asynchronously.
          </Text>

          <AppInput
            label="Notification Title"
            placeholder="e.g., New Feature Available!"
            value={title}
            onChangeText={setTitle}
          />
          <AppInput
            label="Notification Body"
            placeholder="e.g., Check out our latest update."
            value={body}
            onChangeText={setBody}
            multiline
            numberOfLines={3}
          />

          <AppButton
            title="Send Test Notification"
            onPress={handleSend}
            loading={loading}
            style={styles.button}
          />

          <View style={{ marginTop: 40 }}>
            <Text style={styles.sectionTitle}>Device Info</Text>
            <AppButton title="Show My FCM Token" onPress={fetchToken} style={{ marginTop: 10, backgroundColor: '#333' }} />
            {fcmToken ? (
              <Text selectable style={{ color: '#00e676', marginTop: 16, padding: 12, backgroundColor: '#1E1E1E', borderRadius: 8 }}>
                {fcmToken}
              </Text>
            ) : null}
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#121212' },
  container: { flex: 1 },
  header: { padding: 16, flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#282828' },
  backButton: { marginRight: 16 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#fff' },
  
  content: { padding: 24 },
  sectionTitle: { fontSize: 24, fontWeight: 'bold', color: '#fff', marginBottom: 8 },
  description: { fontSize: 14, color: '#b3b3b3', marginBottom: 24, lineHeight: 20 },
  button: { marginTop: 16 },
});
