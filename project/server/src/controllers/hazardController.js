import { HazardLog } from '../models/HazardLog.js';

function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function detectHazard(gas, smoke, temp) {
  if (gas > 70) return 'Gas Leak';
  if (smoke > 60) return 'Smoke';
  if (temp > 75) return 'High Temperature';
  return 'None';
}

export async function getSimulatedReadings(req, res) {
  const gasLevel = randomBetween(0, 100);
  const smokeLevel = randomBetween(0, 100);
  const temperatureLevel = randomBetween(20, 100);
  const detectedHazard = detectHazard(gasLevel, smokeLevel, temperatureLevel);
  res.json({ gasLevel, smokeLevel, temperatureLevel, detectedHazard, timestamp: Date.now() });
}

export async function logHazard(req, res) {
  try {
    const { gasLevel, smokeLevel, temperatureLevel } = req.body;
    const detectedHazard = detectHazard(gasLevel, smokeLevel, temperatureLevel);
    const log = await HazardLog.create({ gasLevel, smokeLevel, temperatureLevel, detectedHazard });
    res.status(201).json(log);
  } catch (err) {
    res.status(500).json({ message: 'Failed to log hazard', error: err.message });
  }
}

export async function getHazardLogs(req, res) {
  try {
    const logs = await HazardLog.find().sort({ createdAt: -1 }).limit(100);
    res.json(logs);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch hazard logs', error: err.message });
  }
}
