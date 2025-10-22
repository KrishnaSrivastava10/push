import Joi from 'joi';
import { Booking } from '../models/Booking.js';

const bookingSchema = Joi.object({
  userId: Joi.string().required(),
  name: Joi.string().required(),
  phone: Joi.string().required(),
  address: Joi.string().required(),
  cylinderType: Joi.string().valid('Domestic', 'Commercial').required(),
  company: Joi.string().valid('HP Gas', 'Bharat Gas', 'Indane Gas').required(),
  slot: Joi.string().required(),
  date: Joi.date().required(),
  quantity: Joi.number().integer().min(1).required(),
  location: Joi.string().required(),
  paymentMode: Joi.string().valid('Cash', 'UPI', 'Online').required(),
  paymentStatus: Joi.string().valid('Pending', 'Paid', 'Failed').default('Pending'),
  status: Joi.string().valid('Pending', 'Delivered', 'On-Hold', 'Cancelled').default('Pending')
});

export async function createBooking(req, res) {
  try {
    const { error, value } = bookingSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.message });
    const booking = await Booking.create(value);
    res.status(201).json(booking);
  } catch (err) {
    res.status(500).json({ message: 'Failed to create booking', error: err.message });
  }
}

export async function getBookingsByUser(req, res) {
  try {
    const { userId } = req.params;
    const bookings = await Booking.find({ userId }).sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch bookings', error: err.message });
  }
}

export async function updateBooking(req, res) {
  try {
    const { id } = req.params;
    const updates = req.body || {};
    const booking = await Booking.findByIdAndUpdate(id, updates, { new: true });
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    res.json(booking);
  } catch (err) {
    res.status(500).json({ message: 'Failed to update booking', error: err.message });
  }
}
