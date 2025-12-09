import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, User, TrendingUp, Loader2 } from 'lucide-react';

// Supabase client setup
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_KEY;
export const supabase = createClient(supabaseUrl, supabaseKey);

// Auth functions
async function signUp(fullName, email, password) {
  // 1. Create auth user
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
  });

  if (authError) return { error: authError };

  const user = authData.user;

  // 2. Create profile record
  const { error: profileError } = await supabase
    .from("profiles")
    .insert({
      new_user_id: user.id,
      fullnames: fullName,
      email: email,
    });

  if (profileError) return { error: profileError };

  return { data: user };
}

async function login(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  return { data, error };
}

async function logout() {
  await supabase.auth.signOut();
}

const FinanceAuthSystem = () => {
  const navigate = useNavigate();
  const [isSignIn, setIsSignIn] = useState(true);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Check for existing session on mount and navigate if authenticated
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        navigate('/dashboard', { replace: true });
      }
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        navigate('/dashboard', { replace: true });
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSignIn = async () => {
    setLoading(true);
    setError('');

    const { data, error: loginError } = await login(formData.email, formData.password);
    
    setLoading(false);

    if (loginError) {
      setError(loginError.message || 'Invalid email or password');
    } else {
      // Navigation will be handled by useEffect when auth state changes
      setFormData({ fullName: '', email: '', password: '' });
    }
  };

  const handleCreateAccount = async () => {
    if (!formData.fullName.trim()) {
      setError('Please enter your full name');
      return;
    }

    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters long');
      return;
    }

    setLoading(true);
    setError('');

    const { data, error: signupError } = await signUp(
      formData.fullName,
      formData.email,
      formData.password
    );

    setLoading(false);

    if (signupError) {
      setError(signupError.message || 'Failed to create account');
    } else {
      // Navigation will be handled by useEffect when auth state changes
      setFormData({ fullName: '', email: '', password: '' });
    }
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setError('');

    const { error: googleError } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/dashboard`
      }
    });

    setLoading(false);

    if (googleError) {
      setError(googleError.message || 'Failed to sign in with Google');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !loading) {
      if (isSignIn) {
        handleSignIn();
      } else {
        handleCreateAccount();
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 flex items-center justify-center p-6">
      <div className="w-full max-w-6xl flex flex-col lg:flex-row items-center gap-12">
        {/* Left Side - Info */}
        <div className="flex-1 text-center lg:text-left">
          <div className="w-20 h-20 bg-emerald-100 rounded-2xl flex items-center justify-center mb-6 mx-auto lg:mx-0">
            <TrendingUp className="w-10 h-10 text-emerald-600" />
          </div>
          
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Manage Your Money
          </h1>
          
          <p className="text-lg text-gray-600 mb-8 max-w-md mx-auto lg:mx-0">
            Track expenses, visualize spending patterns, and take control of your finances with our intuitive personal finance tracker.
          </p>
          
          <div className="space-y-4 max-w-md mx-auto lg:mx-0">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-emerald-600 rounded-full"></div>
              <span className="text-gray-700">Real-time expense tracking</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-emerald-600 rounded-full"></div>
              <span className="text-gray-700">Smart analytics & insights</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-emerald-600 rounded-full"></div>
              <span className="text-gray-700">Export & backup your data</span>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="flex-1 w-full max-w-md">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            {/* Tab Buttons */}
            <div className="flex gap-2 mb-8">
              <button
                onClick={() => {
                  setIsSignIn(true);
                  setError('');
                }}
                disabled={loading}
                className={`flex-1 py-3 rounded-xl font-semibold transition-all disabled:opacity-50 ${
                  isSignIn
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                }`}
              >
                Sign In
              </button>
              <button
                onClick={() => {
                  setIsSignIn(false);
                  setError('');
                }}
                disabled={loading}
                className={`flex-1 py-3 rounded-xl font-semibold transition-all disabled:opacity-50 ${
                  !isSignIn
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                }`}
              >
                Create Account
              </button>
            </div>

            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
                {error}
              </div>
            )}

            <div onKeyPress={handleKeyPress}>
              {/* Full Name - Only for Create Account */}
              {!isSignIn && (
                <div className="mb-4">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="John Doe"
                      disabled={loading}
                      className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
                    />
                  </div>
                </div>
              )}

              {/* Email */}
              <div className="mb-4">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your.email@example.com"
                    disabled={loading}
                    className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder="••••••••••"
                    disabled={loading}
                    className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
                  />
                </div>
                {!isSignIn && (
                  <p className="text-xs text-gray-500 mt-2">
                    Password must be at least 8 characters long
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button
                onClick={isSignIn ? handleSignIn : handleCreateAccount}
                disabled={loading}
                className="w-full bg-emerald-600 text-white py-3 rounded-xl font-semibold hover:bg-emerald-700 transition-colors mb-4 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    {isSignIn ? 'Signing in...' : 'Creating account...'}
                  </>
                ) : (
                  <>{isSignIn ? 'Sign In' : 'Create Account'}</>
                )}
              </button>

              {/* Divider */}
              <div className="flex items-center gap-4 mb-4">
                <div className="flex-1 h-px bg-gray-200"></div>
                <span className="text-sm text-gray-500">Or continue with</span>
                <div className="flex-1 h-px bg-gray-200"></div>
              </div>

              {/* Google Sign In */}
              <button
                onClick={handleGoogleSignIn}
                disabled={loading}
                className="w-full bg-white border border-gray-200 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                Google
              </button>

              {/* Terms */}
              {!isSignIn && (
                <p className="text-xs text-gray-500 text-center mt-6">
                  By signing up, you agree to our{' '}
                  <span className="text-emerald-600 cursor-pointer hover:underline">
                    Terms of Service
                  </span>{' '}
                  and{' '}
                  <span className="text-emerald-600 cursor-pointer hover:underline">
                    Privacy Policy
                  </span>
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinanceAuthSystem;