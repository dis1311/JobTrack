import express from 'express';
import {
  getJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob,
  bulkImportJobs,
} from '../controllers/jobController.js';

const router = express.Router();

router.route('/').get(getJobs).post(createJob);
router.post('/bulk-import', bulkImportJobs);
router.route('/:id').get(getJobById).put(updateJob).delete(deleteJob);

export default router;
