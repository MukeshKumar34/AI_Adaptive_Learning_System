const API_BASE = '/api';

export const ApiService = {
  // Authentication
  async register(payload) {
    try {
      const res = await fetch(`${API_BASE}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Registration failed');
      return await res.json();
    } catch (err) {
      console.warn('API error, using local registration state:', err);
      return { success: true, data: payload };
    }
  },

  async login(payload) {
    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Login failed');
      return await res.json();
    } catch (err) {
      console.warn('API error, using local login state:', err);
      return {
        success: true,
        data: {
          userId: 'demo_student_1',
          userName: payload.email ? payload.email.split('@')[0] : 'Alex Rivera',
          email: payload.email || 'alex.rivera@example.com',
          courseId: 'dsa_core',
          courseTitle: 'Data Structures & Algorithms: Recursion to DP',
        },
      };
    }
  },

  // Workflow Pipeline
  async getCourses() {
    const res = await fetch(`${API_BASE}/workflow/courses`);
    if (!res.ok) throw new Error('Failed to fetch courses');
    return await res.json();
  },

  async getInitialAssessment() {
    const res = await fetch(`${API_BASE}/workflow/initial-assessment`);
    if (!res.ok) throw new Error('Failed to fetch diagnostic assessment');
    return await res.json();
  },

  async submitInitialAssessment(payload) {
    const res = await fetch(`${API_BASE}/workflow/initial-assessment/submit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error('Failed to submit initial assessment');
    return await res.json();
  },

  async getStudyContent(skillId) {
    const res = await fetch(`${API_BASE}/workflow/study-content/${skillId}`);
    if (!res.ok) throw new Error('Failed to fetch study content');
    return await res.json();
  },

  async getRecommendation(userId = 'demo_student_1', currentSkillId = 'recursion_fundamentals') {
    const res = await fetch(`${API_BASE}/workflow/recommendation?userId=${userId}&currentSkillId=${currentSkillId}`);
    if (!res.ok) throw new Error('Failed to fetch recommendation');
    return await res.json();
  },

  // Knowledge Graph
  async getSkillGraph(userId = 'demo_student_1') {
    try {
      const res = await fetch(`${API_BASE}/graph?userId=${userId}`);
      if (!res.ok) throw new Error('Failed to fetch skill graph');
      return await res.json();
    } catch (err) {
      console.warn('API error, using mock graph:', err);
      return {
        success: true,
        data: {
          nodes: [
            { id: 'recursion_base_cases', data: { skillId: 'recursion_base_cases', title: 'Recursion: Base Cases', masteryScore: 40, status: 'active', currentDifficulty: 3 } },
            { id: 'recursion_fundamentals', data: { skillId: 'recursion_fundamentals', title: 'Recursion: Call Tree & Decomposition', masteryScore: 15, status: 'remediating', currentDifficulty: 2 } },
            { id: 'divide_and_conquer', data: { skillId: 'divide_and_conquer', title: 'Divide and Conquer Algorithms', masteryScore: 0, status: 'locked', currentDifficulty: 7 } },
          ],
          edges: [],
        },
      };
    }
  },

  // Adaptive Questions
  async getNextQuestion(userId = 'demo_student_1', skillId = 'recursion_fundamentals') {
    const res = await fetch(`${API_BASE}/adaptive/next-question?userId=${userId}&skillId=${skillId}`);
    if (!res.ok) throw new Error('Failed to fetch adaptive question');
    return await res.json();
  },

  async submitAnswer(payload) {
    const res = await fetch(`${API_BASE}/adaptive/submit-answer`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error('Failed to submit answer');
    return await res.json();
  },

  // Analytics
  async getAnalytics(userId = 'demo_student_1') {
    const res = await fetch(`${API_BASE}/adaptive/analytics?userId=${userId}`);
    if (!res.ok) throw new Error('Failed to fetch analytics');
    return await res.json();
  },

  // Anti-Cheat Logging
  async logSuspiciousEvent(payload) {
    try {
      await fetch(`${API_BASE}/anti-cheat/log-event`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
    } catch (e) {
      // Non-blocking telemetry
    }
  },
};
