import { storage } from '../data/storageAdapter.js';

export const getInterviews = async (req, res) => {
  try {
    const interviews = await storage.getInterviews();
    res.json({ success: true, count: interviews.length, data: interviews });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createInterview = async (req, res) => {
  try {
    const { company, role, date } = req.body;
    if (!company || !role || !date) {
      return res.status(400).json({ success: false, message: 'Company, role and date are required' });
    }
    const interview = await storage.createInterview(req.body);
    res.status(201).json({ success: true, data: interview, message: 'Interview scheduled successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateInterview = async (req, res) => {
  try {
    const interview = await storage.updateInterview(req.params.id, req.body);
    if (!interview) {
      return res.status(404).json({ success: false, message: 'Interview not found' });
    }
    res.json({ success: true, data: interview, message: 'Interview updated successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteInterview = async (req, res) => {
  try {
    const success = await storage.deleteInterview(req.params.id);
    if (!success) {
      return res.status(404).json({ success: false, message: 'Interview not found' });
    }
    res.json({ success: true, message: 'Interview removed successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
