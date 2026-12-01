import { storage } from '../data/storageAdapter.js';
import { getDbStatus } from '../config/db.js';

export const getAnalytics = async (req, res) => {
  try {
    const analytics = await storage.getAnalytics();
    const dbStatus = getDbStatus();
    res.json({ success: true, data: { ...analytics, dbStatus } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const resetSeedData = async (req, res) => {
  try {
    await storage.seedInitialData(true);
    res.json({ success: true, message: 'Sample dataset reset successfully!' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
