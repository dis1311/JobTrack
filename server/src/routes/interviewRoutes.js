import express from 'express';
import {
  getInterviews,
  createInterview,
  updateInterview,
  deleteInterview,
} from '../controllers/interviewController.js';

const router = express.Router();

router.route('/').get(getInterviews).post(createInterview);
router.route('/:id').put(updateInterview).delete(deleteInterview);

export default router;
