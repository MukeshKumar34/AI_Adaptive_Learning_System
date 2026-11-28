import { StudentMastery } from '../models/StudentMastery.js';
import { Question } from '../models/Question.js';
import { SessionLog } from '../models/SessionLog.js';
import { SkillNode } from '../models/SkillNode.js';
import { AdaptiveEngine } from '../services/adaptiveEngine.js';
import { GeminiService } from '../services/geminiService.js';
import { KnowledgeGraphService } from '../services/knowledgeGraphService.js';
import { AntiCheatService } from '../services/antiCheatService.js';

export class AdaptiveController {
  /**
   * Fetches the next dynamically tailored question for the student
   */
  static async getNextQuestion(req, res) {
    try {
      const { userId = 'demo_student_1', skillId = 'recursion_fundamentals' } = req.query;

      // 1. Fetch or initialize student mastery record
      let mastery = await StudentMastery.findOne({ userId, skillId });
      if (!mastery) {
        mastery = await StudentMastery.create({
          userId,
          skillId,
          masteryProbability: 0.15,
          currentAssignedDifficulty: 4,
        });
      }

      // 2. Fetch skill details
      const skill = await SkillNode.findOne({ skillId }) || {
        skillId,
        title: skillId.replace(/_/g, ' ').toUpperCase(),
        baseDifficulty: 5,
      };

      let targetDifficulty = mastery.currentAssignedDifficulty;
      let targetSkillTitle = skill.title;
      let remediationNotice = null;
      let prerequisiteTitle = null;

      // 3. Adaptive check: Is student struggling? (e.g. 3 consecutive wrong answers)
      if (mastery.consecutiveIncorrect >= 3 || mastery.isRemediating) {
        const weakPrereq = await KnowledgeGraphService.findWeakPrerequisite(userId, skillId);
        if (weakPrereq) {
          prerequisiteTitle = weakPrereq.title;
          targetSkillTitle = `${skill.title} (Scaffolded prerequisite: ${weakPrereq.title})`;
        }

        remediationNotice = {
          triggered: true,
          consecutiveErrors: mastery.consecutiveIncorrect,
          message: `Weakness detected in ${skill.title}. System scaled difficulty down to level ${targetDifficulty} and synthesized targeted scaffolded practice.`,
        };
      }

      // 4. Try to find a pre-authored question matching the exact difficulty
      let question = await Question.findOne({
        skillId,
        difficulty: targetDifficulty,
      }).lean();

      // 5. If not found or if student is in remediation, generate real-time with AI
      if (!question || mastery.consecutiveIncorrect >= 3) {
        const aiQuestion = await GeminiService.generateAdaptiveQuestion({
          skillTitle: targetSkillTitle,
          targetDifficulty,
          weaknessContext: mastery.consecutiveIncorrect >= 3 ? 'Student failed 3 consecutive recursion questions. Needs scaffolded base case problem.' : null,
          prerequisiteTitle,
        });

        // Persist question in database for future caching
        question = await Question.create({
          skillId,
          title: aiQuestion.title,
          prompt: aiQuestion.prompt,
          questionType: aiQuestion.questionType,
          difficulty: aiQuestion.difficulty,
          options: aiQuestion.options,
          codeStarter: aiQuestion.codeStarter,
          hints: aiQuestion.hints,
          detailedExplanation: aiQuestion.detailedExplanation,
          generatedByAI: true,
          aiPromptContext: {
            targetWeakness: aiQuestion.remediationFocus,
            studentId: userId,
          },
        });
      }

      // 6. Sanitize question for client: hide `isCorrect` flags to prevent client-side inspection cheating
      const sanitizedOptions = question.options.map((opt) => ({
        id: opt.id,
        text: opt.text,
      }));

      return res.json({
        success: true,
        data: {
          questionId: question._id,
          skillId: question.skillId,
          title: question.title,
          prompt: question.prompt,
          questionType: question.questionType,
          difficulty: question.difficulty,
          options: sanitizedOptions,
          codeStarter: question.codeStarter,
          hints: question.hints,
          currentMasteryPct: Number((mastery.masteryProbability * 100).toFixed(1)),
          remediationNotice,
        },
      });
    } catch (err) {
      console.error(`[getNextQuestion Error] ${err.message}`);
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  /**
   * Evaluates student's answer submission, updates BKT mastery, and runs anti-cheat audit
   */
  static async submitAnswer(req, res) {
    try {
      const {
        userId = 'demo_student_1',
        questionId,
        skillId,
        selectedOptionId,
        submittedCode,
        timeSpentSeconds = 10,
        telemetry = {},
      } = req.body;

      // 1. Fetch Question
      const question = await Question.findById(questionId);
      if (!question) {
        return res.status(404).json({ success: false, message: 'Question not found' });
      }

      // 2. Evaluate correctness
      let isCorrect = false;
      let selectedOption = null;

      if (question.questionType === 'mcq') {
        selectedOption = question.options.find((opt) => opt.id === selectedOptionId);
        isCorrect = selectedOption ? selectedOption.isCorrect : false;
      } else {
        // Simple code/text submission validation
        isCorrect = Boolean(submittedCode && submittedCode.trim().length > 10);
      }

      // 3. Run Anti-Cheating Behavioral Audit
      const antiCheatResult = AntiCheatService.evaluateSubmission({
        telemetry,
        timeSpentSeconds,
        questionDifficulty: question.difficulty,
        submittedAnswer: selectedOptionId || submittedCode,
      });

      // 4. Log Session Event for Audit Trail
      await SessionLog.create({
        userId,
        questionId,
        skillId: question.skillId,
        timeSpentSeconds,
        antiCheatTelemetry: telemetry,
        suspicionScore: antiCheatResult.suspicionScore,
        suspicionFlags: antiCheatResult.flags,
        isCorrect,
        submittedAnswer: selectedOptionId || submittedCode,
      });

      // 5. Fetch and Update Student Mastery using Bayesian Knowledge Tracing
      let mastery = await StudentMastery.findOne({ userId, skillId: question.skillId });
      if (!mastery) {
        mastery = new StudentMastery({ userId, skillId: question.skillId });
      }

      const adaptation = AdaptiveEngine.evaluateAdaptation(mastery, isCorrect);

      // Save updated values to database
      mastery.masteryProbability = adaptation.updatedMastery;
      mastery.consecutiveCorrect = adaptation.consecutiveCorrect;
      mastery.consecutiveIncorrect = adaptation.consecutiveIncorrect;
      mastery.currentAssignedDifficulty = adaptation.nextDifficulty;
      mastery.totalAttempts += 1;
      if (isCorrect) mastery.correctAttempts += 1;
      mastery.isRemediating = adaptation.needsRemediation;
      if (adaptation.needsRemediation) {
        mastery.remediationTriggeredAt = new Date();
      }
      mastery.lastPracticedAt = new Date();
      await mastery.save();

      // 6. Find correct option explanation to guide the student
      const correctOption = question.options.find((opt) => opt.isCorrect);

      return res.json({
        success: true,
        data: {
          isCorrect,
          correctOptionId: correctOption ? correctOption.id : null,
          explanation: selectedOption ? selectedOption.explanation : question.detailedExplanation,
          detailedExplanation: question.detailedExplanation,
          updatedMastery: {
            probability: adaptation.updatedMastery,
            percentage: Number((adaptation.updatedMastery * 100).toFixed(1)),
            nextDifficulty: adaptation.nextDifficulty,
            consecutiveErrors: adaptation.consecutiveIncorrect,
            consecutiveCorrect: adaptation.consecutiveCorrect,
            remediationTriggered: adaptation.needsRemediation,
            remediationReason: adaptation.remediationReason,
          },
          antiCheatAudit: {
            suspicionScore: antiCheatResult.suspicionScore,
            integrityLevel: antiCheatResult.integrityLevel,
            flags: antiCheatResult.flags,
          },
        },
      });
    } catch (err) {
      console.error(`[submitAnswer Error] ${err.message}`);
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  /**
   * Analytics and student mastery overview
   */
  static async getStudentAnalytics(req, res) {
    try {
      const { userId = 'demo_student_1' } = req.query;

      const masteries = await StudentMastery.find({ userId }).lean();
      const logs = await SessionLog.find({ userId }).sort({ timestamp: -1 }).limit(20).lean();

      const totalAttempts = masteries.reduce((acc, m) => acc + (m.totalAttempts || 0), 0);
      const totalCorrect = masteries.reduce((acc, m) => acc + (m.correctAttempts || 0), 0);
      const accuracyRate = totalAttempts > 0 ? Number(((totalCorrect / totalAttempts) * 100).toFixed(1)) : 0;

      // Average cheat risk across recent submissions
      const avgSuspicion = logs.length > 0
        ? Number((logs.reduce((acc, l) => acc + (l.suspicionScore || 0), 0) / logs.length).toFixed(2))
        : 0;

      return res.json({
        success: true,
        data: {
          userId,
          totalAttempts,
          totalCorrect,
          accuracyRate,
          integrityScore: Math.round((1 - avgSuspicion) * 100),
          masteryBreakdown: masteries.map((m) => ({
            skillId: m.skillId,
            masteryScore: Number((m.masteryProbability * 100).toFixed(1)),
            currentDifficulty: m.currentAssignedDifficulty,
            consecutiveErrors: m.consecutiveIncorrect,
            isRemediating: m.isRemediating,
          })),
          recentSessionLogs: logs.slice(0, 5),
        },
      });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  }
}

