import React from 'react';
import { 
  GitBranch, 
  CheckCircle2, 
  Lock, 
  Flame, 
  RefreshCw, 
  ChevronRight,
  BookOpen
} from 'lucide-react';

export default function SkillGraphView({ graphData, activeSkillId, onSelectSkill }) {
  if (!graphData || !graphData.nodes || graphData.nodes.length === 0) {
    return (
      <div className="p-10 text-center text-slate-400 bg-slate-900/60 border border-slate-800/80 rounded-3xl">
        <RefreshCw className="w-6 h-6 mx-auto animate-spin mb-3" />
        <span className="text-sm">Loading Curriculum Knowledge Graph...</span>
      </div>
    );
  }

  const getStatusBadge = (status) => {
    switch (status) {
      case 'mastered':
        return { label: 'Mastered', style: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' };
      case 'remediating':
        return { label: 'Remediation', style: 'bg-amber-500/10 text-amber-400 border-amber-500/20 animate-pulse' };
      case 'active':
        return { label: 'In Progress', style: 'bg-indigo-500/10 text-indigo-300 border-indigo-500/20' };
      default:
        return { label: 'Locked', style: 'bg-slate-800/60 text-slate-500 border-slate-700/50' };
    }
  };

  return (
    <div className="bg-slate-900/70 border border-slate-800/80 rounded-3xl p-6 md:p-7 shadow-xl backdrop-blur-md space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-800/80">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center">
            <GitBranch className="w-5 h-5 text-indigo-400" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Curriculum Knowledge Graph</h3>
            <p className="text-xs text-slate-400">Select any topic to switch your study notes</p>
          </div>
        </div>

        <span className="text-xs font-mono font-bold text-indigo-300 bg-indigo-500/10 px-3 py-1.5 rounded-xl border border-indigo-500/20">
          {graphData.nodes.length} Concepts
        </span>
      </div>

      {/* Nodes List */}
      <div className="space-y-3 max-h-[580px] overflow-y-auto pr-1">
        {graphData.nodes.map((node) => {
          const { skillId, title, masteryScore = 0, status, currentDifficulty, baseDifficulty } = node.data;
          const isSelected = activeSkillId === skillId;
          const isLocked = status === 'locked';
          const badge = getStatusBadge(status);

          return (
            <div
              key={skillId}
              onClick={() => !isLocked && onSelectSkill(skillId)}
              className={`p-4 md:p-5 rounded-2xl border transition-all duration-200 flex flex-col gap-3 ${
                isSelected
                  ? 'bg-gradient-to-r from-indigo-950/60 to-slate-900 border-indigo-500 ring-2 ring-indigo-500/25 shadow-lg shadow-indigo-500/10'
                  : isLocked
                  ? 'bg-slate-950/30 border-slate-800/40 text-slate-500 cursor-not-allowed opacity-50'
                  : 'bg-slate-950/60 border-slate-800/80 hover:bg-slate-850 hover:border-slate-700 cursor-pointer'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <span className={`text-sm font-bold block truncate ${isSelected ? 'text-white' : 'text-slate-200'}`}>
                    {title}
                  </span>
                  <div className="flex items-center gap-2.5 text-xs text-slate-400 mt-1">
                    <span>Difficulty: Lvl {currentDifficulty || baseDifficulty}</span>
                    <span>•</span>
                    <span className="font-mono text-slate-300">{masteryScore}% mastery</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${badge.style}`}>
                    {badge.label}
                  </span>
                  {isSelected && <ChevronRight className="w-4 h-4 text-indigo-400" />}
                </div>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-slate-850 rounded-full h-2 overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 ${
                    status === 'mastered'
                      ? 'bg-emerald-500'
                      : status === 'remediating'
                      ? 'bg-amber-500'
                      : 'bg-indigo-500'
                  }`}
                  style={{ width: `${Math.min(100, Math.max(6, masteryScore))}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
