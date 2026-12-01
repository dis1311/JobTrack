import express from 'express';
import { getAnalytics, resetSeedData } from '../controllers/analyticsController.js';

const router = express.Router();

router.get('/', getAnalytics);
router.post('/reset-seed', resetSeedData);

export default router;
