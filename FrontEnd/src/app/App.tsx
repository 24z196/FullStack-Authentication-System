import { useState } from 'react';
import { LoginForm } from './components/LoginForm';
import { SignUpForm } from './components/SignUpForm';

/**
 * Main Application Component
 * Renders a professional B2B login/signup page with enterprise-grade design
 */
export default function App() {
  // State to toggle between login and sign-up views
  const [isLoginView, setIsLoginView] = useState(true);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
      {/* Main Container */}
      <div className="w-full max-w-6xl">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-0">
            {/* Left Side - Branding/Illustration Section */}
            <div className="hidden lg:flex bg-gradient-to-br from-blue-600 to-blue-800 p-12 flex-col justify-between relative overflow-hidden">
              {/* Background pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/3 translate-y-1/3"></div>
              </div>
              
              {/* Content */}
              <div className="relative z-10">
                <div className="flex items-center space-x-2 mb-8">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white">
                    <span className="font-semibold text-blue-600">LOGO</span>
                  </div>
                  <span className="text-white text-xl font-semibold">CENTFIFTY LABS</span>
                </div>
                
                <h2 className="text-4xl font-bold text-white mb-4">
                  Welcome to the future of enterprise solutions
                </h2>
                <p className="text-blue-100 text-lg">
                  Streamline your workflow with our powerful B2B platform designed for modern teams.
                </p>
              </div>

              {/* Features List */}
              <div className="relative z-10 space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-white/20 rounded-full flex items-center justify-center mt-0.5">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-white font-medium">Enterprise-grade security</p>
                    <p className="text-blue-200 text-sm">Bank-level encryption and compliance</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-white/20 rounded-full flex items-center justify-center mt-0.5">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-white font-medium">24/7 dedicated support</p>
                    <p className="text-blue-200 text-sm">Expert assistance whenever you need it</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-white/20 rounded-full flex items-center justify-center mt-0.5">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-white font-medium">Seamless integrations</p>
                    <p className="text-blue-200 text-sm">Connect with your favorite tools</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Login/Sign-up Form */}
            <div className="flex items-center justify-center p-8 sm:p-12 lg:p-16">
              {isLoginView ? (
                <LoginForm onSwitchToSignUp={() => setIsLoginView(false)} />
              ) : (
                <SignUpForm onSwitchToLogin={() => setIsLoginView(true)} />
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-8 text-center">
          <p className="text-gray-600 text-sm">
            © 2026 Your Company Name. All rights reserved.
          </p>
        </footer>
      </div>
    </div>
  );
}