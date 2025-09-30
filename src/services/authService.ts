import { firebaseAuth, firebaseFirestore, COLLECTIONS } from './firebase';
import { User, UserRole, ApiResponse } from '../types';


export class AuthService {
  // Check if email already exists
  static async checkEmailExists(email: string): Promise<ApiResponse<boolean>> {
    try {
      // Use Firebase Auth's fetchSignInMethodsForEmail to check if email exists
      const signInMethods = await firebaseAuth.fetchSignInMethodsForEmail(email);
      
      return {
        success: true,
        data: signInMethods.length > 0,
        message: signInMethods.length > 0 ? 'Email already exists' : 'Email is available',
      };
    } catch (error: any) {
      // If the error is about invalid email format, handle it gracefully
      if (error.code === 'auth/invalid-email') {
        return {
          success: true,
          data: false,
          message: 'Invalid email format',
        };
      }
      
      return {
        success: false,
        error: error.message || 'Failed to check email availability',
      };
    }
  }

  // Sign up with email and password
  static async signUp(email: string, password: string, name: string, role: UserRole): Promise<ApiResponse<User>> {
    try {
      const userCredential = await firebaseAuth.createUserWithEmailAndPassword(email, password);
      const { uid } = userCredential.user;

      // Create user document in Firestore
      const userData: Omit<User, 'uid'> = {
        email,
        name,
        role,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      await firebaseFirestore.collection(COLLECTIONS.USERS).doc(uid).set(userData);

      const user: User = { uid, ...userData };

      return {
        success: true,
        data: user,
        message: 'Account created successfully',
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Failed to create account',
      };
    }
  }

  // Sign in with email and password
  static async signIn(email: string, password: string): Promise<ApiResponse<User>> {
    try {
      const userCredential = await firebaseAuth.signInWithEmailAndPassword(email, password);
      const { uid } = userCredential.user;

      // Get user data from Firestore
      const userDoc = await firebaseFirestore.collection(COLLECTIONS.USERS).doc(uid).get();
      
      if (!userDoc.exists()) {
        throw new Error('User data not found');
      }

      const userData = userDoc.data() as Omit<User, 'uid'>;
      const user: User = { uid, ...userData };

      return {
        success: true,
        data: user,
        message: 'Signed in successfully',
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Failed to sign in',
      };
    }
  }

  // Sign out
  static async signOut(): Promise<ApiResponse<null>> {
    try {
      await firebaseAuth.signOut();
      return {
        success: true,
        message: 'Signed out successfully',
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Failed to sign out',
      };
    }
  }

  // Get current user
  static async getCurrentUser(): Promise<ApiResponse<User>> {
    try {
      const firebaseUser = firebaseAuth.currentUser;
      
      if (!firebaseUser) {
        return {
          success: false,
          error: 'No user is currently signed in',
        };
      }

      const userDoc = await firebaseFirestore.collection(COLLECTIONS.USERS).doc(firebaseUser.uid).get();
      
      if (!userDoc.exists()) {
        return {
          success: false,
          error: 'User data not found',
        };
      }

      const userData = userDoc.data() as Omit<User, 'uid'>;
      const user: User = { uid: firebaseUser.uid, ...userData };

      return {
        success: true,
        data: user,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Failed to get current user',
      };
    }
  }

  // Update user profile
  static async updateProfile(uid: string, updates: Partial<Omit<User, 'uid' | 'createdAt'>>): Promise<ApiResponse<User>> {
    try {
      const updateData = {
        ...updates,
        updatedAt: new Date(),
      };

      await firebaseFirestore.collection(COLLECTIONS.USERS).doc(uid).update(updateData);

      // Get updated user data
      const userDoc = await firebaseFirestore.collection(COLLECTIONS.USERS).doc(uid).get();
      const userData = userDoc.data() as Omit<User, 'uid'>;
      const user: User = { uid, ...userData };

      return {
        success: true,
        data: user,
        message: 'Profile updated successfully',
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Failed to update profile',
      };
    }
  }

  // Reset password
  static async resetPassword(email: string): Promise<ApiResponse<null>> {
    try {
      await firebaseAuth.sendPasswordResetEmail(email);
      return {
        success: true,
        message: 'Password reset email sent',
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Failed to send password reset email',
      };
    }
  }

  // Listen to auth state changes
  static onAuthStateChanged(callback: (user: User | null) => void) {
    return firebaseAuth.onAuthStateChanged(async (firebaseUser) => {
      if (firebaseUser) {
        try {
          const userDoc = await firebaseFirestore.collection(COLLECTIONS.USERS).doc(firebaseUser.uid).get();
          if (userDoc.exists()) {
            const userData = userDoc.data() as Omit<User, 'uid'>;
            const user: User = { uid: firebaseUser.uid, ...userData };
            callback(user);
          } else {
            callback(null);
          }
        } catch (error) {
          console.error('Error fetching user data:', error);
          callback(null);
        }
      } else {
        callback(null);
      }
    });
  }
}
