import express from 'express';
import {
  getReminders,
  createReminder,
  updateReminder,
  deleteReminder,
  getEmailTemplates,
} from '../controllers/reminderController.js';

const router = express.Router();

router.route('/').get(getReminders).post(createReminder);
router.route('/templates').get(getEmailTemplates);
router.route('/:id').put(updateReminder).delete(deleteReminder);

export default router;
