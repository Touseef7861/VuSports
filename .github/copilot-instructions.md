# VU Sports React Native App - Copilot Instructions

<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

## Project Overview
This is a React Native application for VU Sports Society Management with the following features:
- Multi-role authentication (Admin, Coach, Participant)
- Event management and registration
- Team formation and management
- Chat system between participants
- Performance tracking and leaderboards
- User profile management

## Technology Stack
- **Framework**: React Native (CLI)
- **Navigation**: React Navigation 6
- **Backend**: Firebase (Auth, Firestore, Storage)
- **State Management**: React Context API with hooks
- **UI Components**: React Native built-in components with custom styling
- **Icons**: React Native Vector Icons

## Code Style Guidelines
1. Use functional components with hooks
2. Use TypeScript interfaces for type safety
3. Follow camelCase for variables and functions
4. Use PascalCase for component names
5. Use meaningful variable and function names
6. Keep components small and focused
7. Use custom hooks for complex logic
8. Implement proper error handling

## Firebase Configuration
- Authentication: Email/password and role-based access
- Firestore: Real-time database for events, teams, and user data
- Storage: Image uploads for profiles and event images

## Navigation Structure
- AuthStack: Login, Register, Role Selection
- MainTabs: Dashboard, Events, Teams, Chat, Profile
- Role-specific screens for Admin, Coach, and Participant

## Key Features to Implement
1. Authentication with role management
2. Event creation and management
3. Team formation and member management
4. Real-time chat functionality
5. Performance tracking and analytics
6. Push notifications for events
7. Image upload capabilities
8. Responsive design for different screen sizes

When generating code, ensure it follows React Native best practices and integrates properly with Firebase services.
