import { Router } from 'express';
import { getSimulatedReadings, logHazard, getHazardLogs } from '../controllers/hazardController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = Router();

router.get('/', authMiddleware, getSimulatedReadings);
router.post('/log', authMiddleware, logHazard);
router.get('/logs', authMiddleware, getHazardLogs);

export default router;
