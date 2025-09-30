/**
 * Validation utilities for form inputs
 * Provides comprehensive validation functions with user-friendly error messages
 */

export interface ValidationResult {
  isValid: boolean;
  message: string;
}

/**
 * Validates email format and provides specific error messages
 */
export const validateEmail = (email: string): ValidationResult => {
  if (!email.trim()) {
    return {
      isValid: false,
      message: 'Email address is required'
    };
  }

  // Remove whitespace
  const trimmedEmail = email.trim();

  // Basic email format validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  if (!emailRegex.test(trimmedEmail)) {
    return {
      isValid: false,
      message: 'Please enter a valid email address'
    };
  }

  // Check for common email format issues
  if (trimmedEmail.length > 254) {
    return {
      isValid: false,
      message: 'Email address is too long'
    };
  }

  if (trimmedEmail.includes('..') || trimmedEmail.startsWith('.') || trimmedEmail.endsWith('.')) {
    return {
      isValid: false,
      message: 'Email address format is invalid'
    };
  }

  return {
    isValid: true,
    message: 'Valid email address'
  };
};

/**
 * Validates password strength and format
 */
export const validatePassword = (password: string): ValidationResult => {
  if (!password) {
    return {
      isValid: false,
      message: 'Password is required'
    };
  }

  if (password.length < 6) {
    return {
      isValid: false,
      message: 'Password must be at least 6 characters long'
    };
  }

  if (password.length > 128) {
    return {
      isValid: false,
      message: 'Password is too long (maximum 128 characters)'
    };
  }

  // Check for common weak passwords
  const commonWeakPasswords = ['123456', 'password', 'qwerty', '123456789', '12345678'];
  if (commonWeakPasswords.includes(password.toLowerCase())) {
    return {
      isValid: false,
      message: 'Please choose a stronger password'
    };
  }

  return {
    isValid: true,
    message: 'Password meets requirements'
  };
};

/**
 * Validates password confirmation
 */
export const validatePasswordConfirmation = (password: string, confirmPassword: string): ValidationResult => {
  if (!confirmPassword) {
    return {
      isValid: false,
      message: 'Please confirm your password'
    };
  }

  if (password !== confirmPassword) {
    return {
      isValid: false,
      message: 'Passwords do not match'
    };
  }

  return {
    isValid: true,
    message: 'Passwords match'
  };
};

/**
 * Validates user name
 */
export const validateName = (name: string): ValidationResult => {
  if (!name.trim()) {
    return {
      isValid: false,
      message: 'Name is required'
    };
  }

  const trimmedName = name.trim();

  if (trimmedName.length < 2) {
    return {
      isValid: false,
      message: 'Name must be at least 2 characters long'
    };
  }

  if (trimmedName.length > 50) {
    return {
      isValid: false,
      message: 'Name is too long (maximum 50 characters)'
    };
  }

  // Check for valid name characters (letters, spaces, hyphens, apostrophes)
  const nameRegex = /^[a-zA-Z\s\-']+$/;
  if (!nameRegex.test(trimmedName)) {
    return {
      isValid: false,
      message: 'Name can only contain letters, spaces, hyphens, and apostrophes'
    };
  }

  return {
    isValid: true,
    message: 'Valid name'
  };
};

/**
 * Validates login form
 */
export const validateLoginForm = (email: string, password: string): ValidationResult => {
  // Check if fields are empty
  if (!email.trim() && !password.trim()) {
    return {
      isValid: false,
      message: 'Please enter your email and password'
    };
  }

  if (!email.trim()) {
    return {
      isValid: false,
      message: 'Email address is required'
    };
  }

  if (!password.trim()) {
    return {
      isValid: false,
      message: 'Password is required'
    };
  }

  // Validate email format
  const emailValidation = validateEmail(email);
  if (!emailValidation.isValid) {
    return emailValidation;
  }

  return {
    isValid: true,
    message: 'Login form is valid'
  };
};

/**
 * Validates registration form
 */
export const validateRegistrationForm = (
  name: string, 
  email: string, 
  password: string, 
  confirmPassword: string
): ValidationResult => {
  // Check if all fields are filled
  if (!name.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) {
    return {
      isValid: false,
      message: 'Please fill in all fields'
    };
  }

  // Validate name
  const nameValidation = validateName(name);
  if (!nameValidation.isValid) {
    return nameValidation;
  }

  // Validate email
  const emailValidation = validateEmail(email);
  if (!emailValidation.isValid) {
    return emailValidation;
  }

  // Validate password
  const passwordValidation = validatePassword(password);
  if (!passwordValidation.isValid) {
    return passwordValidation;
  }

  // Validate password confirmation
  const confirmPasswordValidation = validatePasswordConfirmation(password, confirmPassword);
  if (!confirmPasswordValidation.isValid) {
    return confirmPasswordValidation;
  }

  return {
    isValid: true,
    message: 'Registration form is valid'
  };
};