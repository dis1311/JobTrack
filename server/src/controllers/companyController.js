import { storage } from '../data/storageAdapter.js';

export const getCompanies = async (req, res) => {
  try {
    const companies = await storage.getCompanies();
    res.json({ success: true, count: companies.length, data: companies });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createCompany = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) {
      return res.status(400).json({ success: false, message: 'Company name is required' });
    }
    const company = await storage.createCompany(req.body);
    res.status(201).json({ success: true, data: company, message: 'Company added successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateCompany = async (req, res) => {
  try {
    const company = await storage.updateCompany(req.params.id, req.body);
    if (!company) {
      return res.status(404).json({ success: false, message: 'Company not found' });
    }
    res.json({ success: true, data: company, message: 'Company updated successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteCompany = async (req, res) => {
  try {
    const success = await storage.deleteCompany(req.params.id);
    if (!success) {
      return res.status(404).json({ success: false, message: 'Company not found' });
    }
    res.json({ success: true, message: 'Company removed successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
