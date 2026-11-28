import React, { useState } from 'react';
import { 
  Brain, 
  ArrowLeft, 
  User, 
  Mail, 
  Lock, 
  BookOpen, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  LogIn, 
  UserPlus,
  RefreshCw
} from 'lucide-react';
import { ApiService } from '../services/api';

export default function AuthPage({ initialMode = 'signup', onBackToHome, onAuthSuccess }) {
  const [mode, setMode] = useState(initialMode); // 'login' | 'signup'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('dsa_core');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  const courses = [
    {
      id: 'dsa_core',
      title: 'Data Structures & Algorithms: Recursion to DP',
      category: 'Computer Science',
      desc: 'Call Stacks, Base Cases, Tree Recursion, Divide & Conquer, and Dynamic Programming.',
    },
    {
      id: 'python_foundations',
      title: 'Python Core & Algorithmic Foundations',
      category: 'Software Engineering',
      desc: 'Memory models, variable scope, recursion, and algorithm efficiency.',
    },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage(null);

    const finalName = mode === 'signup' ? name.trim() || 'Alex Rivera' : 'Alex Rivera';
    const finalEmail = email.trim() || 'student@university.edu';
    const courseObj = courses.find((c) => c.id === selectedCourse);

    try {
      let response;
      if (mode === 'signup') {
        response = await ApiService.register({
          name: finalName,
          email: finalEmail,
          courseId: selectedCourse,
          courseTitle: courseObj?.title,
        });
      } else {
        response = await ApiService.login({
          email: finalEmail,
        });
      }

      const userProfile = {
        userId: response?.data?.userId || finalName.toLowerCase().replace(/\s+/g, '_'),
        userName: response?.data?.userName || finalName,
        email: response?.data?.email || finalEmail,
        courseId: response?.data?.courseId || selectedCourse,
        courseTitle: response?.data?.courseTitle || courseObj?.title || 'Data Structures & Algorithms: Recursion to DP',
      };

      // Enter the student account immediately!
      if (onAuthSuccess) {
        onAuthSuccess(userProfile);
      }
    } catch (err) {
      console.warn('Auth error:', err);
      // Fallback: still enter account gracefully so user is never blocked
      const fallbackProfile = {
        userId: finalName.toLowerCase().replace(/\s+/g, '_'),
        userName: finalName,
        email: finalEmail,
        courseId: selectedCourse,
        courseTitle: courseObj?.title || 'Data Structures & Algorithms: Recursion to DP',
      };
      if (onAuthSuccess) {
        onAuthSuccess(fallbackProfile);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setLoading(true);
    const demoProfile = {
      userId: 'demo_student_1',
      userName: 'Alex Rivera (Demo Student)',
      email: 'alex.rivera@example.com',
      courseId: 'dsa_core',
      courseTitle: 'Data Structures & Algorithms: Recursion to DP',
    };

    try {
      await ApiService.login({ email: 'alex.rivera@example.com' });
    } catch (e) {
      // ignore
    }

    // Enter immediately!
    if (onAuthSuccess) {
      onAuthSuccess(demoProfile);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 selection:bg-indigo-500 selection:text-white relative">
      {/* Background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-tr from-indigo-600/20 via-purple-600/10 to-transparent blur-3xl pointer-events-none rounded-full" />

      {/* Back to Home Button */}
      <div className="max-w-md w-full mx-auto mb-6 relative z-10">
        <button
          onClick={onBackToHome}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition px-3.5 py-2 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home Page</span>
        </button>
      </div>

      <div className="max-w-md w-full mx-auto relative z-10">
        {/* Header Branding */}
        <div className="text-center mb-8 space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-600 mx-auto flex items-center justify-center shadow-lg shadow-indigo-500/25 mb-3">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {mode === 'signup' ? 'Create Student Profile' : 'Welcome Back'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            {mode === 'signup'
              ? 'Enter your account details to access the adaptive learning portal'
              : 'Sign in to enter your student dashboard and learning graph'}
          </p>
        </div>

        {/* Auth Card */}
        <div className="bg-slate-900/80 border border-slate-800/90 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-md space-y-6">
          {/* Tab Switcher */}
          <div className="grid grid-cols-2 p-1.5 bg-slate-950 rounded-2xl border border-slate-800 text-xs font-bold">
            <button
              type="button"
              onClick={() => { setMode('signup'); setErrorMessage(null); }}
              className={`py-2.5 rounded-xl transition flex items-center justify-center gap-2 cursor-pointer ${
                mode === 'signup'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <UserPlus className="w-4 h-4" />
              <span>Sign Up</span>
            </button>

            <button
              type="button"
              onClick={() => { setMode('login'); setErrorMessage(null); }}
              className={`py-2.5 rounded-xl transition flex items-center justify-center gap-2 cursor-pointer ${
                mode === 'login'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <LogIn className="w-4 h-4" />
              <span>Log In</span>
            </button>
          </div>

          {errorMessage && (
            <div className="p-3 bg-rose-950/40 border border-rose-900/50 rounded-xl text-rose-300 text-xs">
              {errorMessage}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Alex Rivera"
                    required={mode === 'signup'}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
                  />
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@university.edu"
                  required
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  required
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
                />
              </div>
            </div>

            {mode === 'signup' && (
              <div className="space-y-2 pt-1">
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Select Initial Course
                </label>
                <div className="space-y-2">
                  {courses.map((course) => {
                    const isSelected = selectedCourse === course.id;
                    return (
                      <div
                        key={course.id}
                        onClick={() => setSelectedCourse(course.id)}
                        className={`p-3 rounded-xl border text-left cursor-pointer transition ${
                          isSelected
                            ? 'border-indigo-500 bg-indigo-950/40 ring-1 ring-indigo-500/30'
                            : 'border-slate-800 bg-slate-950/40 hover:bg-slate-800/40'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-0.5">
                          <span className="text-xs font-bold text-white">{course.title}</span>
                          {isSelected && <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0" />}
                        </div>
                        <p className="text-[11px] text-slate-400 line-clamp-1">{course.desc}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-sm flex items-center justify-center gap-2 transition shadow-xl shadow-indigo-600/25 cursor-pointer disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Entering Account...</span>
                  </>
                ) : (
                  <>
                    <span>{mode === 'signup' ? 'Create Account & Enter Portal' : 'Sign In & Enter Portal'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>

          {/* 1-Click Demo Login */}
          <div className="pt-2 border-t border-slate-800/80">
            <button
              type="button"
              disabled={loading}
              onClick={handleDemoLogin}
              className="w-full py-3 px-4 rounded-xl bg-slate-950 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 text-slate-300 text-xs font-semibold flex items-center justify-center gap-2 transition cursor-pointer disabled:opacity-70"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Instant 1-Click Access as Alex Rivera</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
