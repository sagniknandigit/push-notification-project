import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { getNotificationStatus } from '../api/notification.api';
import Icon from 'react-native-vector-icons/Ionicons';

export const NotificationDetailsScreen = ({ route, navigation }: any) => {
  const { notificationId } = route.params;
  const [status, setStatus] = useState<string>('pending');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const data = await getNotificationStatus(notificationId);
        setStatus(data.status);
      } catch (e) {
        console.error('Failed to fetch status', e);
      } finally {
        setLoading(false);
      }
    };
    fetchStatus();
  }, [notificationId]);

  const getStatusColor = () => {
    switch(status.toLowerCase()) {
      case 'sent': return '#1DB954';
      case 'failed': return '#FF4C4C';
      default: return '#F1C40F';
    }
  };

  const getStatusIcon = () => {
    switch(status.toLowerCase()) {
      case 'sent': return 'checkmark-circle';
      case 'failed': return 'close-circle';
      default: return 'time';
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Icon name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.title}>Details</Text>
        </View>

        {loading ? (
          <ActivityIndicator size="large" color="#1DB954" style={styles.loader} />
        ) : (
          <View style={styles.content}>
            <View style={styles.iconContainer}>
              <Icon name="notifications" size={48} color="#1DB954" />
            </View>
            
            <Text style={styles.notificationTitle}>Notification ID: {notificationId}</Text>
            
            <View style={styles.statusCard}>
              <Text style={styles.statusLabel}>Current Status</Text>
              <View style={styles.statusValueContainer}>
                <Icon name={getStatusIcon()} size={20} color={getStatusColor()} style={styles.statusIcon} />
                <Text style={[styles.statusValue, { color: getStatusColor() }]}>
                  {status.toUpperCase()}
                </Text>
              </View>
            </View>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#121212' },
  container: { flex: 1 },
  header: { padding: 16, flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#282828' },
  backButton: { marginRight: 16 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#fff' },
  
  loader: { marginTop: 40 },
  
  content: { padding: 24, alignItems: 'center' },
  iconContainer: { width: 96, height: 96, borderRadius: 48, backgroundColor: '#181818', justifyContent: 'center', alignItems: 'center', marginBottom: 24, borderWidth: 1, borderColor: '#282828' },
  notificationTitle: { fontSize: 16, color: '#b3b3b3', marginBottom: 32, textAlign: 'center' },
  
  statusCard: { backgroundColor: '#181818', borderRadius: 12, padding: 20, width: '100%', borderWidth: 1, borderColor: '#282828', alignItems: 'center' },
  statusLabel: { color: '#888', fontSize: 14, marginBottom: 8 },
  statusValueContainer: { flexDirection: 'row', alignItems: 'center' },
  statusIcon: { marginRight: 8 },
  statusValue: { fontSize: 24, fontWeight: 'bold' },
});
