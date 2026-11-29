import mongoose from 'mongoose';

const studentMasterySchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
    index: true,
  },
  skillId: {
    type: String,
    required: true,
    index: true,
  },
  // Bayesian Knowledge Tracing (BKT) Probability of Mastery: P(L_t) between 0.0 and 1.0
  masteryProbability: {
    type: Number,
    required: true,
    default: 0.1, // Initial prior P(L_0)
    min: 0,
    max: 1,
  },
  // BKT parameters calibrated per student/skill:
  bktParams: {
    pTransit: { type: Number, default: 0.15 }, // P(T): Prob of learning during an opportunity
    pGuess: { type: Number, default: 0.20 },   // P(G): Prob of guessing correctly without mastery
    pSlip: { type: Number, default: 0.10 },    // P(S): Prob of slipping/making a typo despite mastery
  },
  // Streak tracking for dynamic triggers
  consecutiveIncorrect: {
    type: Number,
    default: 0,
  },
  consecutiveCorrect: {
    type: Number,
    default: 0,
  },
  totalAttempts: {
    type: Number,
    default: 0,
  },
  correctAttempts: {
    type: Number,
    default: 0,
  },
  currentAssignedDifficulty: {
    type: Number,
    default: 3, // Current dynamic difficulty scale (1 - 10)
    min: 1,
    max: 10,
  },
  // Remediation status
  isRemediating: {
    type: Boolean,
    default: false,
  },
  remediationTriggeredAt: {
    type: Date,
  },
  lastPracticedAt: {
    type: Date,
    default: Date.now,
  },
});

// Composite index to quickly lookup a student's mastery in a specific skill
studentMasterySchema.index({ userId: 1, skillId: 1 }, { unique: true });

export const StudentMastery = mongoose.model('StudentMastery', studentMasterySchema);

