// User and Authentication Types
export interface User {
  uid: string;
  email: string;
  name: string;
  role: UserRole;
  profileImageUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

export type UserRole = 'admin' | 'coach' | 'participant';

export interface AuthState {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
}

// Event Types
export interface Event {
  id: string;
  title: string;
  description: string;
  date: Date;
  time: string;
  location: string;
  sport: string;
  maxParticipants: number;
  currentParticipants: number;
  imageUrl?: string;
  createdBy: string;
  createdAt: Date;
  status: EventStatus;
  participants: string[];
}

export type EventStatus = 'upcoming' | 'ongoing' | 'completed' | 'cancelled';

export interface EventRegistration {
  id: string;
  eventId: string;
  userId: string;
  registeredAt: Date;
  status: RegistrationStatus;
}

export type RegistrationStatus = 'registered' | 'waitlisted' | 'cancelled';

// Team Types
export interface Team {
  id: string;
  name: string;
  sport: string;
  description: string;
  captainId: string;
  members: TeamMember[];
  maxMembers: number;
  imageUrl?: string;
  createdAt: Date;
  isActive: boolean;
}

export interface TeamMember {
  userId: string;
  name: string;
  role: TeamMemberRole;
  joinedAt: Date;
}

export type TeamMemberRole = 'captain' | 'member';

// Chat Types
export interface ChatRoom {
  id: string;
  name: string;
  participants: string[];
  lastMessage?: Message;
  createdAt: Date;
  type: ChatType;
}

export type ChatType = 'team' | 'event' | 'general';

export interface Message {
  id: string;
  chatRoomId: string;
  senderId: string;
  senderName: string;
  content: string;
  timestamp: Date;
  type: MessageType;
}

export type MessageType = 'text' | 'image';

// Performance Types
export interface Performance {
  id: string;
  userId: string;
  eventId: string;
  sport: string;
  score: number;
  rank: number;
  achievements: string[];
  recordedAt: Date;
}

export interface Leaderboard {
  sport: string;
  period: LeaderboardPeriod;
  rankings: LeaderboardEntry[];
  lastUpdated: Date;
}

export type LeaderboardPeriod = 'weekly' | 'monthly' | 'yearly' | 'all-time';

export interface LeaderboardEntry {
  userId: string;
  userName: string;
  score: number;
  rank: number;
  eventsParticipated: number;
}

// Navigation Types
export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
};

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
  RoleSelection: {
    name: string;
    email: string;
    password: string;
  };
};

export type MainTabParamList = {
  Dashboard: undefined;
  Events: undefined;
  Teams: undefined;
  Chat: undefined;
  Profile: undefined;
};

export type EventStackParamList = {
  EventList: undefined;
  EventDetails: { eventId: string };
  CreateEvent: undefined;
  EditEvent: { eventId: string };
};

export type TeamStackParamList = {
  TeamList: undefined;
  TeamDetails: { teamId: string };
  CreateTeam: undefined;
  JoinTeam: undefined;
};

export type ChatStackParamList = {
  ChatRoomList: undefined;
  ChatRoom: { chatRoomId: string; chatRoomName: string };
};

// Common Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface LoadingState {
  isLoading: boolean;
  error?: string;
}

export interface FormValidation {
  isValid: boolean;
  errors: Record<string, string>;
}
