import mongoose from 'mongoose';

const hazardLogSchema = new mongoose.Schema(
  {
    gasLevel: { type: Number, required: true },
    smokeLevel: { type: Number, required: true },
    temperatureLevel: { type: Number, required: true },
    detectedHazard: { type: String, enum: ['Gas Leak', 'Smoke', 'High Temperature', 'None'], default: 'None' },
    timestamp: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

export const HazardLog = mongoose.model('HazardLog', hazardLogSchema);
