import { storage } from '../data/storageAdapter.js';

export const getReminders = async (req, res) => {
  try {
    const reminders = await storage.getReminders();
    res.json({ success: true, count: reminders.length, data: reminders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createReminder = async (req, res) => {
  try {
    const { title, dueDate } = req.body;
    if (!title || !dueDate) {
      return res.status(400).json({ success: false, message: 'Title and due date are required' });
    }
    const reminder = await storage.createReminder(req.body);
    res.status(201).json({ success: true, data: reminder, message: 'Reminder set successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateReminder = async (req, res) => {
  try {
    const reminder = await storage.updateReminder(req.params.id, req.body);
    if (!reminder) {
      return res.status(404).json({ success: false, message: 'Reminder not found' });
    }
    res.json({ success: true, data: reminder, message: 'Reminder updated successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteReminder = async (req, res) => {
  try {
    const success = await storage.deleteReminder(req.params.id);
    if (!success) {
      return res.status(404).json({ success: false, message: 'Reminder not found' });
    }
    res.json({ success: true, message: 'Reminder removed successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getEmailTemplates = (req, res) => {
  try {
    const templates = storage.getEmailTemplates();
    res.json({ success: true, data: templates });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
