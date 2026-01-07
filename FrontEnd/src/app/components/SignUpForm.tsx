import React, { useState } from 'react';
import { Eye, EyeOff, Mail, Lock, LoaderCircle, User, ShieldCheck } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';

interface SignUpFormProps {
  onSwitchToLogin: () => void;
}

/**
 * SignUpForm Component
 * A professional B2B sign-up form with validation, accessibility, and modern UX
 */
export function SignUpForm({ onSwitchToLogin }: SignUpFormProps) {
  const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8080';

  // Form state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState('');
  
  // Validation state
  const [fullNameError, setFullNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');
  const [termsError, setTermsError] = useState('');
  const [touched, setTouched] = useState({
    fullName: false,
    email: false,
    password: false,
    confirmPassword: false,
  });

  /**
   * Email validation using regex
   */
  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  /**
   * Password strength validation
   */
  const validatePasswordStrength = (password: string): { isValid: boolean; message: string } => {
    if (password.length < 8) {
      return { isValid: false, message: 'Password must be at least 8 characters' };
    }
    if (!/[A-Z]/.test(password)) {
      return { isValid: false, message: 'Password must contain at least one uppercase letter' };
    }
    if (!/[a-z]/.test(password)) {
      return { isValid: false, message: 'Password must contain at least one lowercase letter' };
    }
    if (!/[0-9]/.test(password)) {
      return { isValid: false, message: 'Password must contain at least one number' };
    }
    return { isValid: true, message: '' };
  };

  /**
   * Get password strength indicator
   */
  const getPasswordStrength = (password: string): { strength: number; label: string; color: string } => {
    if (!password) return { strength: 0, label: '', color: '' };
    
    let strength = 0;
    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;

    if (strength <= 2) return { strength, label: 'Weak', color: 'bg-red-500' };
    if (strength <= 4) return { strength, label: 'Medium', color: 'bg-yellow-500' };
    return { strength, label: 'Strong', color: 'bg-green-500' };
  };

  /**
   * Handle full name change and validation
   */
  const handleFullNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setFullName(value);
    
    if (touched.fullName) {
      if (!value) {
        setFullNameError('Full name is required');
      } else if (value.length < 2) {
        setFullNameError('Full name must be at least 2 characters');
      } else {
        setFullNameError('');
      }
    }
  };

  /**
   * Handle email change and validation
   */
  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmail(value);
    
    if (touched.email) {
      if (!value) {
        setEmailError('Email is required');
      } else if (!validateEmail(value)) {
        setEmailError('Please enter a valid email address');
      } else {
        setEmailError('');
      }
    }
  };

  /**
   * Handle password change and validation
   */
  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setPassword(value);
    
    if (touched.password) {
      if (!value) {
        setPasswordError('Password is required');
      } else {
        const validation = validatePasswordStrength(value);
        setPasswordError(validation.isValid ? '' : validation.message);
      }
    }

    // Revalidate confirm password if it's been filled
    if (confirmPassword && touched.confirmPassword) {
      if (value !== confirmPassword) {
        setConfirmPasswordError('Passwords do not match');
      } else {
        setConfirmPasswordError('');
      }
    }
  };

  /**
   * Handle confirm password change and validation
   */
  const handleConfirmPasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setConfirmPassword(value);
    
    if (touched.confirmPassword) {
      if (!value) {
        setConfirmPasswordError('Please confirm your password');
      } else if (value !== password) {
        setConfirmPasswordError('Passwords do not match');
      } else {
        setConfirmPasswordError('');
      }
    }
  };

  /**
   * Handle field blur events
   */
  const handleFullNameBlur = () => {
    setTouched(prev => ({ ...prev, fullName: true }));
    if (!fullName) {
      setFullNameError('Full name is required');
    } else if (fullName.length < 2) {
      setFullNameError('Full name must be at least 2 characters');
    }
  };

  const handleEmailBlur = () => {
    setTouched(prev => ({ ...prev, email: true }));
    if (!email) {
      setEmailError('Email is required');
    } else if (!validateEmail(email)) {
      setEmailError('Please enter a valid email address');
    }
  };

  const handlePasswordBlur = () => {
    setTouched(prev => ({ ...prev, password: true }));
    if (!password) {
      setPasswordError('Password is required');
    } else {
      const validation = validatePasswordStrength(password);
      if (!validation.isValid) {
        setPasswordError(validation.message);
      }
    }
  };

  const handleConfirmPasswordBlur = () => {
    setTouched(prev => ({ ...prev, confirmPassword: true }));
    if (!confirmPassword) {
      setConfirmPasswordError('Please confirm your password');
    } else if (confirmPassword !== password) {
      setConfirmPasswordError('Passwords do not match');
    }
  };

  /**
   * Check if form is valid
   */
  const isFormValid = 
    fullName && 
    email && 
    password && 
    confirmPassword && 
    agreeToTerms &&
    validateEmail(email) && 
    validatePasswordStrength(password).isValid &&
    password === confirmPassword &&
    !fullNameError && 
    !emailError && 
    !passwordError && 
    !confirmPasswordError;

  /**
   * Handle form submission
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mark all fields as touched
    setTouched({ fullName: true, email: true, password: true, confirmPassword: true });
    
    // Validate all fields
    if (!fullName) {
      setFullNameError('Full name is required');
      return;
    }
    if (!email) {
      setEmailError('Email is required');
      return;
    }
    if (!validateEmail(email)) {
      setEmailError('Please enter a valid email address');
      return;
    }
    if (!password) {
      setPasswordError('Password is required');
      return;
    }
    const passwordValidation = validatePasswordStrength(password);
    if (!passwordValidation.isValid) {
      setPasswordError(passwordValidation.message);
      return;
    }
    if (!confirmPassword) {
      setConfirmPasswordError('Please confirm your password');
      return;
    }
    if (password !== confirmPassword) {
      setConfirmPasswordError('Passwords do not match');
      return;
    }
    if (!agreeToTerms) {
      setTermsError('You must agree to the terms and conditions');
      return;
    }

    setIsLoading(true);
    setSubmitError('');
    setSubmitSuccess('');

    try {
      const res = await fetch(`${API_URL}/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName, email, password }),
      });

      if (!res.ok) {
        const message = await res.text();
        setSubmitError(message || 'Signup failed');
      } else {
        setSubmitSuccess('Account created successfully. You can now sign in.');
        setFullName('');
        setEmail('');
        setPassword('');
        setConfirmPassword('');
        setAgreeToTerms(false);
        setTouched({ fullName: false, email: false, password: false, confirmPassword: false });
      }
    } catch (err) {
      setSubmitError('Network error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Handle Google sign-up
   */
  const handleGoogleSignUp = () => {
    console.log('Google sign-up initiated');
    // In a real app, this would trigger OAuth flow
  };

  const passwordStrength = getPasswordStrength(password);

  return (
    <div className="w-full max-w-md space-y-8">
      {/* Logo */}
      <div className="flex justify-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-600">
          <span className="font-semibold text-white text-xl">YC</span>
        </div>
      </div>

      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-semibold text-gray-900">
          Create your account
        </h1>
        <p className="text-gray-600">
          Join us today and start your journey
        </p>
      </div>

      {/* Sign-Up Form */}
      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        {submitError && (
          <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {submitError}
          </div>
        )}
        {submitSuccess && (
          <div className="rounded-md border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-700">
            {submitSuccess}
          </div>
        )}
        {/* Full Name Field */}
        <div className="space-y-2">
          <Label htmlFor="fullName" className="text-gray-700">
            Full name
          </Label>
          <div className="relative">
            <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2">
              <User className="h-5 w-5 text-gray-400" aria-hidden="true" />
            </div>
            <Input
              id="fullName"
              type="text"
              placeholder="John Doe"
              value={fullName}
              onChange={handleFullNameChange}
              onBlur={handleFullNameBlur}
              className={`pl-10 ${fullNameError && touched.fullName ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
              aria-invalid={!!fullNameError && touched.fullName}
              aria-describedby={fullNameError && touched.fullName ? 'fullName-error' : undefined}
              autoComplete="name"
            />
          </div>
          {fullNameError && touched.fullName && (
            <p id="fullName-error" className="text-sm text-red-600" role="alert">
              {fullNameError}
            </p>
          )}
        </div>

        {/* Email Field */}
        <div className="space-y-2">
          <Label htmlFor="email" className="text-gray-700">
            Email address
          </Label>
          <div className="relative">
            <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2">
              <Mail className="h-5 w-5 text-gray-400" aria-hidden="true" />
            </div>
            <Input
              id="email"
              type="email"
              placeholder="name@company.com"
              value={email}
              onChange={handleEmailChange}
              onBlur={handleEmailBlur}
              className={`pl-10 ${emailError && touched.email ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
              aria-invalid={!!emailError && touched.email}
              aria-describedby={emailError && touched.email ? 'email-error' : undefined}
              autoComplete="email"
            />
          </div>
          {emailError && touched.email && (
            <p id="email-error" className="text-sm text-red-600" role="alert">
              {emailError}
            </p>
          )}
        </div>

        {/* Password Field */}
        <div className="space-y-2">
          <Label htmlFor="password" className="text-gray-700">
            Password
          </Label>
          <div className="relative">
            <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2">
              <Lock className="h-5 w-5 text-gray-400" aria-hidden="true" />
            </div>
            <Input
              id="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Create a strong password"
              value={password}
              onChange={handlePasswordChange}
              onBlur={handlePasswordBlur}
              className={`pl-10 pr-10 ${passwordError && touched.password ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
              aria-invalid={!!passwordError && touched.password}
              aria-describedby={passwordError && touched.password ? 'password-error' : 'password-strength'}
              autoComplete="new-password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none focus:text-gray-600 transition-colors"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? (
                <EyeOff className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Eye className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
          
          {/* Password Strength Indicator */}
          {password && !passwordError && (
            <div id="password-strength" className="space-y-1">
              <div className="flex items-center space-x-2">
                <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${passwordStrength.color} transition-all duration-300`}
                    style={{ width: `${(passwordStrength.strength / 6) * 100}%` }}
                  ></div>
                </div>
                <span className="text-xs text-gray-600 min-w-[60px]">
                  {passwordStrength.label}
                </span>
              </div>
            </div>
          )}
          
          {passwordError && touched.password && (
            <p id="password-error" className="text-sm text-red-600" role="alert">
              {passwordError}
            </p>
          )}
        </div>

        {/* Confirm Password Field */}
        <div className="space-y-2">
          <Label htmlFor="confirmPassword" className="text-gray-700">
            Confirm password
          </Label>
          <div className="relative">
            <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2">
              <ShieldCheck className="h-5 w-5 text-gray-400" aria-hidden="true" />
            </div>
            <Input
              id="confirmPassword"
              type={showConfirmPassword ? 'text' : 'password'}
              placeholder="Re-enter your password"
              value={confirmPassword}
              onChange={handleConfirmPasswordChange}
              onBlur={handleConfirmPasswordBlur}
              className={`pl-10 pr-10 ${confirmPasswordError && touched.confirmPassword ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
              aria-invalid={!!confirmPasswordError && touched.confirmPassword}
              aria-describedby={confirmPasswordError && touched.confirmPassword ? 'confirmPassword-error' : undefined}
              autoComplete="new-password"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none focus:text-gray-600 transition-colors"
              aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
            >
              {showConfirmPassword ? (
                <EyeOff className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Eye className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
          {confirmPasswordError && touched.confirmPassword && (
            <p id="confirmPassword-error" className="text-sm text-red-600" role="alert">
              {confirmPasswordError}
            </p>
          )}
        </div>

        {/* Terms and Conditions */}
        <div className="space-y-2">
          <div className="flex items-start space-x-2">
            <Checkbox
              id="terms"
              checked={agreeToTerms}
              onCheckedChange={(checked) => {
                setAgreeToTerms(checked as boolean);
                setTermsError('');
              }}
              aria-label="Agree to terms and conditions"
              className="mt-0.5"
            />
            <Label
              htmlFor="terms"
              className="text-sm text-gray-700 cursor-pointer leading-relaxed"
            >
              I agree to the{' '}
              <a
                href="#"
                className="text-blue-600 hover:text-blue-700 hover:underline"
                onClick={(e) => {
                  e.preventDefault();
                  console.log('Terms clicked');
                }}
              >
                Terms and Conditions
              </a>
              {' '}and{' '}
              <a
                href="#"
                className="text-blue-600 hover:text-blue-700 hover:underline"
                onClick={(e) => {
                  e.preventDefault();
                  console.log('Privacy Policy clicked');
                }}
              >
                Privacy Policy
              </a>
            </Label>
          </div>
          {termsError && (
            <p className="text-sm text-red-600" role="alert">
              {termsError}
            </p>
          )}
        </div>

        {/* Sign Up Button */}
        <Button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white"
          disabled={!isFormValid || isLoading}
          aria-busy={isLoading}
        >
          {isLoading ? (
            <>
              <LoaderCircle className="mr-2 h-5 w-5 animate-spin" aria-hidden="true" />
              Creating account...
            </>
          ) : (
            'Create account'
          )}
        </Button>

        {/* Divider */}
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-500">Or continue with</span>
          </div>
        </div>

        {/* Google Sign-Up Button */}
        <Button
          type="button"
          variant="outline"
          className="w-full border-gray-300 hover:bg-gray-50"
          onClick={handleGoogleSignUp}
        >
          <svg className="mr-2 h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              fill="#4285F4"
            />
            <path
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              fill="#34A853"
            />
            <path
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              fill="#FBBC05"
            />
            <path
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              fill="#EA4335"
            />
          </svg>
          Sign up with Google
        </Button>

        {/* Already have account link */}
        <div className="text-center pt-2">
          <p className="text-sm text-gray-600">
            Already have an account?{' '}
            <button
              type="button"
              onClick={onSwitchToLogin}
              className="text-blue-600 hover:text-blue-700 hover:underline focus:outline-none focus:underline font-medium transition-colors"
            >
              Sign in
            </button>
          </p>
        </div>
      </form>
    </div>
  );
}
