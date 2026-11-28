import { Router } from 'express';
import { GraphController } from '../controllers/graphController.js';

const router = Router();

router.get('/', GraphController.getGraph);
router.post('/seed', GraphController.seedGraph);

export default router;

