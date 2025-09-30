import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import storage from '@react-native-firebase/storage';

// Note: Firebase configuration is handled automatically by react-native-firebase
// You need to configure your google-services.json (Android) and GoogleService-Info.plist (iOS)

// Export Firebase services
export const firebaseAuth = auth();
export const firebaseFirestore = firestore();
export const firebaseStorage = storage();

// Collections
export const COLLECTIONS = {
  USERS: 'users',
  EVENTS: 'events',
  TEAMS: 'teams',
  CHAT_ROOMS: 'chatRooms',
  MESSAGES: 'messages',
  REGISTRATIONS: 'registrations',
  PERFORMANCES: 'performances',
} as const;
