import React, { useState, useEffect } from 'react';
import { 
  FileCheck2, 
  AlertTriangle, 
  ArrowRight, 
  CheckCircle2, 
  Brain, 
  Sparkles, 
  Route,
  Target
} from 'lucide-react';
import { ApiService } from '../services/api';

export default function InitialAssessmentView({ userId, courseId, onCompletedAssessment }) {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadQuestions();
  }, []);

  const loadQuestions = async () => {
    try {
      const res = await ApiService.getInitialAssessment();
      if (res.success) {
        setQuestions(res.data);
      }
    } catch (err) {
      console.warn('Error loading assessment questions:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectOption = (optionId) => {
    setAnswers((prev) => ({
      ...prev,
      [questions[currentIndex].id]: optionId,
    }));
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      submitAssessment();
    }
  };

  const submitAssessment = async () => {
    setSubmitting(true);
    try {
      const res = await ApiService.submitInitialAssessment({
        userId,
        courseId,
        answers,
      });

      if (res.success) {
        setResults(res.data);
      }
    } catch (err) {
      console.error('Failed submitting initial assessment:', err);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-12 text-center shadow-2xl backdrop-blur-md">
        <Brain className="w-10 h-10 mx-auto text-indigo-400 animate-spin mb-4" />
        <h3 className="text-base font-semibold text-white">Loading Baseline Diagnostic Assessment...</h3>
      </div>
    );
  }

  // After Assessment Results: Knowledge Profile, Weak Topics & Personalized Path
  if (results) {
    return (
      <div className="bg-slate-900/70 border border-slate-800/80 rounded-3xl p-6 md:p-8 shadow-2xl backdrop-blur-md space-y-6">
        <div className="flex items-center gap-3.5 pb-4 border-b border-slate-800">
          <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Diagnostic Knowledge Profile</h3>
            <p className="text-xs text-slate-400">Baseline Bayesian mastery priors successfully established.</p>
          </div>
        </div>

        {/* Identified Weak Topics */}
        <div className="p-5 bg-slate-950/60 border border-slate-800/80 rounded-2xl space-y-3">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider">
              Identified Weak Topics (Targeted Remediation)
            </h4>
          </div>

          {results.weakTopics.length > 0 ? (
            <div className="space-y-2">
              {results.weakTopics.map((wt) => (
                <div
                  key={wt.skillId}
                  className="p-3.5 bg-amber-950/30 border border-amber-600/30 rounded-xl flex items-center justify-between text-xs"
                >
                  <div>
                    <span className="font-bold text-amber-200">{wt.title}</span>
                    <p className="text-[11px] text-amber-300/80 mt-0.5">{wt.reason}</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 uppercase">
                    Remediation Focus
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-emerald-300">Outstanding diagnostic score! No weak topics detected.</p>
          )}
        </div>

        {/* Personalized Learning Path */}
        <div className="p-5 bg-slate-950/60 border border-slate-800/80 rounded-2xl space-y-3">
          <div className="flex items-center gap-2">
            <Route className="w-4 h-4 text-indigo-400" />
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider">
              Personalized Learning Path
            </h4>
          </div>

          <div className="relative pl-6 space-y-3.5 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-800">
            {results.personalizedLearningPath.map((item, idx) => (
              <div key={item.skillId} className="relative flex items-center justify-between text-xs">
                <div
                  className={`absolute -left-6 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                    idx === 0
                      ? 'bg-indigo-600 text-white ring-4 ring-indigo-900/50'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {idx + 1}
                </div>
                <div>
                  <span className={`font-semibold ${idx === 0 ? 'text-indigo-300' : 'text-slate-200'}`}>
                    {item.title}
                  </span>
                  <p className="text-[11px] text-slate-400">{item.action}</p>
                </div>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                    item.status === 'remediation'
                      ? 'bg-amber-500/20 text-amber-300'
                      : item.status === 'mastered'
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA to start learning */}
        <button
          onClick={() => onCompletedAssessment(results.recommendedNextSkillId)}
          className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-sm flex items-center justify-center gap-2 transition shadow-xl shadow-indigo-600/30 cursor-pointer"
        >
          <span>Start Study Content on: {results.recommendedNextSkillId.replace(/_/g, ' ')}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  const currentQ = questions[currentIndex];
  const selected = answers[currentQ?.id];

  return (
    <div className="bg-slate-900/70 border border-slate-800/80 rounded-3xl p-6 md:p-8 shadow-2xl backdrop-blur-md space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
        <div>
          <span className="text-[11px] font-mono text-indigo-400 font-bold uppercase tracking-wider block mb-1">
            Diagnostic Baseline Assessment
          </span>
          <h3 className="text-xl font-bold text-white leading-tight">
            Question {currentIndex + 1} of {questions.length}
          </h3>
        </div>
        <span className="self-start sm:self-center text-xs text-slate-400 font-mono bg-slate-950 px-3 py-1 rounded-xl border border-slate-800">
          Progress: {Math.round(((currentIndex) / questions.length) * 100)}%
        </span>
      </div>

      <div className="text-sm md:text-base text-slate-200 leading-relaxed bg-slate-950/30 p-5 rounded-2xl border border-slate-800/60">
        {currentQ?.prompt}
      </div>

      {/* Options with Generous Spacing */}
      <div className="space-y-3">
        {currentQ?.options.map((opt) => {
          const isSelected = selected === opt.id;
          return (
            <button
              key={opt.id}
              onClick={() => handleSelectOption(opt.id)}
              className={`w-full text-left p-4 md:p-5 rounded-2xl border transition-all flex items-center gap-4 ${
                isSelected
                  ? 'border-indigo-500 bg-indigo-950/50 text-indigo-100 ring-2 ring-indigo-500/30'
                  : 'border-slate-800/80 bg-slate-950/60 hover:bg-slate-800/60 text-slate-300'
              }`}
            >
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 ${
                  isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-850 text-slate-300'
                }`}
              >
                {opt.id}
              </div>
              <span className="text-sm md:text-base leading-relaxed">{opt.text}</span>
            </button>
          );
        })}
      </div>

      {/* Action Button */}
      <div className="pt-2">
        <button
          disabled={!selected || submitting}
          onClick={handleNext}
          className={`w-full py-4 px-6 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition-all duration-200 shadow-xl ${
            selected && !submitting
              ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/30 cursor-pointer'
              : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700/50'
          }`}
        >
          {submitting
            ? 'Analyzing Diagnostic & Building Knowledge Profile...'
            : currentIndex === questions.length - 1
            ? 'Finish Diagnostic & Generate Learning Path'
            : 'Next Diagnostic Question'}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
