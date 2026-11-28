import React, { useEffect, useState } from 'react';
import { 
  Award, 
  Target, 
  ShieldCheck, 
  BookOpen, 
  RefreshCw,
  TrendingUp,
  BrainCircuit
} from 'lucide-react';
import { ApiService } from '../services/api';

export default function StudentDashboard({ refreshTrigger }) {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAnalytics();
  }, [refreshTrigger]);

  const loadAnalytics = async () => {
    try {
      const res = await ApiService.getAnalytics('demo_student_1');
      if (res.success) {
        setAnalytics(res.data);
      }
    } catch (err) {
      console.warn('Analytics fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading || !analytics) {
    return (
      <div className="bg-slate-900/60 border border-slate-800/80 rounded-3xl p-8 text-center text-slate-400 text-xs">
        <RefreshCw className="w-5 h-5 mx-auto animate-spin mb-2" />
        <span>Updating student analytics...</span>
      </div>
    );
  }

  return (
    <div className="bg-slate-900/70 border border-slate-800/80 rounded-3xl p-6 md:p-7 shadow-xl backdrop-blur-md space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-800/80">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center">
            <BrainCircuit className="w-5 h-5 text-purple-400" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Cognitive Analytics</h3>
            <p className="text-xs text-slate-400">Bayesian Knowledge Trace & Accuracy</p>
          </div>
        </div>

        <span className="text-xs font-mono font-bold text-slate-300 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800">
          ID: {analytics.userId}
        </span>
      </div>

      {/* 2x2 Clean Metrics Grid */}
      <div className="grid grid-cols-2 gap-3.5">
        <div className="p-4 bg-slate-950/60 border border-slate-800/80 rounded-2xl space-y-1">
          <div className="flex items-center gap-1.5 text-slate-400 text-xs font-medium">
            <BookOpen className="w-3.5 h-3.5 text-blue-400" />
            <span>Solved</span>
          </div>
          <div className="text-2xl font-black font-mono text-white">
            {analytics.totalAttempts}
          </div>
        </div>

        <div className="p-4 bg-slate-950/60 border border-slate-800/80 rounded-2xl space-y-1">
          <div className="flex items-center gap-1.5 text-slate-400 text-xs font-medium">
            <Award className="w-3.5 h-3.5 text-emerald-400" />
            <span>Accuracy</span>
          </div>
          <div className="text-2xl font-black font-mono text-emerald-300">
            {analytics.accuracyRate}%
          </div>
        </div>

        <div className="p-4 bg-slate-950/60 border border-slate-800/80 rounded-2xl space-y-1">
          <div className="flex items-center gap-1.5 text-slate-400 text-xs font-medium">
            <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
            <span>Integrity</span>
          </div>
          <div className="text-2xl font-black font-mono text-indigo-300">
            {analytics.integrityScore}/100
          </div>
        </div>

        <div className="p-4 bg-slate-950/60 border border-slate-800/80 rounded-2xl space-y-1">
          <div className="flex items-center gap-1.5 text-slate-400 text-xs font-medium">
            <Target className="w-3.5 h-3.5 text-purple-400" />
            <span>Goal</span>
          </div>
          <div className="text-xs font-bold text-purple-200 mt-1 truncate">
            Recursion & Trees
          </div>
        </div>
      </div>

      {/* Mastery Distribution List */}
      <div className="space-y-3">
        <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
          Topic Mastery Estimations
        </h4>

        <div className="space-y-2.5 max-h-52 overflow-y-auto pr-1">
          {analytics.masteryBreakdown && analytics.masteryBreakdown.length > 0 ? (
            analytics.masteryBreakdown.map((item) => (
              <div
                key={item.skillId}
                className="p-3.5 bg-slate-950/50 border border-slate-800/60 rounded-xl flex items-center justify-between text-xs"
              >
                <div className="min-w-0 pr-3">
                  <span className="font-semibold text-slate-200 block truncate capitalize">
                    {item.skillId.replace(/_/g, ' ')}
                  </span>
                  <span className="text-[11px] text-slate-400">
                    Difficulty Lvl {item.currentDifficulty}
                  </span>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <div className="w-24 bg-slate-850 rounded-full h-2 overflow-hidden">
                    <div
                      className={`h-full ${
                        item.masteryScore >= 75
                          ? 'bg-emerald-500'
                          : item.isRemediating
                          ? 'bg-amber-500'
                          : 'bg-indigo-500'
                      }`}
                      style={{ width: `${Math.min(100, Math.max(8, item.masteryScore))}%` }}
                    />
                  </div>
                  <span className="font-mono font-bold text-slate-300 w-9 text-right">
                    {item.masteryScore}%
                  </span>
                </div>
              </div>
            ))
          ) : (
            <p className="text-xs text-slate-500 text-center py-4">
              Solve practice problems to calibrate your real-time mastery profile.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
