import React from 'react';
import { 
  Brain, 
  Sparkles, 
  Zap, 
  ShieldCheck, 
  GitBranch, 
  ArrowRight, 
  CheckCircle2, 
  Layers, 
  Target, 
  RefreshCw, 
  Code2, 
  Award,
  ChevronRight,
  TrendingUp,
  Cpu,
  Lock,
  Flame,
  FileCheck2,
  BookOpen
} from 'lucide-react';

export default function HomePage({ onNavigateToAuth, currentUser }) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-indigo-500 selection:text-white">
      {/* 1. TOP NAVBAR */}
      <nav className="border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3.5 cursor-pointer">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-black text-white tracking-tight">
                  CogniLearn AI
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 uppercase tracking-wider">
                  Adaptive 9/10
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">
                Cognitive Tutoring & Dynamic Graph Remediation
              </p>
            </div>
          </div>

          {/* Nav links */}
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-300">
            <a href="#features" className="hover:text-white transition">Features</a>
            <a href="#how-it-works" className="hover:text-white transition">How It Works</a>
            <a href="#simulation" className="hover:text-white transition">Simulation</a>
            <a href="#security" className="hover:text-white transition">Anti-Cheat</a>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            {currentUser ? (
              <button
                onClick={() => onNavigateToAuth('dashboard')}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-sm font-bold transition shadow-lg shadow-indigo-600/25 cursor-pointer flex items-center gap-2"
              >
                <span>Enter Account ({currentUser.userName.split(' ')[0]})</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <>
                <button
                  onClick={() => onNavigateToAuth('login')}
                  className="px-5 py-2.5 rounded-xl border border-slate-700/80 hover:border-slate-600 bg-slate-900/60 hover:bg-slate-800 text-slate-200 text-sm font-semibold transition cursor-pointer"
                >
                  Log In
                </button>
                <button
                  onClick={() => onNavigateToAuth('signup')}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-sm font-bold transition shadow-lg shadow-indigo-600/25 cursor-pointer flex items-center gap-2"
                >
                  <span>Get Started Free</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* 2. HERO SECTION */}
      <section className="relative pt-16 pb-24 md:pt-24 md:pb-32 overflow-hidden border-b border-slate-800/80">
        {/* Glow ambient background */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-tr from-indigo-600/20 via-purple-600/15 to-transparent blur-3xl pointer-events-none rounded-full" />
        
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center relative z-10 space-y-8">
          {/* Pill Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold backdrop-blur-md shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>AI-Powered Adaptive Learning System • 9/10 Complexity</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.1]">
            A Learning Platform That <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-300 to-pink-400">
              Dynamically Changes What You Study
            </span>
          </h1>

          {/* Subtitle */}
          <p className="max-w-3xl mx-auto text-base sm:text-lg md:text-xl text-slate-300 leading-relaxed font-normal">
            No two brains learn the same way. When a student gets 3 questions wrong on recursion, CogniLearn AI pinpoints the root prerequisite weakness, generates easier scaffolded problems, tracks improvement, and scales difficulty automatically.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={() => onNavigateToAuth('signup')}
              className="w-full sm:w-auto py-4 px-8 rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-base flex items-center justify-center gap-3 transition-all duration-200 shadow-xl shadow-indigo-600/30 hover:shadow-indigo-600/50 hover:-translate-y-0.5 cursor-pointer"
            >
              <span>Create Student Account</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <button
              onClick={() => onNavigateToAuth('login')}
              className="w-full sm:w-auto py-4 px-8 rounded-2xl bg-slate-900/80 hover:bg-slate-850 border border-slate-700/80 hover:border-slate-600 text-slate-200 font-semibold text-base flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <span>Sign In to Your Dashboard</span>
            </button>
          </div>

          {/* Social Proof / Metrics Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-12 max-w-4xl mx-auto">
            <div className="p-4 bg-slate-900/60 border border-slate-800/80 rounded-2xl text-center">
              <div className="text-2xl sm:text-3xl font-extrabold font-mono text-indigo-400">9/10</div>
              <div className="text-xs text-slate-400 mt-1">Algorithmic Depth</div>
            </div>
            <div className="p-4 bg-slate-900/60 border border-slate-800/80 rounded-2xl text-center">
              <div className="text-2xl sm:text-3xl font-extrabold font-mono text-purple-400">P(L) BKT</div>
              <div className="text-xs text-slate-400 mt-1">Bayesian Knowledge Trace</div>
            </div>
            <div className="p-4 bg-slate-900/60 border border-slate-800/80 rounded-2xl text-center">
              <div className="text-2xl sm:text-3xl font-extrabold font-mono text-emerald-400">100%</div>
              <div className="text-xs text-slate-400 mt-1">Anti-Cheat Telemetry</div>
            </div>
            <div className="p-4 bg-slate-900/60 border border-slate-800/80 rounded-2xl text-center">
              <div className="text-2xl sm:text-3xl font-extrabold font-mono text-pink-400">Real-Time</div>
              <div className="text-xs text-slate-400 mt-1">AI Problem Synthesis</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE SIMULATION: RECURSION WEAKNESS ADAPTATION */}
      <section id="simulation" className="py-20 border-b border-slate-800/80 bg-slate-950/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-400">
              Live Core Scenario Demonstration
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              See the Adaptive Loop in Action
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              Here is exactly how the system reacts when a student hits a roadblock with Recursion.
            </p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Step 1: Weakness Detected */}
              <div className="p-5 rounded-2xl bg-rose-950/20 border border-rose-900/40 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center font-bold">
                  1
                </div>
                <h3 className="text-sm font-bold text-rose-200">3 Questions Wrong on Recursion</h3>
                <p className="text-xs text-rose-300/80 leading-relaxed">
                  Student fails 3 consecutive recursive trace problems. Bayesian mastery drops to 18%.
                </p>
                <div className="p-2.5 bg-slate-950/60 rounded-xl text-[11px] font-mono text-rose-400 border border-rose-950">
                  ⚠️ Weakness Triggered: Level 6 ➔ Level 2
                </div>
              </div>

              {/* Step 2: Prerequisite Backtracking & Scaffolded Synthesis */}
              <div className="p-5 rounded-2xl bg-amber-950/20 border border-amber-900/40 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
                  2
                </div>
                <h3 className="text-sm font-bold text-amber-200">DAG Prerequisite Isolation</h3>
                <p className="text-xs text-amber-300/80 leading-relaxed">
                  System backtracks Directed Acyclic Graph to root gap: <em>Recursion Base Cases & Call Stack</em>. Synthesizes easier scaffolded problem.
                </p>
                <div className="p-2.5 bg-slate-950/60 rounded-xl text-[11px] font-mono text-amber-400 border border-amber-950">
                  🎯 AI Generated: Base Case Identification
                </div>
              </div>

              {/* Step 3: Mastery Recovery & Auto Level-Up */}
              <div className="p-5 rounded-2xl bg-emerald-950/20 border border-emerald-900/40 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
                  3
                </div>
                <h3 className="text-sm font-bold text-emerald-200">Improvement & Auto Difficulty Scale</h3>
                <p className="text-xs text-emerald-300/80 leading-relaxed">
                  Student solves scaffolded problem correctly twice. Mastery updates to 82%. System automatically scales difficulty back up to Level 7.
                </p>
                <div className="p-2.5 bg-slate-950/60 rounded-xl text-[11px] font-mono text-emerald-400 border border-emerald-950">
                  🏆 Mastered: Unlocking Divide & Conquer
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. THE COMPLETE WORKFLOW (From Your Diagram) */}
      <section id="how-it-works" className="py-20 border-b border-slate-800/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-purple-400">
              Architectural Workflow
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              The Pedagogical Pipeline
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              Every student progresses through a closed-loop adaptive cycle designed for guaranteed mastery.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800/80 space-y-2.5">
              <div className="w-9 h-9 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 font-bold text-sm">
                1
              </div>
              <h4 className="text-sm font-bold text-white">Student Login & Course Track</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Choose between Data Structures & Algorithms, Python Foundations, or custom tracks.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800/80 space-y-2.5">
              <div className="w-9 h-9 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 font-bold text-sm">
                2
              </div>
              <h4 className="text-sm font-bold text-white">Initial Assessment</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Diagnostic questions establish initial Bayesian priors across concept nodes.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800/80 space-y-2.5">
              <div className="w-9 h-9 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 font-bold text-sm">
                3
              </div>
              <h4 className="text-sm font-bold text-white">Knowledge Profile & Weak Topics</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Generates a personalized learning roadmap prioritizing identified weak topics first.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800/80 space-y-2.5">
              <div className="w-9 h-9 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 font-bold text-sm">
                4
              </div>
              <h4 className="text-sm font-bold text-white">Study Content & Mental Models</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Interactive conceptual summaries, reference code, and common trap warnings.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800/80 space-y-2.5">
              <div className="w-9 h-9 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-purple-400 font-bold text-sm">
                5
              </div>
              <h4 className="text-sm font-bold text-white">Adaptive Practice Quiz</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Dynamic problems calibrated to your exact Zone of Proximal Development (ZPD).
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-purple-600/20 border border-purple-500/30 space-y-2.5">
              <div className="w-9 h-9 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-purple-400 font-bold text-sm">
                6
              </div>
              <h4 className="text-sm font-bold text-white">Analyze Performance & Telemetry</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Evaluates response accuracy, timing, tab-switch counts, and clipboard integrity.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 space-y-2.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-sm">
                7
              </div>
              <h4 className="text-sm font-bold text-white">Mastered? ➔ YES</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Mastery $\ge$ 75%: System recommends next curriculum topic and updates knowledge DAG.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-amber-950/20 border border-amber-500/30 space-y-2.5">
              <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-sm">
                8
              </div>
              <h4 className="text-sm font-bold text-white">Mastered? ➔ NO</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Mastery &lt; 75%: Triggers targeted revision notes and scaffolded easier practice.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CORE SYSTEM FEATURES (9/10 COMPLEXITY) */}
      <section id="features" className="py-20 border-b border-slate-800/80 bg-slate-950/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400">
              Under The Hood
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Built for True 9/10 Engineering Depth
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800/80 space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                <GitBranch className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">Knowledge & Skill Graph (DAG)</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Concepts are modeled as dependencies. A student cannot effectively master Divide & Conquer without first having concrete mastery over Recursion Base Cases and Call Stack frames.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800/80 space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-purple-400">
                <Brain className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">Bayesian Knowledge Tracing (BKT)</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Uses rigorous mathematical probabilistic modeling ($P(L_0)$, $P(T)$, $P(G)$, $P(S)$) to calculate genuine mastery probability instead of simple superficial percentages.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800/80 space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-pink-600/20 border border-pink-500/30 flex items-center justify-center text-pink-400">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">Real-Time AI Question Generation</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Google Gemini API generates targeted practice questions on the fly, with strict Zod schema validation, progressive hints, code starter snippets, and detailed explanations.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800/80 space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-600/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">Behavioral Anti-Cheating Shield</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Continuous browser event monitoring for focus loss (`visibilitychange`), external clipboard pastes (&gt;30 chars), and inhuman response times to guarantee assessment integrity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. BOTTOM CALL TO ACTION */}
      <section className="py-20 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Ready to Experience True Adaptive Learning?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
            Click below to create an account or sign in to enter the adaptive cognitive platform.
          </p>

          <div className="pt-2">
            <button
              onClick={() => onNavigateToAuth('signup')}
              className="py-4 px-10 rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-base inline-flex items-center gap-3 transition shadow-xl shadow-indigo-600/30 hover:-translate-y-0.5 cursor-pointer"
            >
              <span>Create Your Student Account</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* 7. FOOTER */}
      <footer className="border-t border-slate-800/80 bg-slate-950 py-8 text-center text-xs text-slate-500">
        <p className="font-semibold text-slate-400">
          CogniLearn AI • AI-Based Adaptive Learning Platform (Difficulty: 9/10)
        </p>
        <p className="mt-1">
          Designed with React, Express, MongoDB, Bayesian Knowledge Tracing & Anti-Cheat Telemetry
        </p>
      </footer>
    </div>
  );
}
