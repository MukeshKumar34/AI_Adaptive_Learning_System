import React from 'react';
import { 
  Brain, 
  Sparkles, 
  Zap, 
  ShieldCheck, 
  GitBranch, 
  ArrowRight, 
  CheckCircle2, 
  Cpu, 
  Layers, 
  Target, 
  RefreshCw 
} from 'lucide-react';

export default function LandingHero({ onGetStarted, onExploreDemo }) {
  return (
    <section id="overview" className="relative py-12 md:py-20 overflow-hidden border-b border-slate-800/80">
      {/* Background ambient lighting glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-tr from-indigo-600/15 via-purple-600/10 to-transparent blur-3xl pointer-events-none rounded-full" />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center relative z-10 space-y-6">
        {/* Top Feature Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold backdrop-blur-md shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>Difficulty 9/10 • Bayesian Cognitive Modeling & Dynamic Graph Traversal</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight md:leading-[1.15]">
          A Learning Platform That <br className="hidden sm:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-300 to-pink-400">
            Dynamically Adapts to Your Brain
          </span>
        </h1>

        {/* Hero Subtitle */}
        <p className="max-w-3xl mx-auto text-sm sm:text-base md:text-lg text-slate-300 leading-relaxed font-normal">
          Traditional platforms serve static quizzes in a fixed line. <strong>CogniLearn AI</strong> continuously computes your hidden cognitive mastery state. When you struggle with <strong>Recursion</strong>, the engine identifies missing prerequisites, steps down difficulty, synthesizes scaffolded problems, and automatically increases challenge as you improve.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
          <button
            onClick={onGetStarted}
            className="w-full sm:w-auto py-4 px-8 rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-sm flex items-center justify-center gap-3 transition-all duration-200 shadow-xl shadow-indigo-600/25 hover:shadow-indigo-600/40 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <span>Get Started / Sign In Below</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={onExploreDemo}
            className="w-full sm:w-auto py-4 px-8 rounded-2xl bg-slate-900/80 hover:bg-slate-850 border border-slate-700/80 text-slate-200 font-semibold text-sm flex items-center justify-center gap-2 transition hover:border-slate-600 cursor-pointer"
          >
            <Zap className="w-4 h-4 text-amber-400" />
            <span>Launch Live Interactive Demo</span>
          </button>
        </div>

        {/* 3 Value Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-10 text-left">
          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-sm space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <Brain className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-white">Bayesian Knowledge Tracing (BKT)</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Calculates latent mastery probability $P(L_t)$, separating true conceptual comprehension from lucky guesses and accidental slips.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-sm space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-purple-400">
              <GitBranch className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-white">Prerequisite DAG Remediation</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              3 wrong answers on recursion? System detects Call Stack or Base Case gaps, adapts difficulty, and serves scaffolded mental models.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-sm space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-600/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-white">Behavioral Anti-Cheating</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Non-intrusive browser telemetry tracks tab switching, clipboard text paste insertion, and keystroke cadence anomalies in real time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
