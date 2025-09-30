import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { useToast } from 'react-native-toast-notifications';

export const ProfileScreen: React.FC = () => {
  const { user, signOut } = useAuth();
  const toast = useToast();

  const handleSignOut = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Sign Out', 
          style: 'destructive', 
          onPress: async () => {
            try {
              await signOut();
              toast.show('Signed out successfully. See you next time!', { type: 'success' });
            } catch (error) {
              toast.show('Sign out failed. Please try again.', { type: 'error' });
            }
          }
        },
      ]
    );
  };

  const profileStats = [
    { label: 'Events Joined', value: '12' },
    { label: 'Teams', value: '3' },
    { label: 'Achievements', value: '8' },
    { label: 'Points', value: '245' },
  ];

  const menuItems = [
    { icon: '✏️', title: 'Edit Profile', action: () => {} },
    { icon: '🏆', title: 'My Achievements', action: () => {} },
    { icon: '📊', title: 'Performance Stats', action: () => {} },
    { icon: '⚙️', title: 'Settings', action: () => {} },
    { icon: '❓', title: 'Help & Support', action: () => {} },
    { icon: '🚪', title: 'Sign Out', action: handleSignOut },
  ];

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin':
        return '#FF6B6B';
      case 'coach':
        return '#4ECDC4';
      case 'participant':
        return '#45B7D1';
      default:
        return '#666666';
    }
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'admin':
        return '👑';
      case 'coach':
        return '👨‍🏫';
      case 'participant':
        return '🏃‍♂️';
      default:
        return '👤';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <View style={styles.profileImage}>
            <Text style={styles.profileInitial}>
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </Text>
          </View>
          <Text style={styles.userName}>{user?.name || 'User Name'}</Text>
          <Text style={styles.userEmail}>{user?.email || 'user@email.com'}</Text>
          
          <View style={styles.roleBadge}>
            <Text style={styles.roleIcon}>{getRoleIcon(user?.role || 'participant')}</Text>
            <Text style={[styles.roleText, { color: getRoleColor(user?.role || 'participant') }]}>
              {user?.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : 'Participant'}
            </Text>
          </View>
        </View>

        <View style={styles.statsContainer}>
          {profileStats.map((stat, index) => (
            <View key={index} style={styles.statItem}>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        <View style={styles.menuContainer}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.menuItem,
                item.title === 'Sign Out' && styles.signOutItem,
              ]}
              onPress={item.action}
            >
              <Text style={styles.menuIcon}>{item.icon}</Text>
              <Text style={[
                styles.menuTitle,
                item.title === 'Sign Out' && styles.signOutText,
              ]}>
                {item.title}
              </Text>
              <Text style={styles.menuArrow}>›</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  scrollContent: {
    paddingBottom: 20,
  },
  header: {
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    padding: 30,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  profileInitial: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 5,
  },
  userEmail: {
    fontSize: 16,
    color: '#666666',
    marginBottom: 15,
  },
  roleBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F0F0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  roleIcon: {
    fontSize: 16,
    marginRight: 5,
  },
  roleText: {
    fontSize: 14,
    fontWeight: '600',
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    marginTop: 20,
    marginHorizontal: 20,
    borderRadius: 12,
    padding: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#666666',
    textAlign: 'center',
  },
  menuContainer: {
    marginTop: 20,
    marginHorizontal: 20,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 15,
    marginBottom: 2,
    borderRadius: 12,
  },
  signOutItem: {
    marginTop: 10,
  },
  menuIcon: {
    fontSize: 20,
    marginRight: 15,
    width: 25,
  },
  menuTitle: {
    fontSize: 16,
    color: '#333333',
    flex: 1,
  },
  signOutText: {
    color: '#FF3B30',
  },
  menuArrow: {
    fontSize: 18,
    color: '#C7C7CC',
  },
});
