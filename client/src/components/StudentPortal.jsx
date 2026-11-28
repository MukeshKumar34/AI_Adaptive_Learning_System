import React, { useState } from 'react';
import { 
  Brain, 
  Sparkles, 
  BookOpen, 
  ShieldCheck, 
  Code, 
  Cpu, 
  RefreshCw, 
  UserCheck, 
  ChevronDown, 
  X, 
  Award, 
  ArrowRight, 
  Route, 
  CheckCircle2, 
  LogOut, 
  User,
  LayoutGrid,
  BarChart3,
  GitBranch
} from 'lucide-react';
import WorkflowStepper from './WorkflowStepper';
import StudyContentCard from './StudyContentCard';
import AdaptiveQuizCard from './AdaptiveQuizCard';
import InitialAssessmentView from './InitialAssessmentView';
import SkillGraphView from './SkillGraphView';
import AntiCheatMonitor from './AntiCheatMonitor';
import StudentDashboard from './StudentDashboard';

export default function StudentPortal({
  user,
  activeSkillId,
  activeTab,
  isRevisionMode,
  graphData,
  refreshTrigger,
  telemetry,
  onSelectSkill,
  onStartQuiz,
  onRecommendNextTopic,
  onRevisionAndEasierPractice,
  onCompletedAssessment,
  onTabChange,
  onLogOut,
  onSwitchCourse,
}) {
  const [sidebarTab, setSidebarTab] = useState('curriculum'); // 'curriculum' | 'proctor' | 'analytics'
  const [isCourseModalOpen, setIsCourseModalOpen] = useState(false);

  const courses = [
    {
      id: 'dsa_core',
      title: 'Data Structures & Algorithms: Recursion to DP',
      category: 'Computer Science',
      difficulty: 'Intermediate / Advanced',
    },
    {
      id: 'python_foundations',
      title: 'Python Core & Algorithmic Foundations',
      category: 'Software Engineering',
      difficulty: 'Beginner / Intermediate',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* 1. TOP CAPSTONE NAVIGATION BAR */}
      <header className="border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Logo & Product Title */}
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <span className="text-xl font-black text-white tracking-tight">
                  CogniLearn AI
                </span>
                <span className="px-3 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 uppercase tracking-wider">
                  Capstone Edition
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">
                Bayesian Cognitive Engine • Dynamic Graph Remediation
              </p>
            </div>
          </div>

          {/* Account Controls with Generous Spacing */}
          <div className="flex items-center gap-4">
            {/* Course Selector Button */}
            <button
              onClick={() => setIsCourseModalOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-slate-900/90 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 text-xs sm:text-sm font-semibold text-slate-200 flex items-center gap-2.5 transition shadow-sm cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-indigo-400" />
              <span className="max-w-[160px] md:max-w-[280px] truncate">{user.courseTitle}</span>
              <ChevronDown className="w-4 h-4 text-slate-500" />
            </button>

            {/* User Profile Pill */}
            <div className="hidden sm:flex items-center gap-3 px-4 py-2 rounded-xl bg-slate-900/80 border border-slate-800">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-xs font-bold text-white shadow-sm">
                {user.userName.charAt(0)}
              </div>
              <div className="text-left">
                <div className="text-xs font-bold text-slate-200 leading-tight">{user.userName}</div>
                <div className="text-[10px] text-emerald-400 font-medium flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> Verified Session
                </div>
              </div>
            </div>

            {/* Spacious Log Out Button */}
            <button
              onClick={onLogOut}
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-rose-950/40 border border-slate-800 hover:border-rose-900/60 text-slate-300 hover:text-rose-300 transition text-xs sm:text-sm font-semibold flex items-center gap-2 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden md:inline">Log Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* 2. MAIN CAPSTONE WORKSPACE */}
      <main className="flex-1 max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8">
        {/* Step Progression Bar */}
        <WorkflowStepper
          currentTab={activeTab}
          onTabChange={onTabChange}
          activeSkillTitle={activeSkillId.replace(/_/g, ' ')}
        />

        {/* 2-Column Balanced Grid (Wide Main Stage + Dedicated Sidebar) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: MAIN ADAPTIVE LEARNING STAGE (7 cols on lg, 8 cols on xl) */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-6">
            {activeTab === 'study' && (
              <StudyContentCard
                skillId={activeSkillId}
                onStartQuiz={onStartQuiz}
                isRevision={isRevisionMode}
              />
            )}

            {activeTab === 'quiz' && (
              <AdaptiveQuizCard
                userId={user.userId}
                skillId={activeSkillId}
                onMasteryChanged={onSelectSkill}
                onRecommendNextTopic={onRecommendNextTopic}
                onRevisionAndEasierPractice={onRevisionAndEasierPractice}
                telemetry={telemetry}
              />
            )}

            {activeTab === 'assessment' && (
              <InitialAssessmentView
                userId={user.userId}
                courseId={user.courseId}
                onCompletedAssessment={onCompletedAssessment}
              />
            )}
          </div>

          {/* RIGHT: INTELLIGENT SIDEBAR PANEL (5 cols on lg, 4 cols on xl) */}
          <div className="lg:col-span-5 xl:col-span-4 space-y-6">
            {/* Sidebar View Switcher Pills */}
            <div className="grid grid-cols-3 p-1.5 bg-slate-900/90 rounded-2xl border border-slate-800 text-xs font-bold">
              <button
                onClick={() => setSidebarTab('curriculum')}
                className={`py-3 px-2 rounded-xl transition flex items-center justify-center gap-2 cursor-pointer ${
                  sidebarTab === 'curriculum'
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <GitBranch className="w-4 h-4" />
                <span className="truncate">Curriculum</span>
              </button>

              <button
                onClick={() => setSidebarTab('proctor')}
                className={`py-3 px-2 rounded-xl transition flex items-center justify-center gap-2 cursor-pointer ${
                  sidebarTab === 'proctor'
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <ShieldCheck className="w-4 h-4" />
                <span className="truncate">Proctor</span>
              </button>

              <button
                onClick={() => setSidebarTab('analytics')}
                className={`py-3 px-2 rounded-xl transition flex items-center justify-center gap-2 cursor-pointer ${
                  sidebarTab === 'analytics'
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <BarChart3 className="w-4 h-4" />
                <span className="truncate">Analytics</span>
              </button>
            </div>

            {/* Sidebar Active Panel */}
            {sidebarTab === 'curriculum' && (
              <SkillGraphView
                graphData={graphData}
                activeSkillId={activeSkillId}
                onSelectSkill={(skillId) => {
                  onSelectSkill(skillId);
                  onTabChange('study');
                }}
              />
            )}

            {sidebarTab === 'proctor' && (
              <AntiCheatMonitor
                onTelemetryUpdate={() => {}}
                currentQuestionId={activeSkillId}
              />
            )}

            {sidebarTab === 'analytics' && (
              <StudentDashboard refreshTrigger={refreshTrigger} />
            )}
          </div>
        </div>
      </main>

      {/* Course Selection Dialog Modal */}
      {isCourseModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-8 shadow-2xl space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <h3 className="text-lg font-bold text-white flex items-center gap-2.5">
                <BookOpen className="w-5 h-5 text-indigo-400" />
                <span>Switch Course Curriculum</span>
              </h3>
              <button
                onClick={() => setIsCourseModalOpen(false)}
                className="w-9 h-9 rounded-xl bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4">
              {courses.map((c) => (
                <div
                  key={c.id}
                  onClick={() => {
                    onSwitchCourse(c.id, c.title);
                    setIsCourseModalOpen(false);
                  }}
                  className={`p-5 rounded-2xl border text-left cursor-pointer transition ${
                    user.courseId === c.id
                      ? 'border-indigo-500 bg-indigo-950/40 ring-2 ring-indigo-500/20'
                      : 'border-slate-800 bg-slate-950/60 hover:bg-slate-800/60'
                  }`}
                >
                  <span className="text-[11px] font-mono uppercase text-indigo-400 font-bold block mb-1">
                    {c.category}
                  </span>
                  <div className="text-sm font-bold text-white mb-1">{c.title}</div>
                  <span className="text-xs text-slate-400">{c.difficulty}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Capstone Footer */}
      <footer className="border-t border-slate-900/80 bg-slate-950 py-6 mt-auto">
        <div className="max-w-[1720px] mx-auto px-4 text-center text-xs text-slate-500 space-y-1">
          <p className="font-semibold text-slate-400">
            CogniLearn AI • Capstone Project Edition (Difficulty: 9/10)
          </p>
          <p>
            Bayesian Knowledge Tracing (BKT) • Directed Acyclic Graph (DAG) Traversal • Behavioral Anti-Cheat Telemetry
          </p>
        </div>
      </footer>
    </div>
  );
}
