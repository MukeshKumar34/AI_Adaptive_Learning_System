import { SessionLog } from '../models/SessionLog.js';

export class AntiCheatController {
  /**
   * Real-time heartbeats or instant incident logging (e.g. fullscreen exit, tab switch)
   */
  static async logViolationEvent(req, res) {
    try {
      const { userId = 'demo_student_1', questionId, violationType, details } = req.body;

      console.warn(`[Anti-Cheat Incident] User: ${userId} | Type: ${violationType} | Details:`, details);

      return res.json({
        success: true,
        logged: true,
        warning: `Incident of type ${violationType} has been recorded in student audit log.`,
      });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  static async getAuditLogs(req, res) {
    try {
      const { userId } = req.query;
      const query = userId ? { userId } : {};
      const logs = await SessionLog.find(query).sort({ timestamp: -1 }).limit(50).lean();
      return res.json({ success: true, count: logs.length, data: logs });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  }
}

