import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { HomeScreen } from '../screens/HomeScreen';
import { NotificationCenterScreen } from '../screens/NotificationCenterScreen';
import { NotificationDetailsScreen } from '../screens/NotificationDetailsScreen';
import { DeveloperToolsScreen } from '../screens/DeveloperToolsScreen';
import Icon from 'react-native-vector-icons/Ionicons';
import { View, Text } from 'react-native';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const PlaceholderScreen = ({ title }: { title: string }) => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#121212' }}>
    <Text style={{ color: '#fff', fontSize: 20 }}>{title}</Text>
  </View>
);

const ProfileScreen = ({ navigation }: any) => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#121212' }}>
    <Text style={{ color: '#fff', fontSize: 20, marginBottom: 20 }}>Profile</Text>
    <Text 
      style={{ color: '#1DB954', fontSize: 16, textDecorationLine: 'underline' }} 
      onPress={() => navigation.navigate('DeveloperTools')}
    >
      Open Developer Tools
    </Text>
  </View>
);

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#121212',
          borderTopColor: '#282828',
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        tabBarActiveTintColor: '#fff',
        tabBarInactiveTintColor: '#b3b3b3',
        tabBarIcon: ({ focused, color, size }) => {
          let iconName = '';
          if (route.name === 'HomeTab') iconName = focused ? 'home' : 'home-outline';
          else if (route.name === 'Explore') iconName = focused ? 'compass' : 'compass-outline';
          else if (route.name === 'NotificationsTab') iconName = focused ? 'notifications' : 'notifications-outline';
          else if (route.name === 'ProfileTab') iconName = focused ? 'person' : 'person-outline';
          return <Icon name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="HomeTab" component={HomeScreen} options={{ tabBarLabel: 'Home' }} />
      <Tab.Screen name="Explore" component={() => <PlaceholderScreen title="Explore" />} />
      <Tab.Screen name="NotificationsTab" component={NotificationCenterScreen} options={{ tabBarLabel: 'Notifications', tabBarBadge: '' }} />
      <Tab.Screen name="ProfileTab" component={ProfileScreen} options={{ tabBarLabel: 'Profile' }} />
    </Tab.Navigator>
  );
};

export const AppNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Tabs" component={TabNavigator} />
      <Stack.Screen name="NotificationCenter" component={NotificationCenterScreen} />
      <Stack.Screen name="NotificationDetails" component={NotificationDetailsScreen} />
      <Stack.Screen name="DeveloperTools" component={DeveloperToolsScreen} />
    </Stack.Navigator>
  );
};
