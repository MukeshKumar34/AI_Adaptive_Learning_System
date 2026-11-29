import { User } from '../models/User.js';
import { StudentMastery } from '../models/StudentMastery.js';

export class AuthController {
  /**
   * Register a new student account
   */
  static async register(req, res) {
    try {
      const { name, email, courseId = 'dsa_core', courseTitle } = req.body;

      if (!name || !email) {
        return res.status(400).json({ success: false, message: 'Name and email are required.' });
      }

      const normalizedEmail = email.toLowerCase().trim();
      let user = await User.findOne({ email: normalizedEmail });

      if (user) {
        // Update course if changed
        user.name = name;
        user.learningGoal = courseTitle || user.learningGoal;
        await user.save();
      } else {
        user = await User.create({
          name: name.trim(),
          email: normalizedEmail,
          learningGoal: courseTitle || 'Data Structures & Algorithms',
          overallSkillRating: 1000,
          integrityRating: 100,
        });
      }

      // Initialize default mastery records if not present
      const userId = user._id.toString();
      const existingMastery = await StudentMastery.findOne({ userId });
      if (!existingMastery) {
        await StudentMastery.create({
          userId,
          skillId: 'recursion_fundamentals',
          masteryProbability: 0.20,
          currentAssignedDifficulty: 4,
        });
      }

      return res.json({
        success: true,
        message: 'Account registered successfully.',
        data: {
          userId: user._id.toString(),
          userName: user.name,
          email: user.email,
          courseId,
          courseTitle: user.learningGoal,
          overallSkillRating: user.overallSkillRating,
          integrityRating: user.integrityRating,
        },
      });
    } catch (err) {
      console.error('[Register Error]:', err);
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  /**
   * Login an existing student
   */
  static async login(req, res) {
    try {
      const { email } = req.body;

      if (!email) {
        return res.status(400).json({ success: false, message: 'Email is required.' });
      }

      const normalizedEmail = email.toLowerCase().trim();
      let user = await User.findOne({ email: normalizedEmail });

      if (!user) {
        // Auto-provision demo student if email matches or create default
        user = await User.create({
          name: normalizedEmail.split('@')[0],
          email: normalizedEmail,
          learningGoal: 'Data Structures & Algorithms: Recursion to DP',
          overallSkillRating: 1000,
          integrityRating: 100,
        });
      }

      return res.json({
        success: true,
        message: 'Login successful.',
        data: {
          userId: user._id.toString(),
          userName: user.name,
          email: user.email,
          courseId: 'dsa_core',
          courseTitle: user.learningGoal,
          overallSkillRating: user.overallSkillRating,
          integrityRating: user.integrityRating,
        },
      });
    } catch (err) {
      console.error('[Login Error]:', err);
      return res.status(500).json({ success: false, message: err.message });
    }
  }
}
