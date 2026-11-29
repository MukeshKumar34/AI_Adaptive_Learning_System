import { SkillNode } from '../models/SkillNode.js';
import { StudentMastery } from '../models/StudentMastery.js';
import { StudyContentService } from '../services/studyContentService.js';
import { KnowledgeGraphService } from '../services/knowledgeGraphService.js';

export const COURSES = [
  {
    id: 'dsa_core',
    title: 'Data Structures & Algorithms: Recursion to DP',
    category: 'Computer Science',
    totalTopics: 8,
    level: 'Intermediate - Advanced',
    description: 'Master recursive problem decomposition, call stacks, divide & conquer, and dynamic programming.',
    initialTopics: ['variables_and_types', 'control_flow', 'functions_scope', 'call_stack_memory', 'recursion_base_cases', 'recursion_fundamentals', 'divide_and_conquer', 'dynamic_programming'],
  },
  {
    id: 'python_foundations',
    title: 'Python Engineering & Algorithmic Foundations',
    category: 'Software Engineering',
    totalTopics: 6,
    level: 'Beginner - Intermediate',
    description: 'Learn memory models, data structures, and algorithmic complexity in Python.',
    initialTopics: ['variables_and_types', 'control_flow', 'functions_scope'],
  },
];

export const DIAGNOSTIC_QUESTIONS = [
  {
    id: 'diag_1',
    skillId: 'call_stack_memory',
    title: 'Diagnostic 1: Execution Stack Frames',
    prompt: 'When a function calls another function in programming, how does the runtime manage the return execution context?',
    options: [
      { id: 'A', text: 'It pushes an activation record onto a LIFO Call Stack', isCorrect: true },
      { id: 'B', text: 'It enqueues the function into a FIFO processing queue', isCorrect: false },
      { id: 'C', text: 'It overwrites previous global variables immediately', isCorrect: false },
      { id: 'D', text: 'It writes the return address to persistent disk storage', isCorrect: false },
    ],
  },
  {
    id: 'diag_2',
    skillId: 'recursion_base_cases',
    title: 'Diagnostic 2: Recursive Termination',
    prompt: 'A recursive factorial function without an `if (n <= 1)` guard clause will result in which runtime exception?',
    options: [
      { id: 'A', text: 'Maximum call stack size exceeded (Stack Overflow)', isCorrect: true },
      { id: 'B', text: 'Null Pointer Dereference', isCorrect: false },
      { id: 'C', text: 'SyntaxError: Invalid recursive token', isCorrect: false },
      { id: 'D', text: 'Silent return of undefined', isCorrect: false },
    ],
  },
  {
    id: 'diag_3',
    skillId: 'recursion_fundamentals',
    title: 'Diagnostic 3: Recursive Decomposition',
    prompt: 'What is the minimum number of subproblems a naive recursive Fibonacci algorithm `fib(n) = fib(n-1) + fib(n-2)` spawns without memoization?',
    options: [
      { id: 'A', text: 'Exponential O(2^n) call frames', isCorrect: true },
      { id: 'B', text: 'Linear O(n) call frames', isCorrect: false },
      { id: 'C', text: 'Constant O(1) frames', isCorrect: false },
      { id: 'D', text: 'Logarithmic O(log n) frames', isCorrect: false },
    ],
  },
];

export class WorkflowController {
  /**
   * 1. Get available courses for student selection
   */
  static getCourses(req, res) {
    return res.json({ success: true, data: COURSES });
  }

  /**
   * 2. Get Initial Diagnostic Assessment questions
   */
  static getInitialAssessment(req, res) {
    // Sanitize options to avoid exposing isCorrect
    const sanitized = DIAGNOSTIC_QUESTIONS.map((q) => ({
      id: q.id,
      skillId: q.skillId,
      title: q.title,
      prompt: q.prompt,
      options: q.options.map((o) => ({ id: o.id, text: o.text })),
    }));

    return res.json({ success: true, data: sanitized });
  }

