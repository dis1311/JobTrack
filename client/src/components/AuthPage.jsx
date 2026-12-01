import React, { useState, useEffect } from 'react';
import {
  Briefcase,
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  ArrowRight,
  Sparkles,
  AlertCircle,
  Calendar,
  BarChart3,
  Zap,
  Loader2,
  X,
  CheckCircle2,
  Plus,
} from 'lucide-react';
import { api } from '../services/api';

const GOOGLE_ACCOUNTS_KEY = 'jobtrack_google_accounts';

function GoogleIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

export default function AuthPage({ onAuthSuccess }) {
  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Google Sign-In Picker Modal state
  const [googleModalOpen, setGoogleModalOpen] = useState(false);
  const [savedGoogleAccounts, setSavedGoogleAccounts] = useState([]);
  const [useNewGoogleForm, setUseNewGoogleForm] = useState(false);
  const [googleForm, setGoogleForm] = useState({ name: '', email: '' });
  const [googleLoading, setGoogleLoading] = useState(false);
  const [googleError, setGoogleError] = useState('');

  const [loginForm, setLoginForm] = useState({
    email: '',
    password: '',
  });

  const [signupForm, setSignupForm] = useState({
    name: '',
    email: '',
    role: 'Student',
    targetRole: 'Software Engineer',
    password: '',
    confirmPassword: '',
  });

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(GOOGLE_ACCOUNTS_KEY) || '[]');
      if (Array.isArray(stored) && stored.length > 0) {
        setSavedGoogleAccounts(stored);
      } else {
        setUseNewGoogleForm(true);
      }
    } catch {
      setUseNewGoogleForm(true);
    }
  }, []);

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setError('');
  };

  const getPasswordStrength = (pwd) => {
    if (!pwd) return { score: 0, label: '', color: 'bg-slate-700' };
    let score = 0;
    if (pwd.length >= 6) score++;
    if (pwd.length >= 8) score++;
    if (/[A-Z]/.test(pwd) && /[a-z]/.test(pwd)) score++;
    if (/\d/.test(pwd) || /[^A-Za-z0-9]/.test(pwd)) score++;

    if (score <= 1) return { score: 1, label: 'Weak', color: 'bg-rose-500', text: 'text-rose-400' };
    if (score === 2) return { score: 2, label: 'Fair', color: 'bg-amber-500', text: 'text-amber-400' };
    if (score === 3) return { score: 3, label: 'Good', color: 'bg-blue-500', text: 'text-blue-400' };
    return { score: 4, label: 'Strong', color: 'bg-emerald-500', text: 'text-emerald-400' };
  };

  const pwdStrength = getPasswordStrength(signupForm.password);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!loginForm.email.trim() || !loginForm.password) {
      setError('Please enter both your email and password.');
      return;
    }

    setLoading(true);
    try {
      const res = await api.login({
        email: loginForm.email.trim(),
        password: loginForm.password,
      });

      if (!res.success) {
        setError(res.message || 'Unable to sign in. Check your credentials.');
        return;
      }

      onAuthSuccess(res.user, res.token);
    } catch (err) {
      setError(err?.message || 'Could not reach the server. Please verify the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!signupForm.name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!signupForm.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(signupForm.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (signupForm.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (signupForm.password !== signupForm.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      const res = await api.signup({
        name: signupForm.name.trim(),
        email: signupForm.email.trim(),
        role: signupForm.role,
        targetRole: signupForm.targetRole.trim() || 'Software Engineer',
        password: signupForm.password,
      });

      if (!res.success) {
        setError(res.message || 'Registration failed.');
        return;
      }

      onAuthSuccess(res.user, res.token);
    } catch (err) {
      setError(err?.message || 'Could not reach the server. Please verify the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const completeGoogleSignIn = async ({ name, email }) => {
    setGoogleError('');
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setGoogleError('Please enter a valid Google email address.');
      return;
    }
    setGoogleLoading(true);
    try {
      const cleanEmail = email.trim().toLowerCase();
      const cleanName = (name && name.trim()) || cleanEmail.split('@')[0];
      const res = await api.googleLogin({ name: cleanName, email: cleanEmail });

      if (!res.success) {
        setGoogleError(res.message || 'Google sign-in failed.');
        return;
      }

      // Remember this Google account in local picker for future quick clicks
      const updatedAccounts = [
        { name: res.user.name, email: res.user.email },
        ...savedGoogleAccounts.filter((acc) => acc.email !== res.user.email),
      ].slice(0, 4);
      localStorage.setItem(GOOGLE_ACCOUNTS_KEY, JSON.stringify(updatedAccounts));
      setSavedGoogleAccounts(updatedAccounts);
      setGoogleModalOpen(false);
      onAuthSuccess(res.user, res.token);
    } catch (err) {
      setGoogleError(err?.message || 'Could not connect to server for Google sign-in.');
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleOpenGooglePicker = () => {
    setGoogleError('');
    setUseNewGoogleForm(savedGoogleAccounts.length === 0);
    setGoogleModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#050b1a] text-white relative overflow-hidden flex flex-col justify-between">
      {/* Architectural Grid & Atmospheric Radial Glows (Sentra / FlowTrack inspired) */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(99, 102, 241, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(99, 102, 241, 0.14) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
      />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-indigo-600/25 blur-[130px] pointer-events-none" />
      <div className="absolute -bottom-36 -left-24 w-[520px] h-[420px] rounded-full bg-blue-600/25 blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-[480px] h-[380px] rounded-full bg-cyan-500/20 blur-[120px] pointer-events-none" />

      {/* Top Navigation Header */}
      <header className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl bg-gradient-to-tr from-indigo-500 via-blue-500 to-cyan-400 flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
            <Briefcase className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div>
            <span className="font-extrabold text-lg sm:text-xl tracking-tight text-white">JobTrack</span>
            <span className="hidden sm:inline-block ml-2 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider rounded-full bg-blue-500/15 text-blue-300 border border-blue-400/25">
              Smart Tracker
            </span>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-7 text-xs font-medium text-slate-300">
          <span className="hover:text-white transition cursor-default">Kanban Pipeline</span>
          <span className="hover:text-white transition cursor-default">Interview Calendar</span>
          <span className="hover:text-white transition cursor-default">Resume Analytics</span>
          <span className="hover:text-white transition cursor-default">Copilot Clipper</span>
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => switchMode('login')}
            className={`px-3 py-1.5 text-xs sm:text-sm font-medium transition ${
              mode === 'login' ? 'text-white underline underline-offset-4 decoration-blue-400' : 'text-slate-300 hover:text-white'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => switchMode('signup')}
            className="px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-400 hover:to-indigo-500 text-white shadow-lg shadow-blue-600/30 transition active:scale-95 flex items-center gap-1.5"
          >
            <span>Get Started</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* Main Split-Screen Glass Container */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 sm:px-6 py-6 sm:py-10">
        <div className="w-full max-w-5xl rounded-3xl border border-white/10 bg-[#0b142b]/85 backdrop-blur-xl shadow-2xl shadow-black/60 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* LEFT EDITORIAL VISUAL CARD */}
          <div className="lg:col-span-5 relative p-6 sm:p-8 lg:p-9 flex flex-col justify-between bg-gradient-to-br from-[#0f1f44] via-[#0b1633] to-[#081026] border-b lg:border-b-0 lg:border-r border-white/10 overflow-hidden">
            <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-blue-500/20 blur-3xl pointer-events-none" />
            <div className="absolute -left-16 -bottom-16 w-64 h-64 rounded-full bg-indigo-500/20 blur-3xl pointer-events-none" />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/15 border border-blue-400/25 text-blue-300 text-[11px] font-semibold mb-4">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>Centralized Career Workspace</span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight text-white">
                Master your job search{' '}
                <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-300 bg-clip-text text-transparent">
                  in one place.
                </span>
              </h1>

              <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                Track every opportunity across LinkedIn, Naukri, Indeed, and company portals with smart interview alerts and analytics.
              </p>
            </div>

            {/* Atmospheric Mini Feature Cards (hidden on very compact mobile screens to keep card tight) */}
            <div className="relative z-10 hidden sm:grid gap-3 my-6">
              <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 flex items-start gap-3">
                <div className="p-2 rounded-xl bg-blue-500/20 text-blue-300 shrink-0">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-white">1-Click Copilot Clipper</h3>
                  <p className="text-[11px] text-slate-400 mt-0.5">Save postings & cover letters in seconds.</p>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 flex items-start gap-3">
                <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-300 shrink-0">
                  <Calendar className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-white">Interview & Reminder Engine</h3>
                  <p className="text-[11px] text-slate-400 mt-0.5">Never miss an assessment or recruiter round.</p>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 flex items-start gap-3">
                <div className="p-2 rounded-xl bg-purple-500/20 text-purple-300 shrink-0">
                  <BarChart3 className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-white">Callback & Resume Analytics</h3>
                  <p className="text-[11px] text-slate-400 mt-0.5">Measure which resume converts best.</p>
                </div>
              </div>
            </div>

            <div className="relative z-10 hidden lg:flex items-center justify-between pt-4 border-t border-white/10 text-[11px] text-slate-400">
              <span>Find jobs anywhere.</span>
              <span className="text-blue-300 font-semibold">Manage all in JobTrack</span>
            </div>
          </div>

          {/* RIGHT DARK AUTH FORM PANEL */}
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
            {/* Mode Switcher */}
            <div className="flex items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                  {mode === 'login' ? 'Sign in to your account' : 'Create your JobTrack account'}
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  {mode === 'login' ? (
                    <>
                      Don&apos;t have an account?{' '}
                      <button
                        type="button"
                        onClick={() => switchMode('signup')}
                        className="text-blue-400 hover:text-blue-300 font-semibold"
                      >
                        Create one
                      </button>
                    </>
                  ) : (
                    <>
                      Already have an account?{' '}
                      <button
                        type="button"
                        onClick={() => switchMode('login')}
                        className="text-blue-400 hover:text-blue-300 font-semibold"
                      >
                        Sign in
                      </button>
                    </>
                  )}
                </p>
              </div>

              <div className="hidden sm:grid grid-cols-2 p-1 rounded-xl bg-white/5 border border-white/10 shrink-0">
                <button
                  type="button"
                  onClick={() => switchMode('login')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                    mode === 'login' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => switchMode('signup')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                    mode === 'signup' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Sign Up
                </button>
              </div>
            </div>

            {/* Sign in with Google Button */}
            <button
              type="button"
              onClick={handleOpenGooglePicker}
              className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-slate-100 text-slate-900 font-semibold text-sm flex items-center justify-center gap-2.5 shadow-lg shadow-black/25 transition active:scale-[0.99]"
            >
              <GoogleIcon className="w-4 h-4" />
              <span>{mode === 'login' ? 'Sign in with Google' : 'Continue with Google'}</span>
            </button>

            {/* OR EMAIL Divider */}
            <div className="relative my-5">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/10" />
              </div>
              <div className="relative flex justify-center">
                <span className="px-3 py-0.5 rounded-full bg-[#0b142b] border border-white/10 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                  Or continue with email
                </span>
              </div>
            </div>

            {/* Error Banner */}
            {error && (
              <div className="mb-4 p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-200 text-xs font-medium flex items-start gap-2 animate-fadeIn">
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {/* LOGIN FORM */}
            {mode === 'login' ? (
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Email Address</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      autoComplete="email"
                      value={loginForm.email}
                      onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                      placeholder="name@email.com"
                      className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#131f3b]/90 border border-white/10 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Password</label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={loginForm.password}
                      onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                      placeholder="Enter your password"
                      className="w-full pl-10 pr-11 py-2.5 text-sm bg-[#131f3b]/90 border border-white/10 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 transition"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-white"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-400 hover:to-indigo-500 disabled:opacity-60 text-white font-semibold text-sm shadow-lg shadow-blue-600/25 flex items-center justify-center gap-2 transition active:scale-[0.99] mt-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Signing in...</span>
                    </>
                  ) : (
                    <>
                      <span>Login to your account</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            ) : (
              /* SIGN UP FORM */
              <form onSubmit={handleSignupSubmit} className="space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Full Name <span className="text-rose-400">*</span>
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        autoComplete="name"
                        value={signupForm.name}
                        onChange={(e) => setSignupForm({ ...signupForm, name: e.target.value })}
                        placeholder="Your full name"
                        className="w-full pl-10 pr-3 py-2.5 text-sm bg-[#131f3b]/90 border border-white/10 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Email Address <span className="text-rose-400">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        autoComplete="email"
                        value={signupForm.email}
                        onChange={(e) => setSignupForm({ ...signupForm, email: e.target.value })}
                        placeholder="name@email.com"
                        className="w-full pl-10 pr-3 py-2.5 text-sm bg-[#131f3b]/90 border border-white/10 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 transition"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Current Status</label>
                    <select
                      value={signupForm.role}
                      onChange={(e) => setSignupForm({ ...signupForm, role: e.target.value })}
                      className="w-full px-3 py-2.5 text-sm bg-[#131f3b] border border-white/10 rounded-xl text-white focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 transition"
                    >
                      <option value="Student">Student</option>
                      <option value="Fresher">Fresher</option>
                      <option value="Working Professional">Working Professional</option>
                      <option value="Career Switcher">Career Switcher</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Target Role</label>
                    <input
                      type="text"
                      value={signupForm.targetRole}
                      onChange={(e) => setSignupForm({ ...signupForm, targetRole: e.target.value })}
                      placeholder="Software Engineer"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#131f3b]/90 border border-white/10 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Password <span className="text-rose-400">*</span>
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="new-password"
                        value={signupForm.password}
                        onChange={(e) => setSignupForm({ ...signupForm, password: e.target.value })}
                        placeholder="Min 6 chars"
                        className="w-full pl-10 pr-10 py-2.5 text-sm bg-[#131f3b]/90 border border-white/10 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 transition"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-white"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Confirm Password <span className="text-rose-400">*</span>
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        autoComplete="new-password"
                        value={signupForm.confirmPassword}
                        onChange={(e) => setSignupForm({ ...signupForm, confirmPassword: e.target.value })}
                        placeholder="Re-enter password"
                        className="w-full pl-10 pr-10 py-2.5 text-sm bg-[#131f3b]/90 border border-white/10 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 transition"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-white"
                      >
                        {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                </div>

                {signupForm.password && (
                  <div className="space-y-1">
                    <div className="grid grid-cols-4 gap-1">
                      {[1, 2, 3, 4].map((level) => (
                        <div
                          key={level}
                          className={`h-1 rounded-full transition-colors ${
                            pwdStrength.score >= level ? pwdStrength.color : 'bg-slate-700'
                          }`}
                        />
                      ))}
                    </div>
                    <p className={`text-[11px] font-semibold ${pwdStrength.text}`}>
                      Password strength: {pwdStrength.label}
                    </p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-400 hover:to-indigo-500 disabled:opacity-60 text-white font-semibold text-sm shadow-lg shadow-blue-600/25 flex items-center justify-center gap-2 transition active:scale-[0.99] mt-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Creating account...</span>
                    </>
                  ) : (
                    <>
                      <span>Get Started Free</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </main>

      {/* Exact Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-[#050a17]/80 py-4 px-4 text-center text-xs text-slate-400 space-y-1">
        <p>
          <strong className="text-white font-bold">JobTrack</strong> – Your Career Journey, Organized.
        </p>
        <p>© 2026 JobTrack. All rights reserved.</p>
        <p>Made with ❤️ for Students and Job Seekers.</p>
      </footer>

      {/* Google Account Chooser Modal */}
      {googleModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
          <div className="bg-[#12192e] border border-white/15 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden text-white">
            <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-[#0e1427]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                  <GoogleIcon className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">Sign in with Google</h3>
                  <p className="text-[11px] text-slate-400">Choose your Google account to continue to JobTrack</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setGoogleModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {googleError && (
                <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-200 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>{googleError}</span>
                </div>
              )}

              {savedGoogleAccounts.length > 0 && !useNewGoogleForm && (
                <div className="space-y-2.5">
                  {savedGoogleAccounts.map((acc) => (
                    <button
                      key={acc.email}
                      type="button"
                      disabled={googleLoading}
                      onClick={() => completeGoogleSignIn(acc)}
                      className="w-full p-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 flex items-center justify-between gap-3 text-left transition"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-500 text-white font-bold text-xs flex items-center justify-center shrink-0">
                          {acc.name.slice(0, 2).toUpperCase()}
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-white truncate">{acc.name}</p>
                          <p className="text-xs text-slate-400 truncate">{acc.email}</p>
                        </div>
                      </div>
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    </button>
                  ))}

                  <button
                    type="button"
                    onClick={() => setUseNewGoogleForm(true)}
                    className="w-full p-3 rounded-xl border border-dashed border-white/20 hover:border-blue-400/50 text-xs font-semibold text-slate-300 hover:text-white flex items-center justify-center gap-2 transition"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Use another Google account</span>
                  </button>
                </div>
              )}

              {useNewGoogleForm && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    completeGoogleSignIn(googleForm);
                  }}
                  className="space-y-3.5"
                >
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Google Account Name</label>
                    <input
                      type="text"
                      required
                      value={googleForm.name}
                      onChange={(e) => setGoogleForm({ ...googleForm, name: e.target.value })}
                      placeholder="Your full name"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#0b1020] border border-white/10 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Google Email (Gmail)</label>
                    <input
                      type="email"
                      required
                      value={googleForm.email}
                      onChange={(e) => setGoogleForm({ ...googleForm, email: e.target.value })}
                      placeholder="yourname@gmail.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#0b1020] border border-white/10 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-400"
                    />
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-2">
                    {savedGoogleAccounts.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setUseNewGoogleForm(false)}
                        className="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:bg-white/10 transition"
                      >
                        Back
                      </button>
                    )}
                    <button
                      type="submit"
                      disabled={googleLoading}
                      className="px-4 py-2 rounded-xl text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white flex items-center gap-2 transition"
                    >
                      {googleLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <GoogleIcon className="w-3.5 h-3.5" />}
                      <span>Continue with Google</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
