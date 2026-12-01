import express from 'express';
import {
  getResumes,
  createResume,
  updateResume,
  deleteResume,
} from '../controllers/resumeController.js';

const router = express.Router();

router.route('/').get(getResumes).post(createResume);
router.route('/:id').put(updateResume).delete(deleteResume);

export default router;
