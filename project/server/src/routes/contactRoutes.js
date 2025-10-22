import { Router } from 'express';
import { getContacts, upsertContacts } from '../controllers/contactController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = Router();

router.get('/', authMiddleware, getContacts);
router.post('/', authMiddleware, upsertContacts);

export default router;
