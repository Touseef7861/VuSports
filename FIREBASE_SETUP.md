# Firebase Setup Guide for VU Sports React Native App

## Prerequisites
- Google account
- React Native development environment set up
- VU Sports project running

## Step 1: Create Firebase Project

1. **Visit Firebase Console:**
   ```
   https://console.firebase.google.com/
   ```

2. **Create New Project:**
   - Click "Create a project"
   - Project name: `vu-sports-app` (or your choice)
   - Enable/disable Google Analytics as needed
   - Select your country/region
   - Click "Create project"

## Step 2: Enable Required Services

### 2.1 Authentication
1. In Firebase Console, go to **Authentication**
2. Click **Get started**
3. Go to **Sign-in method** tab
4. Enable **Email/Password** provider
5. Click **Save**

### 2.2 Firestore Database
1. Go to **Firestore Database**
2. Click **Create database**
3. Choose **Start in test mode** (for development)
4. Select your preferred location
5. Click **Done**

### 2.3 Storage
1. Go to **Storage**
2. Click **Get started**
3. Choose **Start in test mode**
4. Select same location as Firestore
5. Click **Done**

## Step 3: Add Android App

1. In Firebase Console, click **Add app** → **Android**
2. **Android package name:** `com.vusports` (must match your app)
3. **App nickname:** `VU Sports Android`
4. **Debug signing certificate:** Leave empty for now
5. Click **Register app**
6. **Download `google-services.json`**
7. **Place the file in:** `android/app/google-services.json`

## Step 4: Add iOS App (When Ready)

1. Click **Add app** → **iOS**
2. **iOS bundle ID:** `com.vusports` (must match)
3. **App nickname:** `VU Sports iOS`
4. Click **Register app**
5. **Download `GoogleService-Info.plist`**
6. **Place the file in:** `ios/VUSports/GoogleService-Info.plist`

## Step 5: Configure Firestore Security Rules

In Firestore → Rules tab, replace with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can read/write their own user document
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Events - read for all authenticated users, write for admins
    match /events/{eventId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role in ['admin'];
    }
    
    // Teams - read for all, write for authenticated users
    match /teams/{teamId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null;
    }
    
    // Chat rooms and messages - read/write for authenticated users
    match /chatRooms/{chatRoomId} {
      allow read, write: if request.auth != null;
      match /messages/{messageId} {
        allow read, write: if request.auth != null;
      }
    }
    
    // Registrations - users can manage their own
    match /registrations/{registrationId} {
      allow read, write: if request.auth != null;
    }
    
    // Performances - users can read their own, admins can write
    match /performances/{performanceId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
        (resource.data.userId == request.auth.uid || 
         get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role in ['admin', 'coach']);
    }
  }
}
```

## Step 6: Configure Storage Security Rules

In Storage → Rules tab, replace with:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    // Profile images - users can upload their own
    match /profile_images/{userId}/{fileName} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Event images - admins can upload
    match /event_images/{fileName} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
        firestore.get(/databases/(default)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    // Team images - team members can upload
    match /team_images/{fileName} {
      allow read: if request.auth != null;
      allow write: if request.auth != null;
    }
  }
}
```

## Step 7: Project Configuration Files

Your project needs these Firebase configuration files:

### Android: `android/app/google-services.json`
- Downloaded from Firebase Console
- Place exactly in `android/app/` directory

### iOS: `ios/VUSports/GoogleService-Info.plist`
- Downloaded from Firebase Console  
- Place in `ios/VUSports/` directory

## Step 8: Initialize Sample Data (Optional)

You can add some initial data to Firestore:

### Users Collection Example:
```json
{
  "uid": "sample-user-id",
  "name": "John Doe",
  "email": "john@vu.edu.pk",
  "role": "participant",
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z"
}
```

### Events Collection Example:
```json
{
  "title": "Football Tournament",
  "description": "Annual VU Football Championship",
  "date": "2024-03-15T00:00:00Z",
  "time": "10:00 AM",
  "location": "Sports Complex",
  "sport": "Football",
  "maxParticipants": 32,
  "currentParticipants": 0,
  "createdBy": "admin-user-id",
  "status": "upcoming",
  "participants": []
}
```

## Step 9: Test Configuration

After setup, test your Firebase connection:

1. Start your React Native app
2. Try to register a new user
3. Check Firebase Console → Authentication for new user
4. Check Firestore for user document creation

## Step 10: Environment Configuration (Optional)

For multiple environments (dev/prod), you can create:

### `src/config/firebase.config.js`
```javascript
const firebaseConfig = {
  development: {
    // Your development Firebase config
  },
  production: {
    // Your production Firebase config
  }
};

export default firebaseConfig;
```

## Troubleshooting

### Common Issues:
1. **"Default app not initialized"** - Ensure config files are in correct locations
2. **Permission denied** - Check Firestore security rules
3. **Network error** - Verify internet connection and Firebase project status

### Verification Steps:
1. Check Firebase Console for user authentication
2. Verify Firestore collections are created
3. Test file upload to Storage
4. Check app logs for Firebase connection status

## Security Best Practices

1. **Never commit config files** to public repositories
2. **Use security rules** to protect data
3. **Implement proper user roles** and permissions
4. **Regular backup** of Firestore data
5. **Monitor usage** in Firebase Console

## Next Steps

1. Download and place configuration files
2. Test user registration
3. Create your first event
4. Set up team functionality
5. Test chat system

Your VU Sports app is now ready to connect to your Firebase backend!