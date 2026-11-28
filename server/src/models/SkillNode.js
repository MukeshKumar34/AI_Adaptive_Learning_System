import mongoose from 'mongoose';

const skillNodeSchema = new mongoose.Schema({
  skillId: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    index: true,
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    default: '',
  },
  category: {
    type: String,
    required: true,
    index: true,
  },
  // Base difficulty level (1 - 10)
  baseDifficulty: {
    type: Number,
    required: true,
    min: 1,
    max: 10,
    default: 5,
  },
  // DAG Directed Acyclic Graph prerequisites (skills student must grasp first)
  prerequisites: [
    {
      type: String, // references skillId
    },
  ],
  learningObjectives: [
    {
      type: String,
    },
  ],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export const SkillNode = mongoose.model('SkillNode', skillNodeSchema);

