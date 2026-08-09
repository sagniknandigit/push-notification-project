import React, { useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { AuthContext } from '../context/AuthContext';
import Icon from 'react-native-vector-icons/Ionicons';

export const HomeScreen = ({ navigation }: any) => {
  const { user } = useContext(AuthContext);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.avatarPlaceholder}>
              <Text style={styles.avatarText}>{user?.name?.charAt(0).toUpperCase() || 'U'}</Text>
            </View>
            <Text style={styles.greeting}>Good evening, {user?.name || 'User'}</Text>
          </View>
          <TouchableOpacity 
            style={styles.bellIcon} 
            onPress={() => navigation.navigate('NotificationCenter')}
          >
            <Icon name="notifications-outline" size={24} color="#fff" />
            <View style={styles.badge} />
          </TouchableOpacity>
        </View>

        {/* Hero Section */}
        <View style={styles.heroCard}>
          <Text style={styles.heroTitle}>Your Daily Mix</Text>
          <Text style={styles.heroSubtitle}>Discover something new today</Text>
          <TouchableOpacity style={styles.exploreButton}>
            <Text style={styles.exploreButtonText}>Explore</Text>
          </TouchableOpacity>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActionsContainer}>
          {['Continue Listening', 'Recently Played', 'For You', 'Trending'].map((action, index) => (
            <TouchableOpacity key={index} style={styles.actionCard}>
              <Text style={styles.actionText}>{action}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Content Section: Made For You */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Made For You</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
            {[1, 2, 3, 4].map((item) => (
              <View key={item} style={styles.contentCard}>
                <View style={[styles.contentImage, { backgroundColor: item % 2 === 0 ? '#4a148c' : '#004d40' }]} />
                <Text style={styles.contentTitle}>Playlist {item}</Text>
                <Text style={styles.contentSubtitle}>Curated for you</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Notification CTA */}
        <TouchableOpacity 
          style={styles.notificationCta}
          onPress={() => navigation.navigate('NotificationCenter')}
        >
          <View style={styles.ctaContent}>
            <Text style={styles.ctaTitle}>Stay Updated</Text>
            <Text style={styles.ctaSubtitle}>Important updates and activity will appear here.</Text>
          </View>
          <View style={styles.ctaButton}>
            <Text style={styles.ctaButtonText}>View</Text>
          </View>
        </TouchableOpacity>
        
        <View style={{height: 100}} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#121212' },
  container: { flex: 1, padding: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, marginTop: 8 },
  headerLeft: { flexDirection: 'row', alignItems: 'center' },
  avatarPlaceholder: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#1DB954', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  avatarText: { color: '#000', fontWeight: 'bold', fontSize: 16 },
  greeting: { fontSize: 20, fontWeight: 'bold', color: '#fff' },
  bellIcon: { padding: 4, position: 'relative' },
  badge: { position: 'absolute', top: 4, right: 6, width: 8, height: 8, borderRadius: 4, backgroundColor: '#1DB954' },
  
  heroCard: { backgroundColor: '#282828', borderRadius: 16, padding: 24, marginBottom: 24, overflow: 'hidden' },
  heroTitle: { fontSize: 28, fontWeight: '900', color: '#fff', marginBottom: 8 },
  heroSubtitle: { fontSize: 16, color: '#b3b3b3', marginBottom: 20 },
  exploreButton: { backgroundColor: '#1DB954', alignSelf: 'flex-start', paddingHorizontal: 24, paddingVertical: 10, borderRadius: 20 },
  exploreButtonText: { color: '#000', fontWeight: 'bold', fontSize: 14 },
  
  quickActionsContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 24 },
  actionCard: { width: '48%', backgroundColor: '#2a2a2a', borderRadius: 8, padding: 16, marginBottom: 12, alignItems: 'center' },
  actionText: { color: '#fff', fontWeight: '600', fontSize: 14 },
  
  section: { marginBottom: 24 },
  sectionTitle: { fontSize: 22, fontWeight: 'bold', color: '#fff', marginBottom: 16 },
  horizontalScroll: { marginHorizontal: -16, paddingHorizontal: 16 },
  contentCard: { width: 140, marginRight: 16 },
  contentImage: { width: 140, height: 140, borderRadius: 8, marginBottom: 8 },
  contentTitle: { color: '#fff', fontWeight: 'bold', fontSize: 14, marginBottom: 4 },
  contentSubtitle: { color: '#b3b3b3', fontSize: 12 },
  
  notificationCta: { backgroundColor: '#1E1E1E', borderRadius: 12, padding: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderWidth: 1, borderColor: '#333' },
  ctaContent: { flex: 1, marginRight: 16 },
  ctaTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold', marginBottom: 6 },
  ctaSubtitle: { color: '#b3b3b3', fontSize: 14, lineHeight: 20 },
  ctaButton: { backgroundColor: '#fff', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20 },
  ctaButtonText: { color: '#000', fontWeight: 'bold', fontSize: 12 },
});
