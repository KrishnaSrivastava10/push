import mongoose from 'mongoose';

const emergencyContactSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    fireDept: { type: String, required: true },
    gasAgency: { type: String, required: true },
    ambulance: { type: String, required: true }
  },
  { timestamps: true }
);

export const EmergencyContact = mongoose.model('EmergencyContact', emergencyContactSchema);
