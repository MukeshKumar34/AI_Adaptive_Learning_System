import { Router } from 'express';
import { AntiCheatController } from '../controllers/antiCheatController.js';

const router = Router();

router.post('/log-event', AntiCheatController.logViolationEvent);
router.get('/audit-logs', AntiCheatController.getAuditLogs);

export default router;

