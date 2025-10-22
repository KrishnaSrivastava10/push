import Joi from 'joi';
import { User } from '../models/User.js';
import { hashPassword, comparePassword } from '../utils/password.js';
import { signJwt } from '../utils/jwt.js';

const passwordSchema = Joi.string()
  .min(5)
  .max(15)
  .regex(/^(?=.*[A-Za-z])(?=.*\d)(?=.*[\W_]).+$/)
  .required();

const registerSchema = Joi.object({
  name: Joi.string().required(),
  email: Joi.string().email().required(),
  username: Joi.string().alphanum().min(3).max(30).required(),
  password: passwordSchema,
  phone: Joi.string().required(),
  address: Joi.string().required()
});

const loginSchema = Joi.object({
  username: Joi.string().required(),
  password: Joi.string().required()
});

export async function register(req, res) {
  try {
    const { error, value } = registerSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.message });

    const exists = await User.findOne({ $or: [{ email: value.email }, { username: value.username }] });
    if (exists) return res.status(409).json({ message: 'User already exists' });

    const passwordHash = await hashPassword(value.password);
    const user = await User.create({ ...value, passwordHash });

    const token = signJwt({ userId: user._id, username: user.username });
    res.status(201).json({ token, user: { id: user._id, name: user.name, username: user.username, email: user.email } });
  } catch (err) {
    res.status(500).json({ message: 'Registration failed', error: err.message });
  }
}

export async function login(req, res) {
  try {
    const { error, value } = loginSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.message });

    const user = await User.findOne({ username: value.username });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    const valid = await comparePassword(value.password, user.passwordHash);
    if (!valid) return res.status(401).json({ message: 'Invalid credentials' });

    const token = signJwt({ userId: user._id, username: user.username });
    res.json({ token, user: { id: user._id, name: user.name, username: user.username, email: user.email } });
  } catch (err) {
    res.status(500).json({ message: 'Login failed', error: err.message });
  }
}

export async function forgotPassword(req, res) {
  // Simulated email reset
  const { email } = req.body || {};
  if (!email) return res.status(400).json({ message: 'Email required' });
  const user = await User.findOne({ email });
  if (!user) return res.status(404).json({ message: 'User not found' });
  return res.json({ message: 'Password reset link sent (simulated)' });
}
