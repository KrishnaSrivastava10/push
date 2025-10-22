import { Router } from 'express';
import { createBooking, getBookingsByUser, updateBooking } from '../controllers/bookingController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = Router();

router.post('/', authMiddleware, createBooking);
router.get('/:userId', authMiddleware, getBookingsByUser);
router.patch('/:id', authMiddleware, updateBooking);

export default router;
