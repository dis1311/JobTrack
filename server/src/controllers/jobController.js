import { storage } from '../data/storageAdapter.js';

export const getJobs = async (req, res) => {
  try {
    const jobs = await storage.getJobs(req.query);
    res.json({ success: true, count: jobs.length, data: jobs });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getJobById = async (req, res) => {
  try {
    const job = await storage.getJobById(req.params.id);
    if (!job) {
      return res.status(404).json({ success: false, message: 'Job application not found' });
    }
    res.json({ success: true, data: job });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createJob = async (req, res) => {
  try {
    const { title, company } = req.body;
    if (!title || !company) {
      return res.status(400).json({ success: false, message: 'Job title and company name are required' });
    }
    const job = await storage.createJob(req.body);
    res.status(201).json({ success: true, data: job, message: 'Job application created successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateJob = async (req, res) => {
  try {
    const job = await storage.updateJob(req.params.id, req.body);
    if (!job) {
      return res.status(404).json({ success: false, message: 'Job application not found' });
    }
    res.json({ success: true, data: job, message: 'Job application updated successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteJob = async (req, res) => {
  try {
    const success = await storage.deleteJob(req.params.id);
    if (!success) {
      return res.status(404).json({ success: false, message: 'Job application not found' });
    }
    res.json({ success: true, message: 'Job application removed successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const bulkImportJobs = async (req, res) => {
  try {
    const { jobs } = req.body;
    if (!jobs || !Array.isArray(jobs)) {
      return res.status(400).json({ success: false, message: 'Invalid payload: jobs array required' });
    }
    const result = await storage.bulkImportJobs(jobs);
    res.json(result);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
