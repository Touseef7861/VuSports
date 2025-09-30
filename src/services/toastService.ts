// Helper functions for common app scenarios - use these with useToast hook
export const ToastHelpers = {
  signInSuccess: (userName?: string) => ({
    message: userName ? `Welcome back, ${userName}!` : 'Successfully signed in',
    type: 'success' as const,
  }),

  signUpSuccess: () => ({
    message: 'Account created! Welcome to VU Sports',
    type: 'success' as const,
  }),

  signOutSuccess: () => ({
    message: 'Signed out successfully. See you next time!',
    type: 'info' as const,
  }),

  validationError: (message: string) => ({
    message: `Validation Error: ${message}`,
    type: 'error' as const,
  }),

  networkError: () => ({
    message: 'Network error. Please check your connection',
    type: 'error' as const,
  }),

  comingSoon: (feature?: string) => ({
    message: feature ? `${feature} will be available soon` : 'This feature is under development',
    type: 'info' as const,
  }),
};

// Legacy interface for backward compatibility
interface ToastOptions {
  text1: string;
  text2?: string;
}

// Legacy ToastService for backwards compatibility
class ToastService {
  private static toast: any = null;

  static setToast(toastInstance: any) {
    this.toast = toastInstance;
  }

  static success(options: ToastOptions) {
    if (this.toast) {
      this.toast.show(options.text2 ? `${options.text1}: ${options.text2}` : options.text1, {
        type: 'success',
      });
    }
  }

  static error(options: ToastOptions) {
    if (this.toast) {
      this.toast.show(options.text2 ? `${options.text1}: ${options.text2}` : options.text1, {
        type: 'error',
      });
    }
  }

  static info(options: ToastOptions) {
    if (this.toast) {
      this.toast.show(options.text2 ? `${options.text1}: ${options.text2}` : options.text1, {
        type: 'info',
      });
    }
  }

  static warning(options: ToastOptions) {
    if (this.toast) {
      this.toast.show(options.text2 ? `${options.text1}: ${options.text2}` : options.text1, {
        type: 'warning',
      });
    }
  }

  static signInSuccess(userName?: string) {
    this.success({
      text1: 'Welcome Back!',
      text2: userName ? `Hello ${userName}` : 'Successfully signed in',
    });
  }

  static signUpSuccess() {
    this.success({
      text1: 'Account Created!',
      text2: 'Welcome to VU Sports',
    });
  }

  static signOutSuccess() {
    this.info({
      text1: 'Signed Out',
      text2: 'See you next time!',
    });
  }

  static validationError(message: string) {
    this.error({
      text1: 'Validation Error',
      text2: message,
    });
  }

  static networkError() {
    this.error({
      text1: 'Network Error',
      text2: 'Please check your connection',
    });
  }

  static comingSoon(feature?: string) {
    this.info({
      text1: 'Coming Soon!',
      text2: feature ? `${feature} will be available soon` : 'This feature is under development',
    });
  }
}

export default ToastService;