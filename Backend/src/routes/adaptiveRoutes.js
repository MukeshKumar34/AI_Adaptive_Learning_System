import { Router } from 'express';
import { AdaptiveController } from '../controllers/adaptiveController.js';

const router = Router();

router.get('/next-question', AdaptiveController.getNextQuestion);
router.post('/submit-answer', AdaptiveController.submitAnswer);
router.get('/analytics', AdaptiveController.getStudentAnalytics);

export default router;

