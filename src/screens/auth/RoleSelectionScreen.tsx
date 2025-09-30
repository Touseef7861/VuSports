import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { useAuth } from '../../context/AuthContext';
import { AuthStackParamList, UserRole } from '../../types';
import { useToast } from 'react-native-toast-notifications';

type RoleSelectionScreenNavigationProp = NativeStackNavigationProp<AuthStackParamList, 'RoleSelection'>;
type RoleSelectionScreenRouteProp = RouteProp<AuthStackParamList, 'RoleSelection'>;

interface Props {
  navigation: RoleSelectionScreenNavigationProp;
  route: RoleSelectionScreenRouteProp;
}

export const RoleSelectionScreen: React.FC<Props> = ({ navigation, route }) => {
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [loading, setLoading] = useState(false);
  const { signUp } = useAuth();
  const toast = useToast();
  
  // Get user data from navigation params
  const { name, email, password } = route.params as any;

  const roles = [
    {
      id: 'participant' as UserRole,
      title: 'Participant',
      description: 'Join events, form teams, and participate in sports activities',
      icon: '🏃‍♂️',
    },
    {
      id: 'coach' as UserRole,
      title: 'Coach',
      description: 'Create and manage teams, train participants, and organize activities',
      icon: '👨‍🏫',
    },
    {
      id: 'admin' as UserRole,
      title: 'Admin',
      description: 'Manage the entire sports society, events, and user permissions',
      icon: '👑',
    },
  ];

  const handleCreateAccount = async () => {
    if (!selectedRole) {
      toast.show('Please select a role', {
        type: 'warning',
        duration: 3000,
      });
      return;
    }

    setLoading(true);
    const success = await signUp(email, password, name, selectedRole);
    setLoading(false);

    if (success) {
      toast.show('Account created successfully! Welcome to VU Sports!', {
        type: 'success',
        duration: 4000,
      });
    } else {
      toast.show('Registration failed. Please try again later.', {
        type: 'danger',
        duration: 3000,
      });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Select Your Role</Text>
          <Text style={styles.subtitle}>Choose how you want to participate in VU Sports</Text>
        </View>

        <View style={styles.rolesContainer}>
          {roles.map((role) => (
            <TouchableOpacity
              key={role.id}
              style={[
                styles.roleCard,
                selectedRole === role.id && styles.selectedRoleCard,
              ]}
              onPress={() => setSelectedRole(role.id)}
            >
              <Text style={styles.roleIcon}>{role.icon}</Text>
              <View style={styles.roleContent}>
                <Text style={[
                  styles.roleTitle,
                  selectedRole === role.id && styles.selectedRoleTitle,
                ]}>
                  {role.title}
                </Text>
                <Text style={[
                  styles.roleDescription,
                  selectedRole === role.id && styles.selectedRoleDescription,
                ]}>
                  {role.description}
                </Text>
              </View>
              <View style={[
                styles.radioButton,
                selectedRole === role.id && styles.selectedRadioButton,
              ]}>
                {selectedRole === role.id && <View style={styles.radioButtonInner} />}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.footer}>
          <TouchableOpacity
            style={[styles.createButton, loading && styles.disabledButton]}
            onPress={handleCreateAccount}
            disabled={loading || !selectedRole}
          >
            <Text style={styles.createButtonText}>
              {loading ? 'Creating Account...' : 'Create Account'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backButtonText}>Back</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
    marginTop: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
  },
  rolesContainer: {
    flex: 1,
  },
  roleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    marginBottom: 16,
    backgroundColor: '#F9F9F9',
  },
  selectedRoleCard: {
    borderColor: '#007AFF',
    backgroundColor: '#F0F8FF',
  },
  roleIcon: {
    fontSize: 32,
    marginRight: 16,
  },
  roleContent: {
    flex: 1,
  },
  roleTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 4,
  },
  selectedRoleTitle: {
    color: '#007AFF',
  },
  roleDescription: {
    fontSize: 14,
    color: '#666666',
  },
  selectedRoleDescription: {
    color: '#0056CC',
  },
  radioButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedRadioButton: {
    borderColor: '#007AFF',
  },
  radioButtonInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#007AFF',
  },
  footer: {
    paddingTop: 20,
  },
  createButton: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginBottom: 12,
  },
  disabledButton: {
    backgroundColor: '#CCCCCC',
  },
  createButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  backButton: {
    padding: 16,
    alignItems: 'center',
  },
  backButtonText: {
    color: '#007AFF',
    fontSize: 16,
    fontWeight: '500',
  },
});
