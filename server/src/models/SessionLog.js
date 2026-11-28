import mongoose from 'mongoose';

const sessionLogSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
    index: true,
  },
  questionId: {
    type: String,
    required: true,
  },
  skillId: {
    type: String,
    required: true,
  },
  timeSpentSeconds: {
    type: Number,
    required: true,
  },
  // Anti-cheating telemetry captured from browser events
  antiCheatTelemetry: {
    tabSwitchesCount: { type: Number, default: 0 },
    windowBlurCount: { type: Number, default: 0 },
    pasteEventsCount: { type: Number, default: 0 },
    pastedCharCount: { type: Number, default: 0 },
    keystrokeCount: { type: Number, default: 0 },
    averageKeystrokeIntervalMs: { type: Number, default: 0 },
    fullscreenExits: { type: Number, default: 0 },
  },
  // Calculated cheat risk score from 0.0 (Clean) to 1.0 (High likelihood of cheating)
  suspicionScore: {
    type: Number,
    default: 0.0,
    min: 0.0,
    max: 1.0,
  },
  suspicionFlags: [
    {
      type: String,
    },
  ],
  isCorrect: {
    type: Boolean,
    required: true,
  },
  submittedAnswer: {
    type: mongoose.Schema.Types.Mixed,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

export const SessionLog = mongoose.model('SessionLog', sessionLogSchema);

