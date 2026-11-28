import mongoose from 'mongoose';

const questionSchema = new mongoose.Schema({
  skillId: {
    type: String,
    required: true,
    index: true,
  },
  title: {
    type: String,
    required: true,
  },
  prompt: {
    type: String,
    required: true,
  },
  questionType: {
    type: String,
    enum: ['mcq', 'code_fill', 'code_sandbox', 'conceptual_boolean'],
    default: 'mcq',
  },
  difficulty: {
    type: Number,
    required: true,
    min: 1,
    max: 10,
    index: true,
  },
  options: [
    {
      id: String,
      text: String,
      isCorrect: Boolean,
      explanation: String,
    },
  ],
  codeStarter: {
    type: String,
    default: '',
  },
  testCases: [
    {
      input: String,
      expectedOutput: String,
      isHidden: { type: Boolean, default: false },
    },
  ],
  hints: [
    {
      order: Number,
      text: String,
    },
  ],
  detailedExplanation: {
    type: String,
    default: '',
  },
  generatedByAI: {
    type: Boolean,
    default: false,
  },
  aiPromptContext: {
    targetWeakness: String,
    studentId: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export const Question = mongoose.model('Question', questionSchema);

