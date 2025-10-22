import Joi from 'joi';
import { EmergencyContact } from '../models/EmergencyContact.js';

const contactSchema = Joi.object({
  fireDept: Joi.string().required(),
  gasAgency: Joi.string().required(),
  ambulance: Joi.string().required()
});

export async function getContacts(req, res) {
  try {
    const userId = req.user.userId;
    const contacts = await EmergencyContact.findOne({ userId });
    res.json(contacts || null);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch contacts', error: err.message });
  }
}

export async function upsertContacts(req, res) {
  try {
    const { error, value } = contactSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.message });
    const userId = req.user.userId;
    const contacts = await EmergencyContact.findOneAndUpdate(
      { userId },
      { userId, ...value },
      { new: true, upsert: true }
    );
    res.status(201).json(contacts);
  } catch (err) {
    res.status(500).json({ message: 'Failed to save contacts', error: err.message });
  }
}
