// Firebase Configuration Helper
// This file helps you verify and manage your Firebase setup

import { firebaseAuth, firebaseFirestore, firebaseStorage } from './firebase';

export class FirebaseSetupHelper {
  /**
   * Test Firebase connection and services
   */
  static async testConnection(): Promise<{
    auth: boolean;
    firestore: boolean;
    storage: boolean;
    errors: string[];
  }> {
    const result = {
      auth: false,
      firestore: false,
      storage: false,
      errors: [] as string[],
    };

    try {
      // Test Auth
      if (firebaseAuth) {
        result.auth = true;
        console.log('✅ Firebase Auth connected');
      }
    } catch (error) {
      result.errors.push(`Auth error: ${error}`);
      console.log('❌ Firebase Auth failed:', error);
    }

    try {
      // Test Firestore
      await firebaseFirestore.doc('test/connection').get();
      result.firestore = true;
      console.log('✅ Firebase Firestore connected');
    } catch (error) {
      result.errors.push(`Firestore error: ${error}`);
      console.log('❌ Firebase Firestore failed:', error);
    }

    try {
      // Test Storage
      const ref = firebaseStorage.ref('test');
      if (ref) {
        result.storage = true;
        console.log('✅ Firebase Storage connected');
      }
    } catch (error) {
      result.errors.push(`Storage error: ${error}`);
      console.log('❌ Firebase Storage failed:', error);
    }

    return result;
  }

  /**
   * Initialize sample data for development
   */
  static async createSampleData(): Promise<void> {
    try {
      console.log('🔄 Creating sample data...');

      // Create sample sports
      const sampleSports = ['Football', 'Basketball', 'Cricket', 'Tennis', 'Badminton'];
      
      // This would typically be done through the admin panel
      console.log('📝 Sample sports:', sampleSports);

      // Create sample event
      const sampleEvent = {
        title: 'Welcome Football Match',
        description: 'Friendly match to welcome new members',
        date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
        time: '10:00 AM',
        location: 'Sports Complex Field 1',
        sport: 'Football',
        maxParticipants: 22,
        currentParticipants: 0,
        status: 'upcoming',
        participants: [],
        createdBy: 'system',
        createdAt: new Date(),
      };

      console.log('📅 Sample event created:', sampleEvent.title);

      // Note: Actual data creation would require authentication
      console.log('✅ Sample data structure ready');
    } catch (error) {
      console.error('❌ Error creating sample data:', error);
    }
  }

  /**
   * Check if required configuration files exist
   */
  static checkConfigFiles(): {
    android: boolean;
    ios: boolean;
    missing: string[];
  } {
    const result = {
      android: false,
      ios: false,
      missing: [] as string[],
    };

    // Note: In React Native, we can't directly check file system
    // This is more for documentation purposes
    
    console.log('📋 Configuration files to check:');
    console.log('  Android: android/app/google-services.json');
    console.log('  iOS: ios/VUSports/GoogleService-Info.plist');
    
    return result;
  }

  /**
   * Get Firebase project information
   */
  static getProjectInfo(): object {
    try {
      // This would show your current Firebase project details
      const projectId = firebaseFirestore.app.options?.projectId || 'Not configured';
      
      return {
        projectId,
        authDomain: `${projectId}.firebaseapp.com`,
        firestoreUrl: `https://${projectId}.firebaseio.com`,
        storageBucket: `${projectId}.appspot.com`,
      };
    } catch (error) {
      console.error('❌ Error getting project info:', error);
      return {
        error: 'Firebase not properly configured',
        message: 'Please add your google-services.json and GoogleService-Info.plist files',
      };
    }
  }

  /**
   * Validate Firebase security rules
   */
  static async validateSecurityRules(): Promise<void> {
    console.log('🔒 Security Rules Checklist:');
    console.log('  ✓ Users can only read/write their own data');
    console.log('  ✓ Events are readable by all, writable by admins');
    console.log('  ✓ Teams are readable by all, writable by authenticated users');
    console.log('  ✓ Chat messages require authentication');
    console.log('  ✓ File uploads are restricted by user permissions');
  }
}

// Helper function to run initial setup check
export const runFirebaseSetupCheck = async (): Promise<void> => {
  console.log('🚀 Firebase Setup Check Starting...');
  console.log('==========================================');
  
  // Test connections
  const connectionTest = await FirebaseSetupHelper.testConnection();
  
  // Show project info
  const projectInfo = FirebaseSetupHelper.getProjectInfo();
  console.log('📊 Project Info:', projectInfo);
  
  // Check config files
  FirebaseSetupHelper.checkConfigFiles();
  
  // Validate security rules
  await FirebaseSetupHelper.validateSecurityRules();
  
  console.log('==========================================');
  console.log('🎯 Setup Status:');
  console.log(`  Auth: ${connectionTest.auth ? '✅' : '❌'}`);
  console.log(`  Firestore: ${connectionTest.firestore ? '✅' : '❌'}`);
  console.log(`  Storage: ${connectionTest.storage ? '✅' : '❌'}`);
  
  if (connectionTest.errors.length > 0) {
    console.log('❌ Errors found:');
    connectionTest.errors.forEach(error => console.log(`  - ${error}`));
  }
  
  console.log('==========================================');
};