  /**
   * 3. Submit Initial Assessment -> Build Knowledge Profile -> Identify Weak Topics -> Generate Personalized Learning Path
   */
  static async submitInitialAssessment(req, res) {
    try {
      const { userId = 'demo_student_1', answers = {}, courseId = 'dsa_core' } = req.body;

      const weakTopics = [];
      const masteredTopics = [];
      const resultsSummary = [];

      for (const question of DIAGNOSTIC_QUESTIONS) {
        const studentChoice = answers[question.id];
        const correctOpt = question.options.find((o) => o.isCorrect);
        const isCorrect = studentChoice === correctOpt.id;

        const initialPrior = isCorrect ? 0.75 : 0.20;
        const initialDiff = isCorrect ? 5 : 2;

        resultsSummary.push({
          questionId: question.id,
          skillId: question.skillId,
          isCorrect,
          assignedPrior: initialPrior,
        });

        // Upsert student mastery record based on initial diagnostic
        await StudentMastery.findOneAndUpdate(
          { userId, skillId: question.skillId },
          {
            userId,
            skillId: question.skillId,
            masteryProbability: initialPrior,
            currentAssignedDifficulty: initialDiff,
            consecutiveIncorrect: isCorrect ? 0 : 1,
            consecutiveCorrect: isCorrect ? 1 : 0,
            totalAttempts: 1,
            correctAttempts: isCorrect ? 1 : 0,
            isRemediating: !isCorrect,
            lastPracticedAt: new Date(),
          },
          { upsert: true, new: true }
        );

        const skill = await SkillNode.findOne({ skillId: question.skillId });
        const skillTitle = skill ? skill.title : question.skillId.replace(/_/g, ' ');

        if (!isCorrect) {
          weakTopics.push({
            skillId: question.skillId,
            title: skillTitle,
            severity: 'HIGH_PRIORITY_REMEDIATION',
            reason: 'Diagnostic question failed during baseline assessment',
          });
        } else {
          masteredTopics.push({
            skillId: question.skillId,
            title: skillTitle,
          });
        }
      }

      // Generate Personalized Learning Path: prioritize weak topics first, followed by downstream topics
      const allSkills = await SkillNode.find({}).lean();
      const weakSkillIds = new Set(weakTopics.map((w) => w.skillId));

      const path = [];
      // 1. Weak topics first
      weakTopics.forEach((wt) => {
        path.push({
          skillId: wt.skillId,
          title: wt.title,
          status: 'remediation',
          action: 'Start with Conceptual Study & Scaffolded Practice',
        });
      });

      // 2. Next logical topics in curriculum
      allSkills.forEach((s) => {
        if (!weakSkillIds.has(s.skillId)) {
          const isMastered = masteredTopics.some((m) => m.skillId === s.skillId);
          path.push({
            skillId: s.skillId,
            title: s.title,
            status: isMastered ? 'mastered' : 'scheduled',
            action: isMastered ? 'Review or Advance' : 'Core Path Target',
          });
        }
      });

      return res.json({
        success: true,
        data: {
          userId,
          courseId,
          diagnosticResults: resultsSummary,
          weakTopics,
          masteredTopics,
          personalizedLearningPath: path,
          recommendedNextSkillId: weakTopics.length > 0 ? weakTopics[0].skillId : 'recursion_fundamentals',
        },
      });
    } catch (err) {
      console.error('[submitInitialAssessment Error]:', err);
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  /**
   * 4. Get Study Content for the current topic
   */
  static async getStudyContent(req, res) {
    try {
      const { skillId } = req.params;
      const skill = await SkillNode.findOne({ skillId });
      const skillTitle = skill ? skill.title : skillId.replace(/_/g, ' ');

      const content = await StudyContentService.getContentForSkill(skillId, skillTitle);
      return res.json({ success: true, data: content });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  /**
   * 5. Recommendation Engine (Mastered? Decision Branch)
   */
  static async getRecommendation(req, res) {
    try {
      const { userId = 'demo_student_1', currentSkillId = 'recursion_fundamentals' } = req.query;

      const mastery = await StudentMastery.findOne({ userId, skillId: currentSkillId });
      const isMastered = mastery && mastery.masteryProbability >= 0.75;

      if (isMastered) {
        // Find downstream topic
        const allNodes = await SkillNode.find({}).lean();
        const unmastered = [];

        for (const node of allNodes) {
          const m = await StudentMastery.findOne({ userId, skillId: node.skillId });
          if (!m || m.masteryProbability < 0.75) {
            unmastered.push(node);
          }
        }

        const nextTopic = unmastered[0] || {
          skillId: 'dynamic_programming',
          title: 'Dynamic Programming & Memoization',
        };

        return res.json({
          success: true,
          data: {
            isMastered: true,
            decision: 'RECOMMEND_NEXT_TOPIC',
            message: `Congratulations! You have mastered ${currentSkillId.replace(/_/g, ' ')}. Advancing to next topic in your learning path.`,
            recommendedSkillId: nextTopic.skillId,
            recommendedTitle: nextTopic.title,
            targetMode: 'STUDY_CONTENT',
          },
        });
      } else {
        // Needs Revision & Easier Practice
        const weakPrereq = await KnowledgeGraphService.findWeakPrerequisite(userId, currentSkillId);
        const revisionTargetId = weakPrereq ? weakPrereq.skillId : currentSkillId;
        const revisionTitle = weakPrereq ? weakPrereq.title : currentSkillId.replace(/_/g, ' ');

        return res.json({
          success: true,
          data: {
            isMastered: false,
            decision: 'REVISION_AND_EASIER_PRACTICE',
            message: `Topic not yet mastered (Current mastery: ${mastery ? Number((mastery.masteryProbability * 100).toFixed(0)) : 15}%). System scheduled conceptual revision notes and scaffolded easier practice.`,
            recommendedSkillId: revisionTargetId,
            recommendedTitle: revisionTitle,
            targetMode: 'REVISION_AND_EASIER_PRACTICE',
          },
        });
      }
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  }
}

