import { SkillNode } from '../models/SkillNode.js';
import { StudentMastery } from '../models/StudentMastery.js';

// Predefined curriculum graph data for instant seeding
export const DEFAULT_SKILL_GRAPH = [
  {
    skillId: 'variables_and_types',
    title: 'Variables & Data Types',
    category: 'Foundations',
    baseDifficulty: 1,
    prerequisites: [],
    learningObjectives: ['Primitive types', 'Memory representation', 'Variable declarations'],
  },
  {
    skillId: 'control_flow',
    title: 'Control Flow & Loops',
    category: 'Foundations',
    baseDifficulty: 2,
    prerequisites: ['variables_and_types'],
    learningObjectives: ['If-else conditionals', 'For loops', 'While loops'],
  },
  {
    skillId: 'functions_scope',
    title: 'Functions & Execution Context',
    category: 'Foundations',
    baseDifficulty: 3,
    prerequisites: ['control_flow'],
    learningObjectives: ['Function parameters', 'Return values', 'Lexical scope'],
  },
  {
    skillId: 'call_stack_memory',
    title: 'Call Stack & Stack Frames',
    category: 'Core Computer Science',
    baseDifficulty: 4,
    prerequisites: ['functions_scope'],
    learningObjectives: ['LIFO stack frame lifecycle', 'Call stack overflow', 'Activation records'],
  },
  {
    skillId: 'recursion_base_cases',
    title: 'Recursion: Base Cases & Termination',
    category: 'Algorithms',
    baseDifficulty: 4,
    prerequisites: ['functions_scope', 'call_stack_memory'],
    learningObjectives: ['Termination conditions', 'Preventing infinite loops', 'Guard clauses'],
  },
  {
    skillId: 'recursion_fundamentals',
    title: 'Recursion: Call Tree & Decomposition',
    category: 'Algorithms',
    baseDifficulty: 5,
    prerequisites: ['recursion_base_cases', 'call_stack_memory'],
    learningObjectives: ['Inductive reasoning', 'Subproblem reduction', 'Call tree tracing'],
  },
  {
    skillId: 'divide_and_conquer',
    title: 'Divide and Conquer Algorithms',
    category: 'Advanced Algorithms',
    baseDifficulty: 7,
    prerequisites: ['recursion_fundamentals'],
    learningObjectives: ['Merge sort mechanics', 'Binary search decomposition', 'Recurrence relations'],
  },
  {
    skillId: 'dynamic_programming',
    title: 'Dynamic Programming & Memoization',
    category: 'Advanced Algorithms',
    baseDifficulty: 9,
    prerequisites: ['divide_and_conquer'],
    learningObjectives: ['Overlapping subproblems', 'Top-down memoization', 'Bottom-up tabulation'],
  },
];

export class KnowledgeGraphService {
  /**
   * Seed default skill nodes if database is empty
   */
  static async seedInitialGraph() {
    try {
      const count = await SkillNode.countDocuments();
      if (count === 0) {
        await SkillNode.insertMany(DEFAULT_SKILL_GRAPH);
        console.log('[Knowledge Graph] Seeded initial skill nodes successfully.');
      }
    } catch (err) {
      console.warn(`[Knowledge Graph Seed Warning] ${err.message}`);
    }
  }

  /**
   * Get complete graph decorated with a student's personal mastery data for React Flow
   */
  static async getStudentSkillGraph(userId) {
    let nodes = await SkillNode.find({}).lean();
    if (!nodes || nodes.length === 0) {
      nodes = DEFAULT_SKILL_GRAPH;
    }

    const masteryList = await StudentMastery.find({ userId }).lean();
    const masteryMap = new Map(masteryList.map((m) => [m.skillId, m]));

    // Format nodes for React Flow visualizer
    const flowNodes = nodes.map((node, index) => {
      const mastery = masteryMap.get(node.skillId);
      const masteryScore = mastery ? mastery.masteryProbability : 0.0;
      const isRemediating = mastery ? mastery.isRemediating : false;

      // Status determination
      let status = 'locked';
      if (node.prerequisites.length === 0) {
        status = masteryScore >= 0.8 ? 'mastered' : 'active';
      } else {
        const prereqsMastered = node.prerequisites.every((prereqId) => {
          const pMastery = masteryMap.get(prereqId);
          return pMastery && pMastery.masteryProbability >= 0.7;
        });

        if (prereqsMastered) {
          status = masteryScore >= 0.8 ? 'mastered' : 'active';
        } else {
          status = 'locked';
        }
      }

      if (isRemediating) {
        status = 'remediating';
      }

      // Arrange nodes in grid layers for visual DAG layout
      const xCol = (node.baseDifficulty - 1) * 220 + 50;
      const yRow = (index % 3) * 160 + 80;

      return {
        id: node.skillId,
        type: 'skillNode',
        position: { x: xCol, y: yRow },
        data: {
          skillId: node.skillId,
          title: node.title,
          category: node.category,
          baseDifficulty: node.baseDifficulty,
          masteryScore: Number((masteryScore * 100).toFixed(1)),
          status, // 'locked' | 'active' | 'mastered' | 'remediating'
          consecutiveErrors: mastery ? mastery.consecutiveIncorrect : 0,
          currentDifficulty: mastery ? mastery.currentAssignedDifficulty : node.baseDifficulty,
        },
      };
    });

    // Edges representing prerequisite relationships
    const flowEdges = [];
    nodes.forEach((node) => {
      node.prerequisites.forEach((prereqId) => {
        flowEdges.push({
          id: `e-${prereqId}-${node.skillId}`,
          source: prereqId,
          target: node.skillId,
          animated: true,
          style: { stroke: '#6366f1', strokeWidth: 2 },
        });
      });
    });

    return { nodes: flowNodes, edges: flowEdges };
  }

  /**
   * Find weak prerequisites when student struggles with a concept
   */
  static async findWeakPrerequisite(userId, skillId) {
    const node = await SkillNode.findOne({ skillId }).lean();
    if (!node || !node.prerequisites || node.prerequisites.length === 0) {
      return null;
    }

    // Check student mastery on all prerequisites
    const prereqMasteries = await StudentMastery.find({
      userId,
      skillId: { $in: node.prerequisites },
    }).lean();

    const masteryMap = new Map(prereqMasteries.map((m) => [m.skillId, m.masteryProbability]));

    // Find prerequisite with lowest mastery
    let lowestSkillId = null;
    let lowestScore = 1.0;

    for (const prereqId of node.prerequisites) {
      const score = masteryMap.get(prereqId) ?? 0.0;
      if (score < lowestScore) {
        lowestScore = score;
        lowestSkillId = prereqId;
      }
    }

    if (lowestSkillId && lowestScore < 0.7) {
      const weakNode = await SkillNode.findOne({ skillId: lowestSkillId }).lean();
      return weakNode;
    }

    return null;
  }
}

