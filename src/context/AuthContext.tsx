import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { AuthState, User, UserRole } from '../types';
import { AuthService } from '../services/authService';

interface AuthContextType extends AuthState {
  signIn: (email: string, password: string) => Promise<boolean>;
  signUp: (email: string, password: string, name: string, role: UserRole) => Promise<boolean>;
  signOut: () => Promise<void>;
  updateProfile: (updates: Partial<Omit<User, 'uid' | 'createdAt'>>) => Promise<boolean>;
  resetPassword: (email: string) => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    loading: true,
    isAuthenticated: false,
  });

  useEffect(() => {
    const unsubscribe = AuthService.onAuthStateChanged((user) => {
      setAuthState({
        user,
        loading: false,
        isAuthenticated: !!user,
      });
    });

    return unsubscribe;
  }, []);

  const signIn = async (email: string, password: string): Promise<boolean> => {
    setAuthState(prev => ({ ...prev, loading: true }));
    
    const response = await AuthService.signIn(email, password);
    
    if (response.success && response.data) {
      setAuthState({
        user: response.data,
        loading: false,
        isAuthenticated: true,
      });
      return true;
    } else {
      setAuthState(prev => ({ ...prev, loading: false }));
      return false;
    }
  };

  const signUp = async (email: string, password: string, name: string, role: UserRole): Promise<boolean> => {
    setAuthState(prev => ({ ...prev, loading: true }));
    
    const response = await AuthService.signUp(email, password, name, role);
    
    if (response.success && response.data) {
      setAuthState({
        user: response.data,
        loading: false,
        isAuthenticated: true,
      });
      return true;
    } else {
      setAuthState(prev => ({ ...prev, loading: false }));
      return false;
    }
  };

  const signOut = async (): Promise<void> => {
    await AuthService.signOut();
    setAuthState({
      user: null,
      loading: false,
      isAuthenticated: false,
    });
  };

  const updateProfile = async (updates: Partial<Omit<User, 'uid' | 'createdAt'>>): Promise<boolean> => {
    if (!authState.user) return false;

    const response = await AuthService.updateProfile(authState.user.uid, updates);
    
    if (response.success && response.data) {
      setAuthState(prev => ({
        ...prev,
        user: response.data || null,
      }));
      return true;
    }
    
    return false;
  };

  const resetPassword = async (email: string): Promise<boolean> => {
    const response = await AuthService.resetPassword(email);
    return response.success;
  };

  const value: AuthContextType = {
    ...authState,
    signIn,
    signUp,
    signOut,
    updateProfile,
    resetPassword,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
