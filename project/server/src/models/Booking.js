import mongoose from 'mongoose';
import { v4 as uuidv4 } from 'uuid';

const bookingSchema = new mongoose.Schema(
  {
    bookingId: { type: String, default: uuidv4, unique: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    phone: { type: String, required: true },
    address: { type: String, required: true },
    cylinderType: { type: String, enum: ['Domestic', 'Commercial'], required: true },
    company: { type: String, enum: ['HP Gas', 'Bharat Gas', 'Indane Gas'], required: true },
    slot: { type: String, required: true },
    date: { type: Date, required: true },
    quantity: { type: Number, required: true, min: 1 },
    location: { type: String, required: true },
    paymentMode: { type: String, enum: ['Cash', 'UPI', 'Online'], required: true },
    paymentStatus: { type: String, enum: ['Pending', 'Paid', 'Failed'], default: 'Pending' },
    status: { type: String, enum: ['Pending', 'Delivered', 'On-Hold', 'Cancelled'], default: 'Pending' }
  },
  { timestamps: { createdAt: 'createdAt', updatedAt: 'updatedAt' } }
);

export const Booking = mongoose.model('Booking', bookingSchema);
