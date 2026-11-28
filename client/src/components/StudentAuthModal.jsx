import React, { useState } from 'react';
import { User, BookOpen, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';

export default function StudentAuthModal({ onComplete, defaultUser = 'Alex', defaultCourse = 'dsa_core' }) {
  const [userName, setUserName] = useState(defaultUser);
  const [selectedCourse, setSelectedCourse] = useState(defaultCourse);

  const courses = [
    {
      id: 'dsa_core',
      title: 'Data Structures & Algorithms: Recursion to DP',
      category: 'Computer Science',
      difficulty: 'Intermediate / Advanced',
      topicsCount: 8,
      description: 'Master call stack dynamics, base cases, binary tree recursion, divide & conquer, and dynamic programming.',
    },
    {
      id: 'python_foundations',
      title: 'Python Core & Algorithmic Foundations',
      category: 'Software Engineering',
      difficulty: 'Beginner / Intermediate',
      topicsCount: 6,
      description: 'Understand memory models, lexical closures, time complexity, and recursion in Python.',
    },
  ];

  const handleStart = (e) => {
    e.preventDefault();
    if (!userName.trim()) return;
    onComplete({
      userId: userName.toLowerCase().replace(/\s+/g, '_'),
      userName,
      courseId: selectedCourse,
      courseTitle: courses.find((c) => c.id === selectedCourse)?.title,
    });
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 md:p-8 max-w-2xl mx-auto shadow-2xl backdrop-blur">
      <div className="text-center mb-6">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 mx-auto flex items-center justify-center mb-3 shadow-lg shadow-indigo-500/20">
          <User className="w-6 h-6 text-white" />
        </div>
        <h2 className="text-xl font-bold text-white tracking-tight">Step 1 & 2: Student Login & Select Course</h2>
        <p className="text-xs text-slate-400 mt-1">
          Begin by establishing your identity and choosing your learning curriculum.
        </p>
      </div>

      <form onSubmit={handleStart} className="space-y-5">
        {/* Student Name */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
            Student Name or ID
          </label>
          <div className="relative">
            <input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="e.g. Alex Rivera"
              required
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
            />
          </div>
        </div>

        {/* Select Course */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
            Select Course Track
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {courses.map((course) => {
              const isSelected = selectedCourse === course.id;
              return (
                <div
                  key={course.id}
                  onClick={() => setSelectedCourse(course.id)}
                  className={`p-4 rounded-2xl border text-left cursor-pointer transition relative ${
                    isSelected
                      ? 'border-indigo-500 bg-indigo-950/40 ring-2 ring-indigo-500/30'
                      : 'border-slate-800 bg-slate-950/40 hover:bg-slate-800/40'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <span className="text-[11px] font-mono text-indigo-400 font-semibold uppercase">
                      {course.category}
                    </span>
                    {isSelected && <CheckCircle2 className="w-4 h-4 text-indigo-400" />}
                  </div>
                  <h4 className="text-xs font-bold text-white mb-1.5">{course.title}</h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed mb-3">{course.description}</p>
                  <div className="flex items-center justify-between text-[10px] text-slate-500 border-t border-slate-800/60 pt-2">
                    <span>{course.topicsCount} Key Topics</span>
                    <span>{course.difficulty}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full py-3 px-6 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold text-xs flex items-center justify-center gap-2 transition shadow-lg shadow-indigo-600/30"
        >
          <span>Continue to Initial Diagnostic Assessment</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}

