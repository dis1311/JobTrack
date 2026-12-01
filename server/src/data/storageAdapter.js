import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { getIsMongoConnected } from '../config/db.js';
import Job from '../models/Job.js';
import Company from '../models/Company.js';
import Interview from '../models/Interview.js';
import Resume from '../models/Resume.js';
import Reminder from '../models/Reminder.js';
import User from '../models/User.js';
import {
  initialJobs,
  initialCompanies,
  initialInterviews,
  initialResumes,
  initialReminders,
  emailTemplates,
} from './seedData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.resolve(__dirname, '../../data');
const DB_FILE = path.join(DATA_DIR, 'jobtrack_db.json');

const generateId = (prefix) =>
  `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Helper to load file DB
const loadFileDb = () => {
  try {
    if (!fs.existsSync(DB_FILE)) {
      const defaultData = {
        jobs: initialJobs,
        companies: initialCompanies,
        interviews: initialInterviews,
        resumes: initialResumes,
        reminders: initialReminders,
        users: [],
      };
      fs.writeFileSync(DB_FILE, JSON.stringify(defaultData, null, 2), 'utf-8');
      return defaultData;
    }
    const raw = fs.readFileSync(DB_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return {
      jobs: parsed.jobs || [],
      companies: parsed.companies || [],
      interviews: parsed.interviews || [],
      resumes: parsed.resumes || [],
      reminders: parsed.reminders || [],
      users: parsed.users || [],
    };
  } catch (err) {
    console.error('Error reading local file DB:', err);
    return {
      jobs: initialJobs,
      companies: initialCompanies,
      interviews: initialInterviews,
      resumes: initialResumes,
      reminders: initialReminders,
      users: [],
    };
  }
};

// Helper to save file DB
const saveFileDb = (data) => {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error saving local file DB:', err);
  }
};

export const storage = {
  // --- SEEDING ---
  async seedInitialData(force = false) {
    if (getIsMongoConnected()) {
      const count = await Job.countDocuments();
      if (count === 0 || force) {
        if (force) {
          await Promise.all([
            Job.deleteMany({}),
            Company.deleteMany({}),
            Interview.deleteMany({}),
            Resume.deleteMany({}),
            Reminder.deleteMany({}),
          ]);
        }
        await Job.insertMany(initialJobs);
        await Company.insertMany(initialCompanies);
        await Interview.insertMany(initialInterviews);
        await Resume.insertMany(initialResumes);
        await Reminder.insertMany(initialReminders);
        console.log('[JobTrack DB] MongoDB seeded with realistic data.');
      }
    } else {
      if (force || !fs.existsSync(DB_FILE)) {
        const db = fs.existsSync(DB_FILE) ? loadFileDb() : { users: [] };
        const defaultData = {
          jobs: initialJobs,
          companies: initialCompanies,
          interviews: initialInterviews,
          resumes: initialResumes,
          reminders: initialReminders,
          users: db.users || [],
        };
        saveFileDb(defaultData);
        console.log('[JobTrack DB] File DB seeded with realistic data.');
      } else {
        // Ensure no demo account remains in existing local DB
        const db = loadFileDb();
        const filteredUsers = (db.users || []).filter((u) => u.email !== 'demo@jobtrack.edu');
        if (filteredUsers.length !== (db.users || []).length) {
          db.users = filteredUsers;
          saveFileDb(db);
        }
      }
    }
  },

  // --- USERS & AUTH ---
  async upsertGoogleUser({ email, name, avatarUrl }) {
    const normalized = String(email || '').trim().toLowerCase();
    const existing = await this.getUserByEmail(normalized);
    if (existing) {
      return await this.updateUser(existing._id, {
        name: existing.name || name,
        avatarUrl: avatarUrl || existing.avatarUrl || '',
        authProvider: existing.authProvider || 'google',
      });
    }
    return await this.createUser({
      name,
      email: normalized,
      passwordHash: '',
      authProvider: 'google',
      avatarUrl: avatarUrl || '',
      role: 'Student',
      targetRole: 'Software Engineer',
      institution: '',
    });
  },

  async getUserByEmail(email) {
    const normalized = String(email || '').trim().toLowerCase();
    if (!normalized) return null;
    if (getIsMongoConnected()) {
      return await User.findOne({ email: normalized }).lean();
    }
    const db = loadFileDb();
    return db.users.find((u) => u.email === normalized) || null;
  },

  async getUserById(id) {
    if (!id) return null;
    if (getIsMongoConnected()) {
      return await User.findById(id).lean();
    }
    const db = loadFileDb();
    return db.users.find((u) => u._id === id || String(u._id) === String(id)) || null;
  },

  async createUser(userData) {
    const normalizedEmail = String(userData.email).trim().toLowerCase();
    const userId = userData._id || generateId('user');
    if (getIsMongoConnected()) {
      const user = await User.create({
        _id: userId,
        ...userData,
        email: normalizedEmail,
      });
      return user.toObject();
    }
    const db = loadFileDb();
    const newUser = {
      _id: userId,
      name: userData.name,
      email: normalizedEmail,
      passwordHash: userData.passwordHash || '',
      authProvider: userData.authProvider || 'local',
      avatarUrl: userData.avatarUrl || '',
      role: userData.role || 'Student',
      targetRole: userData.targetRole || 'Software Engineer',
      institution: userData.institution || '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    db.users.push(newUser);
    saveFileDb(db);
    return newUser;
  },

  async updateUser(id, updateData) {
    if (getIsMongoConnected()) {
      return await User.findByIdAndUpdate(id, updateData, { new: true }).lean();
    }
    const db = loadFileDb();
    const idx = db.users.findIndex((u) => u._id === id || String(u._id) === String(id));
    if (idx === -1) return null;
    db.users[idx] = {
      ...db.users[idx],
      ...updateData,
      updatedAt: new Date().toISOString(),
    };
    saveFileDb(db);
    return db.users[idx];
  },

  // --- JOBS ---
  async getJobs(filters = {}) {
    const { status, platform, search, sort = 'appliedDate_desc' } = filters;

    if (getIsMongoConnected()) {
      const query = {};
      if (status && status !== 'All') query.status = status;
      if (platform && platform !== 'All') query.platform = platform;
      if (search) {
        query.$or = [
          { company: { $regex: search, $options: 'i' } },
          { title: { $regex: search, $options: 'i' } },
          { location: { $regex: search, $options: 'i' } },
        ];
      }

      let sortOptions = { appliedDate: -1 };
      if (sort === 'appliedDate_asc') sortOptions = { appliedDate: 1 };
      if (sort === 'company_asc') sortOptions = { company: 1 };
      if (sort === 'company_desc') sortOptions = { company: -1 };
      if (sort === 'deadline_asc') sortOptions = { deadline: 1 };

      return await Job.find(query).sort(sortOptions).lean();
    } else {
      const db = loadFileDb();
      let jobs = [...db.jobs];

      if (status && status !== 'All') {
        jobs = jobs.filter((j) => j.status === status);
      }
      if (platform && platform !== 'All') {
        jobs = jobs.filter((j) => j.platform === platform);
      }
      if (search) {
        const s = search.toLowerCase();
        jobs = jobs.filter(
          (j) =>
            (j.company && j.company.toLowerCase().includes(s)) ||
            (j.title && j.title.toLowerCase().includes(s)) ||
            (j.location && j.location.toLowerCase().includes(s))
        );
      }

      if (sort === 'appliedDate_asc') {
        jobs.sort((a, b) => new Date(a.appliedDate) - new Date(b.appliedDate));
      } else if (sort === 'company_asc') {
        jobs.sort((a, b) => (a.company || '').localeCompare(b.company || ''));
      } else if (sort === 'company_desc') {
        jobs.sort((a, b) => (b.company || '').localeCompare(a.company || ''));
      } else if (sort === 'deadline_asc') {
        jobs.sort((a, b) => new Date(a.deadline || '9999-12-31') - new Date(b.deadline || '9999-12-31'));
      } else {
        // default appliedDate_desc
        jobs.sort((a, b) => new Date(b.appliedDate) - new Date(a.appliedDate));
      }

      return jobs;
    }
  },

  async getJobById(id) {
    if (getIsMongoConnected()) {
      return await Job.findById(id).lean();
    } else {
      const db = loadFileDb();
      return db.jobs.find((j) => j._id === id || String(j._id) === String(id)) || null;
    }
  },

  async createJob(jobData) {
    if (getIsMongoConnected()) {
      const newJob = new Job({
        _id: jobData._id || generateId('job'),
        ...jobData,
        history: [
          {
            status: jobData.status || 'Applied',
            date: new Date(),
            note: 'Application created',
          },
        ],
      });
      const saved = await newJob.save();

      // If follow-up date provided, auto-create a reminder
      if (jobData.followUpDate) {
        await Reminder.create({
          _id: generateId('rem'),
          title: `Follow up on application for ${jobData.title}`,
          company: jobData.company,
          jobId: saved._id,
          type: 'Follow-up',
          dueDate: jobData.followUpDate,
          priority: jobData.priority || 'Medium',
          notes: 'Auto-scheduled follow up reminder.',
        });
      }

      return saved.toObject();
    } else {
      const db = loadFileDb();
      const newJob = {
        _id: 'job-' + Date.now(),
        ...jobData,
        appliedDate: jobData.appliedDate || new Date().toISOString(),
        history: [
          {
            status: jobData.status || 'Applied',
            date: new Date().toISOString(),
            note: 'Application created',
          },
        ],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      db.jobs.unshift(newJob);

      // Auto-schedule reminder if follow-up requested
      if (jobData.followUpDate) {
        const newReminder = {
          _id: 'rem-' + Date.now(),
          title: `Follow up on application for ${jobData.title}`,
          company: jobData.company,
          jobId: newJob._id,
          type: 'Follow-up',
          dueDate: new Date(jobData.followUpDate).toISOString(),
          priority: jobData.priority || 'Medium',
          isCompleted: false,
          notes: 'Auto-scheduled follow up reminder.',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        db.reminders.unshift(newReminder);
      }

      // Check if company exists, if not create company entry
      const compExists = db.companies.find(
        (c) => c.name.toLowerCase() === (jobData.company || '').toLowerCase()
      );
      if (!compExists && jobData.company) {
        db.companies.push({
          _id: 'comp-' + Date.now(),
          name: jobData.company,
          website: jobData.companyWebsite || '',
          location: jobData.location || '',
          industry: 'Software & Technology',
          rating: 4,
          notes: `Added automatically via application for ${jobData.title}`,
          hrContact: jobData.contactPerson || { name: '', email: '', phone: '' },
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        });
      }

      saveFileDb(db);
      return newJob;
    }
  },

  async updateJob(id, updateData) {
    if (getIsMongoConnected()) {
      const existing = await Job.findById(id);
      if (!existing) return null;

      // Track status change history if status updated
      if (updateData.status && updateData.status !== existing.status) {
        existing.history.push({
          status: updateData.status,
          date: new Date(),
          note: updateData.statusNote || `Status changed to ${updateData.status}`,
        });
      }

      Object.assign(existing, updateData);
      const saved = await existing.save();
      return saved.toObject();
    } else {
      const db = loadFileDb();
      const index = db.jobs.findIndex((j) => j._id === id || String(j._id) === String(id));
      if (index === -1) return null;

      const current = db.jobs[index];
      const history = current.history ? [...current.history] : [];

      if (updateData.status && updateData.status !== current.status) {
        history.push({
          status: updateData.status,
          date: new Date().toISOString(),
          note: updateData.statusNote || `Status changed to ${updateData.status}`,
        });
      }

      const updated = {
        ...current,
        ...updateData,
        history,
        updatedAt: new Date().toISOString(),
      };
      db.jobs[index] = updated;
      saveFileDb(db);
      return updated;
    }
  },

  async deleteJob(id) {
    if (getIsMongoConnected()) {
      const res = await Job.findByIdAndDelete(id);
      return !!res;
    } else {
      const db = loadFileDb();
      const initialLen = db.jobs.length;
      db.jobs = db.jobs.filter((j) => j._id !== id && String(j._id) !== String(id));
      saveFileDb(db);
      return db.jobs.length < initialLen;
    }
  },

  async bulkImportJobs(jobsList) {
    if (!Array.isArray(jobsList) || jobsList.length === 0) {
      return { success: false, message: 'No jobs provided' };
    }

    if (getIsMongoConnected()) {
      const formatted = jobsList.map((j) => ({
        _id: j._id || generateId('job'),
        ...j,
        history: j.history || [{ status: j.status || 'Applied', date: new Date(), note: 'Imported via CSV/Bulk tool' }],
      }));
      const inserted = await Job.insertMany(formatted);
      return { success: true, count: inserted.length, jobs: inserted };
    } else {
      const db = loadFileDb();
      const inserted = [];
      for (const item of jobsList) {
        const newJob = {
          _id: 'job-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5),
          ...item,
          appliedDate: item.appliedDate || new Date().toISOString(),
          tags: item.tags || ['#Imported'],
          history: item.history || [
            {
              status: item.status || 'Applied',
              date: new Date().toISOString(),
              note: 'Imported via CSV / Bulk import tool',
            },
          ],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        db.jobs.unshift(newJob);
        inserted.push(newJob);

        // Ensure company exists
        if (item.company) {
          const compExists = db.companies.find(
            (c) => c.name.toLowerCase() === item.company.toLowerCase()
          );
          if (!compExists) {
            db.companies.push({
              _id: 'comp-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5),
              name: item.company,
              website: item.companyWebsite || '',
              location: item.location || '',
              industry: 'Software & Technology',
              rating: 4,
              notes: 'Added automatically from bulk import',
              hrContact: { name: '', email: '', phone: '' },
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            });
          }
        }
      }
      saveFileDb(db);
      return { success: true, count: inserted.length, jobs: inserted };
    }
  },

  // --- COMPANIES ---
  async getCompanies() {
    if (getIsMongoConnected()) {
      const companies = await Company.find().sort({ name: 1 }).lean();
      const jobs = await Job.find().lean();
      return companies.map((c) => ({
        ...c,
        applicationsCount: jobs.filter((j) => (j.company || '').toLowerCase() === c.name.toLowerCase()).length,
      }));
    } else {
      const db = loadFileDb();
      return db.companies
        .map((c) => ({
          ...c,
          applicationsCount: db.jobs.filter(
            (j) => (j.company || '').toLowerCase() === c.name.toLowerCase()
          ).length,
        }))
        .sort((a, b) => a.name.localeCompare(b.name));
    }
  },

  async createCompany(data) {
    if (getIsMongoConnected()) {
      const comp = new Company({
        _id: data._id || generateId('comp'),
        ...data,
      });
      const saved = await comp.save();
      return saved.toObject();
    } else {
      const db = loadFileDb();
      const newComp = {
        _id: 'comp-' + Date.now(),
        ...data,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      db.companies.push(newComp);
      saveFileDb(db);
      return newComp;
    }
  },

  async updateCompany(id, updateData) {
    if (getIsMongoConnected()) {
      return await Company.findByIdAndUpdate(id, updateData, { new: true }).lean();
    } else {
      const db = loadFileDb();
      const index = db.companies.findIndex((c) => c._id === id || String(c._id) === String(id));
      if (index === -1) return null;
      db.companies[index] = {
        ...db.companies[index],
        ...updateData,
        updatedAt: new Date().toISOString(),
      };
      saveFileDb(db);
      return db.companies[index];
    }
  },

  async deleteCompany(id) {
    if (getIsMongoConnected()) {
      const res = await Company.findByIdAndDelete(id);
      return !!res;
    } else {
      const db = loadFileDb();
      const initialLen = db.companies.length;
      db.companies = db.companies.filter((c) => c._id !== id && String(c._id) !== String(id));
      saveFileDb(db);
      return db.companies.length < initialLen;
    }
  },

  // --- INTERVIEWS ---
  async getInterviews() {
    if (getIsMongoConnected()) {
      return await Interview.find().sort({ date: 1 }).lean();
    } else {
      const db = loadFileDb();
      return [...db.interviews].sort((a, b) => new Date(a.date) - new Date(b.date));
    }
  },

  async createInterview(data) {
    if (getIsMongoConnected()) {
      const interview = new Interview({
        _id: data._id || generateId('int'),
        ...data,
      });
      const saved = await interview.save();

      // If associated job exists, update status to 'Interview'
      if (data.jobId) {
        await storage.updateJob(data.jobId, {
          status: 'Interview',
          statusNote: `Interview scheduled: ${data.round} on ${new Date(data.date).toLocaleDateString()}`,
        });
      }

      // Auto-schedule reminder for interview
      await Reminder.create({
        _id: generateId('rem'),
        title: `Upcoming Interview: ${data.company} - ${data.round}`,
        company: data.company,
        jobId: data.jobId,
        type: 'Interview',
        dueDate: data.date,
        priority: 'High',
        notes: `Round: ${data.round} (${data.type}). ${data.meetingLink ? 'Link: ' + data.meetingLink : ''}`,
      });

      return saved.toObject();
    } else {
      const db = loadFileDb();
      const newInterview = {
        _id: 'int-' + Date.now(),
        ...data,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      db.interviews.push(newInterview);

      // Auto update job status to Interview
      if (data.jobId) {
        const jIndex = db.jobs.findIndex((j) => j._id === data.jobId || String(j._id) === String(data.jobId));
        if (jIndex !== -1) {
          db.jobs[jIndex].status = 'Interview';
          if (!db.jobs[jIndex].history) db.jobs[jIndex].history = [];
          db.jobs[jIndex].history.push({
            status: 'Interview',
            date: new Date().toISOString(),
            note: `Interview scheduled: ${data.round} on ${new Date(data.date).toLocaleDateString()}`,
          });
        }
      }

      // Auto add reminder
      db.reminders.push({
        _id: 'rem-' + Date.now(),
        title: `Upcoming Interview: ${data.company} - ${data.round}`,
        company: data.company,
        jobId: data.jobId,
        type: 'Interview',
        dueDate: new Date(data.date).toISOString(),
        priority: 'High',
        isCompleted: false,
        notes: `Round: ${data.round} (${data.type}). ${data.meetingLink ? 'Link: ' + data.meetingLink : ''}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });

      saveFileDb(db);
      return newInterview;
    }
  },

  async updateInterview(id, updateData) {
    if (getIsMongoConnected()) {
      return await Interview.findByIdAndUpdate(id, updateData, { new: true }).lean();
    } else {
      const db = loadFileDb();
      const index = db.interviews.findIndex((i) => i._id === id || String(i._id) === String(id));
      if (index === -1) return null;
      db.interviews[index] = {
        ...db.interviews[index],
        ...updateData,
        updatedAt: new Date().toISOString(),
      };
      saveFileDb(db);
      return db.interviews[index];
    }
  },

  async deleteInterview(id) {
    if (getIsMongoConnected()) {
      const res = await Interview.findByIdAndDelete(id);
      return !!res;
    } else {
      const db = loadFileDb();
      const initialLen = db.interviews.length;
      db.interviews = db.interviews.filter((i) => i._id !== id && String(i._id) !== String(id));
      saveFileDb(db);
      return db.interviews.length < initialLen;
    }
  },

  // --- RESUMES ---
  async getResumes() {
    let resumes = [];
    let jobs = [];

    if (getIsMongoConnected()) {
      resumes = await Resume.find().sort({ createdAt: -1 }).lean();
      jobs = await Job.find().lean();
    } else {
      const db = loadFileDb();
      resumes = [...db.resumes];
      jobs = [...db.jobs];
    }

    // Attach dynamic conversion metrics for each resume version
    return resumes.map((res) => {
      const linkedJobs = jobs.filter(
        (j) =>
          j.resumeVersion === res.fileName ||
          j.resumeVersion === res.title ||
          (res.version && j.resumeVersion && j.resumeVersion.includes(res.version))
      );
      const appliedCount = linkedJobs.length;
      const interviewCount = linkedJobs.filter((j) => j.status === 'Interview' || j.status === 'Offer').length;
      const offerCount = linkedJobs.filter((j) => j.status === 'Offer').length;
      const conversionRate = appliedCount > 0 ? Math.round((interviewCount / appliedCount) * 100) : 0;

      return {
        ...res,
        appliedCount,
        interviewCount,
        offerCount,
        conversionRate,
      };
    });
  },

  async createResume(data) {
    if (getIsMongoConnected()) {
      const resume = new Resume({
        _id: data._id || generateId('res'),
        ...data,
      });
      const saved = await resume.save();
      return saved.toObject();
    } else {
      const db = loadFileDb();
      const newResume = {
        _id: 'res-' + Date.now(),
        ...data,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      db.resumes.unshift(newResume);
      saveFileDb(db);
      return newResume;
    }
  },

  async updateResume(id, updateData) {
    if (getIsMongoConnected()) {
      return await Resume.findByIdAndUpdate(id, updateData, { new: true }).lean();
    } else {
      const db = loadFileDb();
      const index = db.resumes.findIndex((r) => r._id === id || String(r._id) === String(id));
      if (index === -1) return null;
      db.resumes[index] = {
        ...db.resumes[index],
        ...updateData,
        updatedAt: new Date().toISOString(),
      };
      saveFileDb(db);
      return db.resumes[index];
    }
  },

  async deleteResume(id) {
    if (getIsMongoConnected()) {
      const res = await Resume.findByIdAndDelete(id);
      return !!res;
    } else {
      const db = loadFileDb();
      const initialLen = db.resumes.length;
      db.resumes = db.resumes.filter((r) => r._id !== id && String(r._id) !== String(id));
      saveFileDb(db);
      return db.resumes.length < initialLen;
    }
  },

  // --- REMINDERS & TEMPLATES ---
  async getReminders() {
    if (getIsMongoConnected()) {
      return await Reminder.find().sort({ isCompleted: 1, dueDate: 1 }).lean();
    } else {
      const db = loadFileDb();
      return [...db.reminders].sort((a, b) => {
        if (a.isCompleted !== b.isCompleted) return a.isCompleted ? 1 : -1;
        return new Date(a.dueDate) - new Date(b.dueDate);
      });
    }
  },

  async createReminder(data) {
    if (getIsMongoConnected()) {
      const reminder = new Reminder({
        _id: data._id || generateId('rem'),
        ...data,
      });
      const saved = await reminder.save();
      return saved.toObject();
    } else {
      const db = loadFileDb();
      const newRem = {
        _id: 'rem-' + Date.now(),
        ...data,
        isCompleted: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      db.reminders.unshift(newRem);
      saveFileDb(db);
      return newRem;
    }
  },

  async updateReminder(id, updateData) {
    if (getIsMongoConnected()) {
      return await Reminder.findByIdAndUpdate(id, updateData, { new: true }).lean();
    } else {
      const db = loadFileDb();
      const index = db.reminders.findIndex((r) => r._id === id || String(r._id) === String(id));
      if (index === -1) return null;
      db.reminders[index] = {
        ...db.reminders[index],
        ...updateData,
        updatedAt: new Date().toISOString(),
      };
      saveFileDb(db);
      return db.reminders[index];
    }
  },

  async deleteReminder(id) {
    if (getIsMongoConnected()) {
      const res = await Reminder.findByIdAndDelete(id);
      return !!res;
    } else {
      const db = loadFileDb();
      const initialLen = db.reminders.length;
      db.reminders = db.reminders.filter((r) => r._id !== id && String(r._id) !== String(id));
      saveFileDb(db);
      return db.reminders.length < initialLen;
    }
  },

  getEmailTemplates() {
    return emailTemplates;
  },

  // --- ANALYTICS ---
  async getAnalytics() {
    let jobs = [];
    let interviews = [];
    let reminders = [];

    if (getIsMongoConnected()) {
      jobs = await Job.find().lean();
      interviews = await Interview.find().lean();
      reminders = await Reminder.find().lean();
    } else {
      const db = loadFileDb();
      jobs = db.jobs;
      interviews = db.interviews;
      reminders = db.reminders;
    }

    const totalApplications = jobs.length;
    const wishlistCount = jobs.filter((j) => j.status === 'Wishlist').length;
    const appliedCount = jobs.filter((j) => j.status === 'Applied').length;
    const inReviewCount = jobs.filter((j) => j.status === 'In Review').length;
    const interviewCount = jobs.filter((j) => j.status === 'Interview').length;
    const offerCount = jobs.filter((j) => j.status === 'Offer').length;
    const rejectedCount = jobs.filter((j) => j.status === 'Rejected').length;

    // Rates (excluding wishlist for active rate calculations)
    const activeSubmissions = totalApplications - wishlistCount;
    const interviewRate = activeSubmissions > 0 ? Math.round(((interviewCount + offerCount) / activeSubmissions) * 100) : 0;
    const offerRate = activeSubmissions > 0 ? Math.round((offerCount / activeSubmissions) * 100) : 0;
    const responseRate = activeSubmissions > 0 ? Math.round(((inReviewCount + interviewCount + offerCount + rejectedCount) / activeSubmissions) * 100) : 0;

    // Status breakdown chart data
    const statusData = [
      { name: 'Applied', value: appliedCount, color: '#3B82F6' },
      { name: 'In Review', value: inReviewCount, color: '#8B5CF6' },
      { name: 'Interview', value: interviewCount, color: '#F59E0B' },
      { name: 'Offer', value: offerCount, color: '#10B981' },
      { name: 'Rejected', value: rejectedCount, color: '#EF4444' },
      { name: 'Wishlist', value: wishlistCount, color: '#6B7280' },
    ].filter((s) => s.value > 0);

    // Platform distribution
    const platforms = ['LinkedIn', 'Naukri', 'Indeed', 'Company Website', 'Referral', 'Wellfound', 'Other'];
    const platformData = platforms.map((p) => {
      const pJobs = jobs.filter((j) => j.platform === p);
      return {
        platform: p,
        total: pJobs.length,
        interviews: pJobs.filter((j) => j.status === 'Interview' || j.status === 'Offer').length,
        offers: pJobs.filter((j) => j.status === 'Offer').length,
      };
    }).filter((p) => p.total > 0);

    // Monthly trends (group by YYYY-MM)
    const monthlyMap = {};
    jobs.forEach((j) => {
      const d = new Date(j.appliedDate || j.createdAt);
      const key = `${d.toLocaleString('default', { month: 'short' })} ${d.getFullYear().toString().slice(-2)}`;
      if (!monthlyMap[key]) {
        monthlyMap[key] = { month: key, applications: 0, interviews: 0, offers: 0 };
      }
      monthlyMap[key].applications++;
      if (j.status === 'Interview' || j.status === 'Offer') {
        monthlyMap[key].interviews++;
      }
      if (j.status === 'Offer') {
        monthlyMap[key].offers++;
      }
    });
    const monthlyTrends = Object.values(monthlyMap);

    // Upcoming interviews
    const now = new Date();
    const upcomingInterviews = interviews
      .filter((i) => new Date(i.date) >= now && i.status !== 'Cancelled')
      .slice(0, 5);

    // Pending reminders
    const pendingReminders = reminders.filter((r) => !r.isCompleted).length;

    return {
      summary: {
        totalApplications,
        wishlistCount,
        appliedCount,
        inReviewCount,
        interviewCount,
        offerCount,
        rejectedCount,
        interviewRate,
        offerRate,
        responseRate,
        pendingReminders,
        upcomingInterviewsCount: upcomingInterviews.length,
      },
      statusData,
      platformData,
      monthlyTrends,
      upcomingInterviews,
    };
  },
};
