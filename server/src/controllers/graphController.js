import { KnowledgeGraphService } from '../services/knowledgeGraphService.js';

export class GraphController {
  static async getGraph(req, res) {
    try {
      const { userId = 'demo_student_1' } = req.query;
      const graphData = await KnowledgeGraphService.getStudentSkillGraph(userId);
      return res.json({ success: true, data: graphData });
    } catch (err) {
      console.error(`[getGraph Error] ${err.message}`);
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  static async seedGraph(req, res) {
    try {
      await KnowledgeGraphService.seedInitialGraph();
      return res.json({ success: true, message: 'Skill graph seeded successfully.' });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  }
}

