import express from 'express';
import {
  getCompanies,
  createCompany,
  updateCompany,
  deleteCompany,
} from '../controllers/companyController.js';

const router = express.Router();

router.route('/').get(getCompanies).post(createCompany);
router.route('/:id').put(updateCompany).delete(deleteCompany);

export default router;
