import React, { useEffect } from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { ToastProvider } from 'react-native-toast-notifications';
import { AuthProvider } from './src/context/AuthContext';
import { AppNavigator } from './src/navigation/AppNavigator';
import { runFirebaseSetupCheck } from './src/services/firebaseSetupHelper';

const App: React.FC = () => {
  useEffect(() => {
  
    if (__DEV__) {
      runFirebaseSetupCheck().catch(console.error);
    }
  }, []);

  return (
    <ToastProvider>
      <AuthProvider>
        <NavigationContainer>
          <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
          <AppNavigator />
        </NavigationContainer>
      </AuthProvider>
    </ToastProvider>
  );
};

export default App;
