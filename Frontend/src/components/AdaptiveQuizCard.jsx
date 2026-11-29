import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Brain, 
  CheckCircle2, 
  XCircle, 
  Lightbulb, 
  ArrowRight, 
  TrendingUp, 
  TrendingDown, 
  AlertCircle, 
  Award,
  RefreshCw,
  HelpCircle,
  Check
} from 'lucide-react';
import { ApiService } from '../services/api';

export default function AdaptiveQuizCard({
  userId = 'demo_student_1',
  skillId,
  onMasteryChanged,
  onRecommendNextTopic,
  onRevisionAndEasierPractice,
  telemetry,
}) {
  const [question, setQuestion] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedOption, setSelectedOption] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [revealedHints, setRevealedHints] = useState(0);
  const [startTime, setStartTime] = useState(Date.now());
  const [recommendation, setRecommendation] = useState(null);

  useEffect(() => {
    fetchNextQuestion();
  }, [skillId]);

  const fetchNextQuestion = async () => {
    setLoading(true);
    setResult(null);
    setRecommendation(null);
    setSelectedOption(null);
    setRevealedHints(0);
    setStartTime(Date.now());

    try {
      const res = await ApiService.getNextQuestion(userId, skillId);
      if (res.success) {
        setQuestion(res.data);
      }
    } catch (err) {
      console.error('Error fetching question:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (!selectedOption || !question) return;

    setSubmitting(true);
    const timeSpentSeconds = Math.max(1, (Date.now() - startTime) / 1000);

    try {
      const response = await ApiService.submitAnswer({
        userId,
        questionId: question.questionId,
        skillId: question.skillId,
        selectedOptionId: selectedOption,
        timeSpentSeconds,
        telemetry,
      });

      if (response.success) {
        setResult(response.data);
        if (onMasteryChanged) {
          onMasteryChanged(response.data.updatedMastery);
        }

        // Fetch Mastered? Decision recommendation
        const rec = await ApiService.getRecommendation(userId, question.skillId);
        if (rec.success) {
          setRecommendation(rec.data);
        }
      }
    } catch (err) {
      console.error('Submit error:', err);
    } finally {
      setSubmitting(false);
    }
  };

  const getDifficultyBadge = (lvl) => {
    if (lvl <= 3) return { bg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20', label: 'Scaffolded (Foundational)' };
    if (lvl <= 6) return { bg: 'bg-indigo-500/10 text-indigo-300 border-indigo-500/20', label: 'Intermediate Core' };
    return { bg: 'bg-rose-500/10 text-rose-300 border-rose-500/20', label: 'Advanced Challenge' };
  };

  if (loading) {
    return (
      <div className="bg-slate-900/60 border border-slate-800/80 rounded-3xl p-16 text-center shadow-xl backdrop-blur-md">
        <Brain className="w-12 h-12 mx-auto text-indigo-400 animate-bounce mb-5" />
        <h3 className="text-lg font-bold text-white tracking-tight">Synthesizing Adaptive Practice Problem...</h3>
        <p className="text-sm text-slate-400 mt-2 max-w-md mx-auto leading-relaxed">
          The Bayesian Knowledge Tracing engine is calibrating difficulty to your latent mastery state.
        </p>
      </div>
    );
  }

  if (!question) {
    return (
      <div className="bg-slate-900/60 border border-slate-800/80 rounded-3xl p-12 text-center">
        <p className="text-sm text-slate-400">No questions available. Please select another concept from the curriculum roadmap.</p>
      </div>
    );
  }

  const diffBadge = getDifficultyBadge(question.difficulty);

  return (
    <div className="bg-slate-900/70 border border-slate-800/80 rounded-3xl p-8 md:p-10 shadow-2xl backdrop-blur-md space-y-8">
      {/* Remediation Warning Alert */}
      {question.remediationNotice && (
        <div className="p-5 bg-amber-950/30 border border-amber-600/30 rounded-2xl flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0">
            <AlertCircle className="w-5 h-5 text-amber-400" />
          </div>
          <div className="space-y-1">
            <h4 className="text-xs font-bold text-amber-300 uppercase tracking-wider">
              Adaptive Weakness Intervention Active
            </h4>
            <p className="text-xs sm:text-sm text-amber-200/90 leading-relaxed">
              {question.remediationNotice.message}
            </p>
          </div>
        </div>
      )}

      {/* Header with Title & Difficulty Badge */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800/80">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono uppercase tracking-wider text-indigo-400 font-bold">
              Adaptive Practice Session
            </span>
            <span className="text-slate-600">•</span>
            <span className="text-xs text-slate-400 capitalize">
              {question.skillId.replace(/_/g, ' ')}
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight leading-snug">
            {question.title}
          </h2>
        </div>

        <span className={`self-start sm:self-center px-4 py-2 rounded-xl text-xs font-bold border ${diffBadge.bg}`}>
          Difficulty Level {question.difficulty}/10 • {diffBadge.label}
        </span>
      </div>

      {/* Question Prompt Box */}
      <div className="text-sm sm:text-base text-slate-200 leading-relaxed font-normal whitespace-pre-line bg-slate-950/40 p-6 md:p-8 rounded-2xl border border-slate-800/80 shadow-inner">
        {question.prompt}
      </div>

      {/* Spacious Multiple Choice Options */}
      <div className="space-y-4">
        {question.options.map((option) => {
          const isSelected = selectedOption === option.id;
          let optionStyle = 'border-slate-800/80 bg-slate-950/60 hover:bg-slate-850 hover:border-slate-700 text-slate-200';

          if (result) {
            if (option.id === result.correctOptionId) {
              optionStyle = 'border-emerald-500 bg-emerald-950/40 text-emerald-200 ring-2 ring-emerald-500/30';
            } else if (isSelected && !result.isCorrect) {
              optionStyle = 'border-rose-500 bg-rose-950/40 text-rose-200 ring-2 ring-rose-500/30';
            } else {
              optionStyle = 'border-slate-850 bg-slate-950/30 text-slate-500 opacity-60';
            }
          } else if (isSelected) {
            optionStyle = 'border-indigo-500 bg-indigo-950/50 text-indigo-100 ring-2 ring-indigo-500/40 shadow-lg shadow-indigo-500/10';
          }

          return (
            <button
              key={option.id}
              disabled={result !== null || submitting}
              onClick={() => setSelectedOption(option.id)}
              className={`w-full text-left p-5 md:p-6 rounded-2xl border transition-all duration-200 flex items-center justify-between group cursor-pointer ${optionStyle}`}
            >
              <div className="flex items-center gap-4 min-w-0 pr-4">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm shrink-0 transition-colors ${
                    isSelected
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                      : 'bg-slate-850 border border-slate-700/60 text-slate-300 group-hover:bg-slate-750 group-hover:text-white'
                  }`}
                >
                  {option.id}
                </div>
                <span className="text-sm sm:text-base leading-relaxed font-medium">
                  {option.text}
                </span>
              </div>

              {isSelected && (
                <div className="w-6 h-6 rounded-full bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5 text-indigo-300" />
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Hints Section */}
      {question.hints && question.hints.length > 0 && !result && (
        <div className="pt-2">
          {revealedHints > 0 ? (
            <div className="p-5 bg-indigo-950/30 border border-indigo-900/40 rounded-2xl text-xs sm:text-sm space-y-2.5 text-indigo-200">
              {question.hints.slice(0, revealedHints).map((h, i) => (
                <div key={i} className="flex items-start gap-3">
                  <Lightbulb className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">
                    <strong className="text-indigo-300">Hint {h.order}:</strong> {h.text}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <button
              onClick={() => setRevealedHints((prev) => prev + 1)}
              className="text-xs sm:text-sm text-indigo-400 hover:text-indigo-300 flex items-center gap-2 font-semibold transition py-1 cursor-pointer"
            >
              <Lightbulb className="w-4 h-4 text-amber-400" />
              <span>Need a scaffolded hint? (Reveals progressive conceptual clues)</span>
            </button>
          )}
        </div>
      )}

      {/* Primary Submit Button */}
      {!result ? (
        <div className="pt-4">
          <button
            disabled={!selectedOption || submitting}
            onClick={handleSubmit}
            className={`w-full py-4 px-8 rounded-2xl font-bold text-sm sm:text-base flex items-center justify-center gap-3 transition-all duration-200 shadow-xl ${
              selectedOption && !submitting
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-indigo-600/30 hover:-translate-y-0.5 cursor-pointer'
                : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700/50'
            }`}
          >
            {submitting ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin" />
                <span>Evaluating Response with Bayesian Engine...</span>
              </>
            ) : (
              <>
                <span>Submit Answer & Update Knowledge Profile</span>
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </button>
        </div>
      ) : (
        /* Evaluation Feedback & Mastered? Decision Flow */
        <div className="space-y-6 pt-4 border-t border-slate-800">
          {/* Answer Outcome Card */}
          <div
            className={`p-6 md:p-8 rounded-2xl border flex items-start gap-4 ${
              result.isCorrect
                ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-200'
                : 'bg-rose-950/30 border-rose-500/40 text-rose-200'
            }`}
          >
            {result.isCorrect ? (
              <CheckCircle2 className="w-7 h-7 text-emerald-400 shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-7 h-7 text-rose-400 shrink-0 mt-0.5" />
            )}
            <div className="space-y-2 text-sm leading-relaxed">
              <h4 className="font-extrabold text-base sm:text-lg">
                {result.isCorrect ? 'Correct! Bayesian Mastery Probability Increased.' : 'Incorrect Response'}
              </h4>
              <p className="opacity-95 text-slate-200 leading-relaxed">{result.explanation}</p>
              {result.detailedExplanation && (
                <div className="mt-3 p-4 bg-slate-950/80 rounded-xl text-slate-300 text-xs sm:text-sm leading-relaxed border border-slate-800">
                  <strong className="text-white block mb-1">Deep Pedagogical Explanation:</strong>
                  {result.detailedExplanation}
                </div>
              )}
            </div>
          </div>

          {/* Adaptation Metrics Display */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 bg-slate-950/60 border border-slate-800/80 rounded-2xl">
              <span className="text-slate-400 text-xs block mb-1">Updated Mastery P(L)</span>
              <span className="text-2xl font-black font-mono text-indigo-300">
                {result.updatedMastery.percentage}%
              </span>
            </div>
            <div className="p-4 bg-slate-950/60 border border-slate-800/80 rounded-2xl">
              <span className="text-slate-400 text-xs block mb-1">Next Difficulty Target</span>
              <div className="flex items-center gap-2">
                {result.updatedMastery.nextDifficulty > question.difficulty ? (
                  <TrendingUp className="w-4 h-4 text-emerald-400" />
                ) : (
                  <TrendingDown className="w-4 h-4 text-amber-400" />
                )}
                <span className="text-2xl font-black font-mono text-white">
                  Lvl {result.updatedMastery.nextDifficulty}/10
                </span>
              </div>
            </div>
            <div className="p-4 bg-slate-950/60 border border-slate-800/80 rounded-2xl">
              <span className="text-slate-400 text-xs block mb-1">Streak Status</span>
              <span className="text-2xl font-black font-mono text-slate-200">
                {result.isCorrect ? `+${result.updatedMastery.consecutiveCorrect} Correct` : `${result.updatedMastery.consecutiveErrors} Missed`}
              </span>
            </div>
          </div>

          {/* Mastered? Decision Flow Branch */}
          {recommendation && (
            <div
              className={`p-6 sm:p-8 rounded-3xl border space-y-5 ${
                recommendation.isMastered
                  ? 'bg-gradient-to-r from-emerald-950/50 to-slate-900 border-emerald-500/50 shadow-emerald-950/30 shadow-2xl'
                  : 'bg-gradient-to-r from-amber-950/50 to-slate-900 border-amber-500/50 shadow-amber-950/30 shadow-2xl'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  {recommendation.isMastered ? (
                    <Award className="w-6 h-6 text-emerald-400" />
                  ) : (
                    <RefreshCw className="w-6 h-6 text-amber-400" />
                  )}
                  <h4 className="text-base font-extrabold text-white tracking-wide">
                    {recommendation.isMastered
                      ? 'Decision: Topic Mastered!'
                      : 'Decision: Targeted Reinforcement Needed'}
                  </h4>
                </div>
                <span className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-slate-900/80 border border-slate-700 text-slate-300 self-start sm:self-center">
                  Threshold: 75% Mastery
                </span>
              </div>

              <p className="text-sm text-slate-200 leading-relaxed">
                {recommendation.message}
              </p>

              {/* Spacious, Separated Action Buttons */}
              {recommendation.isMastered ? (
                <div className="flex flex-col sm:flex-row gap-4 pt-2">
                  <button
                    onClick={() => onRecommendNextTopic(recommendation.recommendedSkillId)}
                    className="flex-1 py-4 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm flex items-center justify-center gap-2 transition shadow-lg shadow-emerald-600/30 cursor-pointer"
                  >
                    <span>Recommend Next Topic: {recommendation.recommendedTitle}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={fetchNextQuestion}
                    className="py-4 px-6 rounded-2xl bg-slate-800 hover:bg-slate-750 text-slate-300 font-semibold text-sm transition cursor-pointer"
                  >
                    Practice More Problems on this Topic
                  </button>
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row gap-4 pt-2">
                  <button
                    onClick={() => onRevisionAndEasierPractice(recommendation.recommendedSkillId)}
                    className="flex-1 py-4 px-6 rounded-2xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-sm flex items-center justify-center gap-2 transition shadow-lg shadow-amber-600/30 cursor-pointer"
                  >
                    <RefreshCw className="w-4 h-4" />
                    <span>Revision and Easier Practice ({recommendation.recommendedTitle})</span>
                  </button>
                  <button
                    onClick={fetchNextQuestion}
                    className="py-4 px-6 rounded-2xl bg-slate-800 hover:bg-slate-750 text-slate-300 font-semibold text-sm transition cursor-pointer"
                  >
                    Try Another Question Now
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
