import React from 'react';
import { 
  FileCheck2, 
  BookMarked, 
  HelpCircle, 
  Award, 
  RefreshCw,
  Sparkles
} from 'lucide-react';

export default function WorkflowStepper({ currentTab, onTabChange, activeSkillTitle }) {
  const pipeline = [
    { 
      id: 'assessment', 
      label: 'Stage 1: Diagnostic Assessment', 
      desc: 'Probes prerequisites & initializes Bayesian priors', 
      icon: FileCheck2 
    },
    { 
      id: 'study', 
      label: 'Stage 2: Pedagogical Notes', 
      desc: activeSkillTitle || 'Core intuition, code & common traps', 
      icon: BookMarked 
    },
    { 
      id: 'quiz', 
      label: 'Stage 3: Adaptive Practice', 
      desc: 'Calibrated dynamic difficulty with AI generation', 
      icon: HelpCircle 
    },
  ];

  return (
    <div className="bg-slate-900/70 border border-slate-800/80 rounded-3xl p-6 md:p-7 shadow-xl backdrop-blur-md space-y-5">
      {/* Top Banner Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800/80">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-indigo-400" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Pedagogical Learning Pipeline
            </h3>
            <p className="text-xs text-slate-400">
              Interactive workflow designed for continuous cognitive mastery
            </p>
          </div>
        </div>

        {/* Mastered Loop Indicator Badges */}
        <div className="flex flex-wrap items-center gap-2.5 text-xs">
          <span className="px-3.5 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-semibold flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5" />
            <span>Mastered? ➔ YES: Advance Topic</span>
          </span>
          <span className="px-3.5 py-1.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 font-semibold flex items-center gap-1.5">
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Mastered? ➔ NO: Targeted Revision</span>
          </span>
        </div>
      </div>

      {/* Spacious 3-Step Segmented Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {pipeline.map((step) => {
          const isActive = currentTab === step.id;
          const Icon = step.icon;

          return (
            <button
              key={step.id}
              onClick={() => onTabChange(step.id)}
              className={`p-4 sm:p-5 rounded-2xl border text-left transition-all duration-200 flex items-center gap-4 cursor-pointer group ${
                isActive
                  ? 'bg-gradient-to-r from-indigo-950/60 to-purple-950/40 border-indigo-500 ring-2 ring-indigo-500/20 shadow-lg shadow-indigo-500/10'
                  : 'bg-slate-950/50 border-slate-800/80 hover:bg-slate-850 hover:border-slate-700'
              }`}
            >
              <div
                className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                    : 'bg-slate-800 text-slate-400'
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className={`text-sm font-bold leading-tight ${isActive ? 'text-white' : 'text-slate-200'}`}>
                  {step.label}
                </div>
                <div className="text-xs text-slate-400 truncate mt-1">
                  {step.desc}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
