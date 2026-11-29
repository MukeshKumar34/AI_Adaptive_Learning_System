import { Router } from 'express';
import { WorkflowController } from '../controllers/workflowController.js';

const router = Router();

router.get('/courses', WorkflowController.getCourses);
router.get('/initial-assessment', WorkflowController.getInitialAssessment);
router.post('/initial-assessment/submit', WorkflowController.submitInitialAssessment);
router.get('/study-content/:skillId', WorkflowController.getStudyContent);
router.get('/recommendation', WorkflowController.getRecommendation);

export default router;

