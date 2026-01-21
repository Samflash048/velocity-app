import React, { useState } from 'react';
import { ArrowLeft, Mail, Lock, Loader2, User } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
// IMPORT FIREBASE FUNCTIONS
import { auth, googleProvider } from '../firebase';
import { 
  signInWithPopup, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword 
} from 'firebase/auth';

export default function LoginPage() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  // State for toggling between Login and Sign Up
  const [isSignUp, setIsSignUp] = useState(false);

  // Form States
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // 1. GOOGLE LOGIN
  const handleGoogleLogin = async () => {
    setIsLoading(true);
    setError('');
    try {
      await signInWithPopup(auth, googleProvider);
      navigate('/dashboard'); 
    } catch (err) {
      setError("Google Login failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  // 2. EMAIL & PASSWORD LOGIN / SIGNUP
  const handleEmailAuth = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      if (isSignUp) {
        // Create New Account
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        // Login Existing Account
        await signInWithEmailAndPassword(auth, email, password);
      }
      // If successful, go to Dashboard
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
      // specific error messages
      if (err.code === 'auth/invalid-credential') setError("Incorrect email or password.");
      else if (err.code === 'auth/email-already-in-use') setError("This email is already registered.");
      else if (err.code === 'auth/weak-password') setError("Password should be at least 6 characters.");
      else setError("Authentication failed. Try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-dark flex">
      
      {/* LEFT SIDE: Visual */}
      <div className="hidden lg:flex w-1/2 bg-brand-purple relative overflow-hidden items-center justify-center p-12">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-purple to-indigo-900"></div>
        <div className="relative z-10 text-white max-w-lg">
          <h2 className="text-4xl font-bold mb-6">"The goal of a successful trader is to make the best trades. Money is secondary."</h2>
          <p className="text-white/60 text-lg">– Alexander Elder</p>
        </div>
      </div>

      {/* RIGHT SIDE: Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 md:px-24 relative">
        
        <Link to="/" className="absolute top-8 left-8 text-slate-400 hover:text-white flex items-center gap-2 transition-colors">
          <ArrowLeft size={20} /> Back
        </Link>

        <div className="max-w-md w-full mx-auto">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-bold text-white mb-2">
              {isSignUp ? "Create Account" : "Welcome Back"}
            </h1>
            <p className="text-slate-400">
              {isSignUp ? "Join Velocity and start trading today." : "Enter your credentials to access the terminal."}
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-500/10 border border-red-500/50 text-red-500 p-3 rounded-lg mb-6 text-sm text-center">
              {error}
            </div>
          )}

          {/* GOOGLE BUTTON */}
          <button 
            onClick={handleGoogleLogin}
            disabled={isLoading} 
            className="w-full bg-white text-slate-900 font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-3 hover:bg-slate-200 transition-colors mb-6"
          >
            {isLoading ? <Loader2 className="animate-spin text-slate-900" /> : (
              <>
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                {isSignUp ? "Sign up with Google" : "Sign in with Google"}
              </>
            )}
          </button>

          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-brand-dark text-slate-500">Or continue with email</span>
            </div>
          </div>

          {/* REAL EMAIL FORM */}
          <form onSubmit={handleEmailAuth} className="space-y-4">
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 text-slate-500" size={18} />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-slate-900/50 border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-white focus:outline-none focus:border-brand-purple transition-colors"
                  placeholder="trader@velocity.app"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 text-slate-500" size={18} />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full bg-slate-900/50 border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-white focus:outline-none focus:border-brand-purple transition-colors"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button disabled={isLoading} className="w-full bg-brand-purple hover:bg-violet-600 text-white font-bold py-3 rounded-lg mt-6 transition-all flex items-center justify-center shadow-lg shadow-brand-purple/20">
              {isLoading ? <Loader2 className="animate-spin" /> : (isSignUp ? "Create Account" : "Sign In to Dashboard")}
            </button>
          </form>

          {/* TOGGLE LOGIN/SIGNUP */}
          <div className="mt-6 text-center">
            <p className="text-slate-400 text-sm">
              {isSignUp ? "Already have an account?" : "Don't have an account?"}
              <button 
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-brand-purple hover:text-white font-bold ml-2 transition-colors"
              >
                {isSignUp ? "Sign In" : "Sign Up"}
              </button>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}