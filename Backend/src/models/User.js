import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  overallSkillRating: {
    type: Number,
    default: 1000, // Elo rating baseline
  },
  learningGoal: {
    type: String,
    default: 'Data Structures & Algorithms',
  },
  totalQuestionsSolved: {
    type: Number,
    default: 0,
  },
  integrityRating: {
    type: Number,
    default: 100, // 0 - 100 scale based on anti-cheat audits
    min: 0,
    max: 100,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export const User = mongoose.model('User', userSchema);

