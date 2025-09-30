# VU Sports - React Native App

A comprehensive sports society management application built with React Native, designed for VU Sports community to manage events, teams, and facilitate communication between participants.

## Features

### 🔐 Authentication & User Management
- **Multi-role authentication** (Admin, Coach, Participant)
- Email/password sign-up and sign-in
- Role-based access control
- Profile management

### 📅 Event Management
- Create and manage sports events
- Event registration system
- View upcoming events
- Event details with location, time, and participant limits

### 👥 Team Management
- Create and join teams
- Team member management
- Captain and member roles
- Sport-specific team organization

### 💬 Communication
- Real-time chat system
- Team-specific chat rooms
- Event-based discussions
- General community chat

### 📊 Dashboard & Analytics
- Personalized dashboard
- Activity tracking
- Performance statistics
- Achievement system

## Technology Stack

- **Framework**: React Native (CLI)
- **Navigation**: React Navigation 6
- **Backend**: Firebase
  - Authentication
  - Firestore Database
  - Cloud Storage
- **State Management**: React Context API
- **Type Safety**: TypeScript
- **UI**: React Native built-in components with custom styling

## Project Structure

```
src/
├── components/          # Reusable UI components
├── context/            # React Context providers
│   └── AuthContext.tsx # Authentication state management
├── navigation/         # Navigation configuration
│   ├── AppNavigator.tsx
│   ├── AuthNavigator.tsx
│   └── MainNavigator.tsx
├── screens/           # Screen components
│   ├── auth/         # Authentication screens
│   │   ├── LoginScreen.tsx
│   │   ├── RegisterScreen.tsx
│   │   └── RoleSelectionScreen.tsx
│   ├── main/         # Main app screens
│   │   ├── DashboardScreen.tsx
│   │   ├── EventsScreen.tsx
│   │   ├── TeamsScreen.tsx
│   │   ├── ChatScreen.tsx
│   │   └── ProfileScreen.tsx
│   └── LoadingScreen.tsx
├── services/         # API and service layer
│   ├── firebase.ts   # Firebase configuration
│   └── authService.ts # Authentication services
├── types/           # TypeScript type definitions
│   └── index.ts
└── utils/          # Utility functions
```

## Getting Started

### Prerequisites

- Node.js (>= 20.19.4)
- React Native CLI
- Android Studio (for Android development)
- Xcode (for iOS development, macOS only)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd VuSports
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **iOS Setup** (macOS only)
   ```bash
   cd ios && pod install && cd ..
   ```

4. **Firebase Configuration**
   - Create a Firebase project
   - Add your `google-services.json` (Android) to `android/app/`
   - Add your `GoogleService-Info.plist` (iOS) to `ios/VUSports/`
   - Enable Authentication, Firestore, and Storage in Firebase Console

### Running the App

**For Android:**
```bash
npx react-native run-android
```

**For iOS:**
```bash
npx react-native run-ios
```

**Start Metro Bundler:**
```bash
npx react-native start
```

## User Roles

### 👤 Participant
- Join events and teams
- Participate in chat discussions
- View performance statistics
- Manage personal profile

### 👨‍🏫 Coach
- All participant features
- Create and manage teams
- Organize training sessions
- Monitor team performance

### 👑 Admin
- All previous features
- Create and manage events
- User management
- System administration
- Analytics and reporting

## Key Features Implementation

### Authentication Flow
1. **Login/Register** - Email and password authentication
2. **Role Selection** - Choose between Admin, Coach, or Participant
3. **Profile Setup** - Complete user profile information

### Event Management
- Browse upcoming events
- Register for events with participant limits
- View event details and location
- Event-specific chat rooms

### Team System
- Create teams for different sports
- Join existing teams
- Team captain management
- Member communication

### Real-time Chat
- Firebase Firestore real-time listeners
- Team-based chat rooms
- Event discussions
- General community chat

## Development Guidelines

### Code Style
- Use TypeScript for type safety
- Follow React Native best practices
- Use functional components with hooks
- Implement proper error handling
- Write descriptive variable and function names

### State Management
- Use React Context for global state
- Local state for component-specific data
- Custom hooks for complex logic

### Firebase Integration
- Firestore for real-time data
- Firebase Auth for user management
- Cloud Storage for media files
- Proper security rules implementation

## Contributing

1. Fork the repository
2. Create a feature branch
3. Implement your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions, please contact the development team or create an issue in the repository.
