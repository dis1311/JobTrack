const BASE_URL = '/api';
const TOKEN_KEY = 'jobtrack_auth_token';

export const tokenStorage = {
  get: () => localStorage.getItem(TOKEN_KEY),
  set: (token) => localStorage.setItem(TOKEN_KEY, token),
  clear: () => localStorage.removeItem(TOKEN_KEY),
};

const getAuthHeaders = (extra = {}) => {
  const token = tokenStorage.get();
  return token
    ? { ...extra, Authorization: `Bearer ${token}` }
    : { ...extra };
};

const safeJson = async (res) => {
  const text = await res.text();
  if (!text) {
    throw new Error('Backend server is not responding. Run "npm run dev" in the project root.');
  }
  try {
    return JSON.parse(text);
  } catch {
    throw new Error(
      res.status >= 500
        ? 'Backend server unavailable on port 5000. Please run "npm run dev".'
        : 'Unexpected server response.'
    );
  }
};

export const api = {
  // Authentication
  async signup(payload) {
    const res = await fetch(`${BASE_URL}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return await safeJson(res);
  },

  async login(payload) {
    const res = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return await safeJson(res);
  },

  async googleLogin(payload) {
    const res = await fetch(`${BASE_URL}/auth/google`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return await safeJson(res);
  },

  async getMe() {
    const res = await fetch(`${BASE_URL}/auth/me`, {
      headers: getAuthHeaders(),
    });
    return await safeJson(res);
  },

  async updateProfile(payload) {
    const res = await fetch(`${BASE_URL}/auth/profile`, {
      method: 'PUT',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(payload),
    });
    return await safeJson(res);
  },

  // DB & Health Status
  async getStatus() {
    const res = await fetch(`${BASE_URL}/status`);
    return await res.json();
  },

  // Jobs
  async getJobs(params = {}) {
    const query = new URLSearchParams();
    if (params.status && params.status !== 'All') query.append('status', params.status);
    if (params.platform && params.platform !== 'All') query.append('platform', params.platform);
    if (params.search) query.append('search', params.search);
    if (params.sort) query.append('sort', params.sort);

    const res = await fetch(`${BASE_URL}/jobs?${query.toString()}`);
    return await res.json();
  },

  async getJobById(id) {
    const res = await fetch(`${BASE_URL}/jobs/${id}`);
    return await res.json();
  },

  async createJob(jobData) {
    const res = await fetch(`${BASE_URL}/jobs`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(jobData),
    });
    return await res.json();
  },

  async updateJob(id, jobData) {
    const res = await fetch(`${BASE_URL}/jobs/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(jobData),
    });
    return await res.json();
  },

  async deleteJob(id) {
    const res = await fetch(`${BASE_URL}/jobs/${id}`, {
      method: 'DELETE',
    });
    return await res.json();
  },

  async bulkImportJobs(jobs) {
    const res = await fetch(`${BASE_URL}/jobs/bulk-import`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jobs }),
    });
    return await res.json();
  },

  // Companies
  async getCompanies() {
    const res = await fetch(`${BASE_URL}/companies`);
    return await res.json();
  },

  async createCompany(companyData) {
    const res = await fetch(`${BASE_URL}/companies`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(companyData),
    });
    return await res.json();
  },

  async updateCompany(id, companyData) {
    const res = await fetch(`${BASE_URL}/companies/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(companyData),
    });
    return await res.json();
  },

  async deleteCompany(id) {
    const res = await fetch(`${BASE_URL}/companies/${id}`, {
      method: 'DELETE',
    });
    return await res.json();
  },

  // Interviews
  async getInterviews() {
    const res = await fetch(`${BASE_URL}/interviews`);
    return await res.json();
  },

  async createInterview(interviewData) {
    const res = await fetch(`${BASE_URL}/interviews`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(interviewData),
    });
    return await res.json();
  },

  async updateInterview(id, interviewData) {
    const res = await fetch(`${BASE_URL}/interviews/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(interviewData),
    });
    return await res.json();
  },

  async deleteInterview(id) {
    const res = await fetch(`${BASE_URL}/interviews/${id}`, {
      method: 'DELETE',
    });
    return await res.json();
  },

  // Resumes
  async getResumes() {
    const res = await fetch(`${BASE_URL}/resumes`);
    return await res.json();
  },

  async createResume(resumeData) {
    const res = await fetch(`${BASE_URL}/resumes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(resumeData),
    });
    return await res.json();
  },

  async updateResume(id, resumeData) {
    const res = await fetch(`${BASE_URL}/resumes/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(resumeData),
    });
    return await res.json();
  },

  async deleteResume(id) {
    const res = await fetch(`${BASE_URL}/resumes/${id}`, {
      method: 'DELETE',
    });
    return await res.json();
  },

  // Reminders
  async getReminders() {
    const res = await fetch(`${BASE_URL}/reminders`);
    return await res.json();
  },

  async createReminder(reminderData) {
    const res = await fetch(`${BASE_URL}/reminders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(reminderData),
    });
    return await res.json();
  },

  async updateReminder(id, reminderData) {
    const res = await fetch(`${BASE_URL}/reminders/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(reminderData),
    });
    return await res.json();
  },

  async deleteReminder(id) {
    const res = await fetch(`${BASE_URL}/reminders/${id}`, {
      method: 'DELETE',
    });
    return await res.json();
  },

  async getEmailTemplates() {
    const res = await fetch(`${BASE_URL}/reminders/templates`);
    return await res.json();
  },

  // Analytics
  async getAnalytics() {
    const res = await fetch(`${BASE_URL}/analytics`);
    return await res.json();
  },

  async resetSeedData() {
    const res = await fetch(`${BASE_URL}/analytics/reset-seed`, {
      method: 'POST',
    });
    return await res.json();
  },
};
