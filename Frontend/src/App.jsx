import React, { useState, useEffect } from 'react';
import HomePage from './components/HomePage';
import AuthPage from './components/AuthPage';
import StudentPortal from './components/StudentPortal';
import { ApiService } from './services/api';

export default function App() {
  // Navigation State: 'home' | 'auth' | 'dashboard'
  const [currentPage, setCurrentPage] = useState('home');
  const [authInitialMode, setAuthInitialMode] = useState('signup'); // 'signup' | 'login'

  // Student Profile State
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('cognilearn_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Active Stage Tab inside the Learning Workspace: 'study' | 'quiz' | 'assessment'
  const [activeTab, setActiveTab] = useState('study');
  const [activeSkillId, setActiveSkillId] = useState('recursion_fundamentals');
  const [isRevisionMode, setIsRevisionMode] = useState(false);
  const [graphData, setGraphData] = useState(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [telemetry, setTelemetry] = useState({});

  useEffect(() => {
    if (user?.userId) {
      loadGraph();
    }
  }, [refreshTrigger, user?.userId]);

  const loadGraph = async () => {
    try {
      const res = await ApiService.getSkillGraph(user?.userId || 'demo_student_1');
      if (res.success) {
        setGraphData(res.data);
      }
    } catch (err) {
      console.warn('Failed to load graph:', err);
    }
  };

  // 1. Navigation from HomePage to Auth or direct to Dashboard
  const handleNavigateToAuth = (mode = 'signup') => {
    if (mode === 'dashboard' && user) {
      setCurrentPage('dashboard');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setAuthInitialMode(mode);
    setCurrentPage('auth');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // 2. Navigation from AuthPage back to Home
  const handleBackToHome = () => {
    setCurrentPage('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // 3. Successful Sign Up or Log In -> DIRECTLY ENTER THE USER ACCOUNT!
  const handleAuthSuccess = (userProfile) => {
    setUser(userProfile);
    try {
      localStorage.setItem('cognilearn_user', JSON.stringify(userProfile));
    } catch (e) {}
    setCurrentPage('dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // 4. Log Out from User Account
  const handleLogOut = () => {
    setUser(null);
    try {
      localStorage.removeItem('cognilearn_user');
    } catch (e) {}
    setCurrentPage('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Switch skill from sidebar
  const handleSelectSkill = (skillId) => {
    setActiveSkillId(skillId);
    setActiveTab('study');
    setIsRevisionMode(false);
  };

  // Switch course
  const handleSwitchCourse = (courseId, courseTitle) => {
    const updated = { ...user, courseId, courseTitle };
    setUser(updated);
    try {
      localStorage.setItem('cognilearn_user', JSON.stringify(updated));
    } catch (e) {}
    setRefreshTrigger((p) => p + 1);
  };

  // Proceed to quiz from study card
  const handleStartQuiz = () => {
    setActiveTab('quiz');
  };

  // Mastered? -> YES (Recommend Next Topic)
  const handleRecommendNextTopic = (nextSkillId) => {
    setActiveSkillId(nextSkillId);
    setIsRevisionMode(false);
    setActiveTab('study');
    setRefreshTrigger((prev) => prev + 1);
  };

  // Mastered? -> NO (Revision and Easier Practice)
  const handleRevisionAndEasierPractice = (revisionSkillId) => {
    setActiveSkillId(revisionSkillId);
    setIsRevisionMode(true);
    setActiveTab('study');
    setRefreshTrigger((prev) => prev + 1);
  };

  const handleCompletedAssessment = (recommendedSkillId) => {
    setActiveSkillId(recommendedSkillId);
    setIsRevisionMode(false);
    setActiveTab('study');
    setRefreshTrigger((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white">
      {/* VIEW 1: HOME PAGE */}
      {currentPage === 'home' && (
        <HomePage 
          onNavigateToAuth={handleNavigateToAuth}
          currentUser={user}
        />
      )}

      {/* VIEW 2: AUTH PAGE (SIGN UP & LOGIN) */}
      {currentPage === 'auth' && (
        <AuthPage
          initialMode={authInitialMode}
          onBackToHome={handleBackToHome}
          onAuthSuccess={handleAuthSuccess}
        />
      )}

      {/* VIEW 3: ACTIVE CAPSTONE STUDENT PORTAL & WORKSPACE */}
      {currentPage === 'dashboard' && user && (
        <StudentPortal
          user={user}
          activeSkillId={activeSkillId}
          activeTab={activeTab}
          isRevisionMode={isRevisionMode}
          graphData={graphData}
          refreshTrigger={refreshTrigger}
          telemetry={telemetry}
          onSelectSkill={handleSelectSkill}
          onStartQuiz={handleStartQuiz}
          onRecommendNextTopic={handleRecommendNextTopic}
          onRevisionAndEasierPractice={handleRevisionAndEasierPractice}
          onCompletedAssessment={handleCompletedAssessment}
          onTabChange={setActiveTab}
          onLogOut={handleLogOut}
          onSwitchCourse={handleSwitchCourse}
        />
      )}
    </div>
  );
}
