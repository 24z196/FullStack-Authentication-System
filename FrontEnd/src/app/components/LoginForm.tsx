import React, { useState } from 'react';
import { Eye, EyeOff, Mail, Lock, LoaderCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';

interface LoginFormProps {
  onSwitchToSignUp: () => void;
}

/**
 * LoginForm Component
 * A professional B2B login form with validation, accessibility, and modern UX
 */
export function LoginForm({ onSwitchToSignUp }: LoginFormProps) {
  const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8080';
  // Form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState('');
  
  // Validation state
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [touched, setTouched] = useState({ email: false, password: false });

  /**
   * Email validation using regex
   */
  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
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
        setPasswordError('');
      }
    }
  };

  /**
   * Handle email blur (mark as touched)
   */
  const handleEmailBlur = () => {
    setTouched(prev => ({ ...prev, email: true }));
    if (!email) {
      setEmailError('Email is required');
    } else if (!validateEmail(email)) {
      setEmailError('Please enter a valid email address');
    }
  };

  /**
   * Handle password blur (mark as touched)
   */
  const handlePasswordBlur = () => {
    setTouched(prev => ({ ...prev, password: true }));
    if (!password) {
      setPasswordError('Password is required');
    }
  };

  /**
   * Check if form is valid
   */
  const isFormValid = email && password && validateEmail(email) && !emailError && !passwordError;

  /**
   * Handle form submission
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mark all fields as touched
    setTouched({ email: true, password: true });
    
    // Validate all fields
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

    setIsLoading(true);
    setSubmitError('');
    setSubmitSuccess('');

    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        let message = 'Account doesn\'t exist or wrong password';
        try {
          const data = await res.json();
          message = data.message || message;
        } catch {
          const text = await res.text();
          if (text) message = text;
        }
        setSubmitError(message);
      } else {
        setSubmitSuccess('Logged in successfully.');
        // Token handling could be added here if needed
      }
    } catch (err) {
      setSubmitError('Account doesn\'t exist or wrong password');
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Handle Google login
   */
  const handleGoogleLogin = () => {
    console.log('Google login initiated');
    // In a real app, this would trigger OAuth flow
  };

  return (
    <div className="w-full max-w-md space-y-8">
      {/* Logo */}
      <div className="flex justify-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-600">
          <span className="font-semibold text-white text-xl">B2B</span>
        </div>
      </div>

      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-semibold text-gray-900">
          Sign in to your account
        </h1>
        <p className="text-gray-600">
          Welcome back! Please enter your details
        </p>
      </div>

      {/* Login Form */}
      <form onSubmit={handleSubmit} className="space-y-6" noValidate>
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
              placeholder="Enter your password"
              value={password}
              onChange={handlePasswordChange}
              onBlur={handlePasswordBlur}
              className={`pl-10 pr-10 ${passwordError && touched.password ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
              aria-invalid={!!passwordError && touched.password}
              aria-describedby={passwordError && touched.password ? 'password-error' : undefined}
              autoComplete="current-password"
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
          {passwordError && touched.password && (
            <p id="password-error" className="text-sm text-red-600" role="alert">
              {passwordError}
            </p>
          )}
        </div>

        {/* Remember Me and Forgot Password */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="remember"
              checked={rememberMe}
              onCheckedChange={(checked) => setRememberMe(checked as boolean)}
              aria-label="Remember me"
            />
            <Label
              htmlFor="remember"
              className="text-sm text-gray-700 cursor-pointer"
            >
              Remember me
            </Label>
          </div>
          <a
            href="#"
            className="text-sm text-blue-600 hover:text-blue-700 hover:underline focus:outline-none focus:underline transition-colors"
            onClick={(e) => {
              e.preventDefault();
              console.log('Forgot password clicked');
            }}
          >
            Forgot password?
          </a>
        </div>

        {/* Login Button */}
        <Button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white"
          disabled={!isFormValid || isLoading}
          aria-busy={isLoading}
        >
          {isLoading ? (
            <>
              <LoaderCircle className="mr-2 h-5 w-5 animate-spin" aria-hidden="true" />
              Signing in...
            </>
          ) : (
            'Sign in'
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

        {/* Google Login Button */}
        <Button
          type="button"
          variant="outline"
          className="w-full border-gray-300 hover:bg-gray-50"
          onClick={handleGoogleLogin}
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
          Login with Google
        </Button>
      </form>

      {/* Sign Up Link */}
      <div className="text-center">
        <p className="text-sm text-gray-600">
          Don't have an account?{' '}
          <button
            className="text-blue-600 hover:text-blue-700 hover:underline focus:outline-none focus:underline transition-colors"
            onClick={onSwitchToSignUp}
          >
            Sign up
          </button>
        </p>
      </div>
    </div>
  );
}