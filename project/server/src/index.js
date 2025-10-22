import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { env } from './config/env.js';
import authRoutes from './routes/authRoutes.js';
import bookingRoutes from './routes/bookingRoutes.js';
import hazardRoutes from './routes/hazardRoutes.js';
import contactRoutes from './routes/contactRoutes.js';

const app = express();

app.use(cors({ origin: env.CLIENT_URL, credentials: true }));
app.use(helmet());
app.use(express.json());
app.use(morgan('dev'));

app.get('/', (_req, res) => res.send('API running'));
app.use('/api/auth', authRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/hazards', hazardRoutes);
app.use('/api/contacts', contactRoutes);

async function start() {
  try {
    await mongoose.connect(env.MONGO_URI);
    app.listen(env.PORT, () => console.log(`Server listening on http://localhost:${env.PORT}`));
  } catch (err) {
    console.error('Failed to start server', err);
    process.exit(1);
  }
}

start();
