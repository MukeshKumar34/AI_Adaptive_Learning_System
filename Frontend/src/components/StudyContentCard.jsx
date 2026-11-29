import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  Code2, 
  ArrowRight, 
  Copy, 
  Check, 
  Brain,
  Lightbulb
} from 'lucide-react';
import { ApiService } from '../services/api';

export default function StudyContentCard({ skillId, onStartQuiz, isRevision = false }) {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    loadContent();
  }, [skillId]);

  const loadContent = async () => {
    setLoading(true);
    try {
      const res = await ApiService.getStudyContent(skillId);
      if (res.success) {
        setContent(res.data);
      }
    } catch (err) {
      console.warn('Failed loading study content:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCopyCode = () => {
    if (!content?.codeSnippet) return;
    navigator.clipboard.writeText(content.codeSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="bg-slate-900/60 border border-slate-800/80 rounded-3xl p-16 text-center shadow-xl backdrop-blur-md">
        <Brain className="w-12 h-12 mx-auto text-indigo-400 animate-spin mb-5" />
        <h3 className="text-lg font-bold text-white tracking-tight">Synthesizing Pedagogical Study Notes...</h3>
        <p className="text-sm text-slate-400 mt-2 max-w-md mx-auto leading-relaxed">
          Generating intuitive mental models, reference code, and key invariants for this topic.
        </p>
      </div>
    );
  }

  if (!content) return null;

  return (
    <div className="bg-slate-900/70 border border-slate-800/80 rounded-3xl p-8 md:p-10 shadow-2xl backdrop-blur-md space-y-8">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800/80">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono uppercase tracking-wider text-indigo-400 font-bold">
              Pedagogical Study Guide
            </span>
            {isRevision && (
              <span className="px-3 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 uppercase tracking-wider">
                Targeted Revision Mode
              </span>
            )}
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-snug">
            {content.title}
          </h2>
        </div>

        <span className="self-start sm:self-center px-4 py-2 rounded-xl text-xs font-bold bg-slate-950 border border-slate-800 text-slate-300">
          Topic: {content.skillId}
        </span>
      </div>

      {/* Overview Summary */}
      <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
        {content.summary}
      </p>

      {/* Mental Model Callout */}
      <div className="p-6 md:p-7 bg-gradient-to-r from-indigo-950/40 via-purple-950/20 to-slate-900/60 border border-indigo-900/40 rounded-3xl relative overflow-hidden space-y-2">
        <div className="flex items-center gap-2.5 text-indigo-300 text-xs font-bold uppercase tracking-wider">
          <Lightbulb className="w-4 h-4 text-amber-400" />
          <span>Core Intuition & Mental Model</span>
        </div>
        <p className="text-sm sm:text-base text-indigo-100/90 leading-relaxed font-medium">
          {content.coreMentalModel}
        </p>
      </div>

      {/* Key Conceptual Rules */}
      <div className="space-y-4">
        <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Fundamental Invariants & Takeaways</span>
        </h4>
        <div className="grid grid-cols-1 gap-3">
          {content.keyTakeaways?.map((rule, idx) => (
            <div
              key={idx}
              className="p-4 md:p-5 bg-slate-950/50 border border-slate-800/80 rounded-2xl flex items-start gap-3.5 text-sm sm:text-base text-slate-200"
            >
              <span className="w-6 h-6 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                {idx + 1}
              </span>
              <span className="leading-relaxed font-normal">{rule}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Reference Code Snippet */}
      {content.codeSnippet && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <Code2 className="w-4 h-4 text-blue-400" />
              <span>Reference Implementation</span>
            </h4>
            <button
              onClick={handleCopyCode}
              className="px-4 py-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-750 border border-slate-700/60 text-slate-300 text-xs font-semibold flex items-center gap-2 transition cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied to Clipboard' : 'Copy Code'}</span>
            </button>
          </div>

          <pre className="p-6 bg-slate-950 border border-slate-800/90 rounded-2xl text-xs sm:text-sm font-mono text-emerald-300/95 overflow-x-auto leading-relaxed shadow-inner">
            {content.codeSnippet}
          </pre>
        </div>
      )}

      {/* Common Pitfalls */}
      {content.commonPitfalls && (
        <div className="p-5 md:p-6 bg-rose-950/20 border border-rose-900/30 rounded-2xl space-y-2.5">
          <h4 className="text-xs font-bold text-rose-300 uppercase tracking-wider flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-400" />
            <span>Common Traps to Avoid</span>
          </h4>
          <ul className="space-y-2 pl-2">
            {content.commonPitfalls.map((item, idx) => (
              <li key={idx} className="text-xs sm:text-sm text-rose-200/85 flex items-start gap-2.5">
                <span className="text-rose-400 font-bold">•</span>
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* High-Impact Action Button */}
      <div className="pt-4">
        <button
          onClick={onStartQuiz}
          className="w-full py-4 px-8 rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-extrabold text-sm sm:text-base flex items-center justify-center gap-3 transition-all duration-200 shadow-xl shadow-indigo-600/30 hover:shadow-indigo-600/50 hover:-translate-y-0.5 cursor-pointer"
        >
          <span>I Have Reviewed the Concepts: Launch Adaptive Practice</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
