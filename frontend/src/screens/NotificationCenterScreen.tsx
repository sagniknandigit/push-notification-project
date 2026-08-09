import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, SafeAreaView, ActivityIndicator } from 'react-native';
import { getNotificationHistory } from '../api/notification.api';
import { AppNotification } from '../types/notification.types';
import Icon from 'react-native-vector-icons/Ionicons';
import { useFocusEffect } from '@react-navigation/native';

export const NotificationCenterScreen = ({ navigation }: any) => {
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'All' | 'Unread'>('All');

  const fetchNotifications = async () => {
    try {
      const data = await getNotificationHistory();
      const parsedData = Array.isArray(data) ? data : ((data as any)?.notifications || []);
      setNotifications(parsedData);
    } catch (e) {
      console.error('Failed to fetch notifications', e);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchNotifications();
    }, [])
  );

  const filteredNotifications = notifications.filter(n => 
    filter === 'All' ? true : n.status !== 'sent' 
  );

  const renderItem = ({ item }: { item: AppNotification }) => {
    const isUnread = item.status !== 'sent';
    return (
      <TouchableOpacity 
        style={[styles.card, isUnread && styles.unreadCard]}
        onPress={() => navigation.navigate('NotificationDetails', { notificationId: item._id })}
      >
        <View style={styles.cardHeader}>
          <View style={styles.cardTitleContainer}>
            <Icon name="notifications" size={20} color={isUnread ? "#1DB954" : "#888"} style={styles.cardIcon} />
            <Text style={[styles.cardTitle, isUnread && styles.unreadText]}>{item.title}</Text>
          </View>
          {isUnread && <View style={styles.unreadDot} />}
        </View>
        <Text style={styles.cardBody} numberOfLines={2}>{item.body}</Text>
        <Text style={styles.cardTime}>{new Date(item.createdAt).toLocaleString()}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Icon name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <View>
            <Text style={styles.title}>Notifications</Text>
            <Text style={styles.subtitle}>Stay updated with what's happening</Text>
          </View>
        </View>

        <View style={styles.filterContainer}>
          <TouchableOpacity 
            style={[styles.filterButton, filter === 'All' && styles.activeFilter]}
            onPress={() => setFilter('All')}
          >
            <Text style={[styles.filterText, filter === 'All' && styles.activeFilterText]}>All</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.filterButton, filter === 'Unread' && styles.activeFilter]}
            onPress={() => setFilter('Unread')}
          >
            <Text style={[styles.filterText, filter === 'Unread' && styles.activeFilterText]}>Unread</Text>
          </TouchableOpacity>
        </View>

        {loading ? (
          <ActivityIndicator size="large" color="#1DB954" style={styles.loader} />
        ) : filteredNotifications.length === 0 ? (
          <View style={styles.emptyState}>
            <Icon name="checkmark-done-circle-outline" size={64} color="#444" />
            <Text style={styles.emptyTitle}>No new notifications</Text>
            <Text style={styles.emptySubtitle}>You're all caught up.</Text>
          </View>
        ) : (
          <FlatList
            data={filteredNotifications}
            keyExtractor={(item) => item._id}
            renderItem={renderItem}
            contentContainerStyle={styles.listContainer}
            showsVerticalScrollIndicator={false}
          />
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
  title: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  subtitle: { fontSize: 14, color: '#b3b3b3', marginTop: 4 },
  
  filterContainer: { flexDirection: 'row', padding: 16, borderBottomWidth: 1, borderBottomColor: '#282828' },
  filterButton: { paddingVertical: 6, paddingHorizontal: 16, borderRadius: 16, marginRight: 12, backgroundColor: '#282828' },
  activeFilter: { backgroundColor: '#1DB954' },
  filterText: { color: '#b3b3b3', fontWeight: '600' },
  activeFilterText: { color: '#000' },
  
  loader: { marginTop: 40 },
  listContainer: { padding: 16 },
  
  card: { backgroundColor: '#181818', borderRadius: 12, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: '#282828' },
  unreadCard: { backgroundColor: '#202020', borderColor: '#333' },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  cardTitleContainer: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  cardIcon: { marginRight: 8 },
  cardTitle: { fontSize: 16, fontWeight: '500', color: '#b3b3b3', flex: 1 },
  unreadText: { color: '#fff', fontWeight: 'bold' },
  unreadDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#1DB954' },
  cardBody: { fontSize: 14, color: '#888', marginBottom: 12, lineHeight: 20 },
  cardTime: { fontSize: 12, color: '#555' },
  
  emptyState: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 40 },
  emptyTitle: { fontSize: 20, fontWeight: 'bold', color: '#fff', marginTop: 16, marginBottom: 8 },
  emptySubtitle: { fontSize: 16, color: '#b3b3b3', textAlign: 'center' },
});
