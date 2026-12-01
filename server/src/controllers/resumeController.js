import { storage } from '../data/storageAdapter.js';

export const getResumes = async (req, res) => {
  try {
    const resumes = await storage.getResumes();
    res.json({ success: true, count: resumes.length, data: resumes });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createResume = async (req, res) => {
  try {
    const { title, version } = req.body;
    if (!title) {
      return res.status(400).json({ success: false, message: 'Resume title is required' });
    }
    const resume = await storage.createResume(req.body);
    res.status(201).json({ success: true, data: resume, message: 'Resume version saved' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateResume = async (req, res) => {
  try {
    const resume = await storage.updateResume(req.params.id, req.body);
    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume version not found' });
    }
    res.json({ success: true, data: resume, message: 'Resume updated successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteResume = async (req, res) => {
  try {
    const success = await storage.deleteResume(req.params.id);
    if (!success) {
      return res.status(404).json({ success: false, message: 'Resume version not found' });
    }
    res.json({ success: true, message: 'Resume version removed successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
