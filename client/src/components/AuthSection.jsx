import React, { useState } from 'react';
import { 
  User, 
  Mail, 
  BookOpen, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  LogIn, 
  UserPlus,
  ShieldCheck
} from 'lucide-react';

export default function AuthSection({ currentUser, onAuthSuccess }) {
  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [userName, setUserName] = useState(currentUser?.userName || 'Alex Rivera');
  const [email, setEmail] = useState('alex.rivera@example.com');
  const [selectedCourse, setSelectedCourse] = useState(currentUser?.courseId || 'dsa_core');

  const courses = [
    {
      id: 'dsa_core',
      title: 'Data Structures & Algorithms: Recursion to DP',
      category: 'Computer Science',
      difficulty: 'Intermediate / Advanced',
      topicsCount: 8,
      desc: 'Master Call Stack mechanics, Base Cases, Trees, Divide & Conquer, and Dynamic Programming.',
    },
    {
      id: 'python_foundations',
      title: 'Python Core & Algorithmic Foundations',
      category: 'Software Engineering',
      difficulty: 'Beginner / Intermediate',
      topicsCount: 6,
      desc: 'Understand memory models, scopes, list comprehensions, and algorithmic complexity.',
    },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!userName.trim()) return;

    const courseObj = courses.find((c) => c.id === selectedCourse);
    onAuthSuccess({
      userId: userName.toLowerCase().replace(/\s+/g, '_'),
      userName: userName.trim(),
      email: email.trim(),
      courseId: selectedCourse,
      courseTitle: courseObj?.title || 'Data Structures & Algorithms',
    });
  };

  const handleQuickDemo = () => {
    onAuthSuccess({
      userId: 'demo_student_1',
      userName: 'Alex Rivera',
      email: 'alex.rivera@example.com',
      courseId: 'dsa_core',
      courseTitle: 'Data Structures & Algorithms: Recursion to DP',
    });
  };

  return (
    <section id="auth-section" className="py-12 border-b border-slate-800/80 bg-slate-950/40 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-xl mx-auto mb-8 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 text-xs font-semibold border border-indigo-500/20">
            <User className="w-3.5 h-3.5" />
            <span>Step 1: Student Authentication & Course Enrollment</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Sign In or Create Your Student Profile
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Establish your identity to track your persistent Bayesian Knowledge Trace and anti-cheat audit log.
          </p>
        </div>

        {/* Card Container */}
        <div className="bg-slate-900/80 border border-slate-800/90 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-md max-w-2xl mx-auto space-y-6">
          {/* Mode Switcher Tabs */}
          <div className="grid grid-cols-2 p-1.5 bg-slate-950/80 rounded-2xl border border-slate-800 text-xs font-bold">
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`py-2.5 rounded-xl transition flex items-center justify-center gap-2 cursor-pointer ${
                mode === 'login'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <LogIn className="w-4 h-4" />
              <span>Existing Student Sign In</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('signup')}
              className={`py-2.5 rounded-xl transition flex items-center justify-center gap-2 cursor-pointer ${
                mode === 'signup'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <UserPlus className="w-4 h-4" />
              <span>Create New Student Profile</span>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name Input */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                Student Full Name
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="e.g. Alex Rivera"
                  required
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
                />
              </div>
            </div>

            {/* Email Input */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                Student Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. student@university.edu"
                  required
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
                />
              </div>
            </div>

            {/* Course Track Selector */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                Enrolled Curriculum Track
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {courses.map((course) => {
                  const isSelected = selectedCourse === course.id;
                  return (
                    <div
                      key={course.id}
                      onClick={() => setSelectedCourse(course.id)}
                      className={`p-4 rounded-2xl border text-left cursor-pointer transition relative ${
                        isSelected
                          ? 'border-indigo-500 bg-indigo-950/40 ring-2 ring-indigo-500/20'
                          : 'border-slate-800 bg-slate-950/40 hover:bg-slate-800/40'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-1.5">
                        <span className="text-[10px] font-mono text-indigo-400 font-bold uppercase">
                          {course.category}
                        </span>
                        {isSelected && <CheckCircle2 className="w-4 h-4 text-indigo-400" />}
                      </div>
                      <h4 className="text-xs font-bold text-white mb-1">{course.title}</h4>
                      <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                        {course.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Submit Action Buttons */}
            <div className="space-y-2.5 pt-2">
              <button
                type="submit"
                className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-sm flex items-center justify-center gap-3 transition shadow-xl shadow-indigo-600/25 cursor-pointer"
              >
                <span>{mode === 'login' ? 'Sign In & Launch Adaptive Workspace' : 'Register Profile & Begin Learning'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleQuickDemo}
                className="w-full py-3 px-4 rounded-xl bg-slate-950 hover:bg-slate-850 border border-slate-800 text-slate-300 text-xs font-semibold flex items-center justify-center gap-2 transition hover:text-white cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Instant 1-Click Access as Demo Student (Alex Rivera)</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
