import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import AuthPage from './components/AuthPage';
import ProfileModal from './components/ProfileModal';
import DashboardTab from './components/DashboardTab';
import JobsTab from './components/JobsTab';
import JobModal from './components/JobModal';
import JobDetailModal from './components/JobDetailModal';
import CompaniesTab from './components/CompaniesTab';
import CompanyModal from './components/CompanyModal';
import InterviewsTab from './components/InterviewsTab';
import InterviewModal from './components/InterviewModal';
import ResumeTab from './components/ResumeTab';
import ResumeModal from './components/ResumeModal';
import RemindersTab from './components/RemindersTab';
import ReminderModal from './components/ReminderModal';
import AnalyticsTab from './components/AnalyticsTab';
import TeacherPresentationModal from './components/TeacherPresentationModal';
import AIAssistantModal from './components/AIAssistantModal';
import CopilotClipperModal from './components/CopilotClipperModal';
import EmailSyncModal from './components/EmailSyncModal';
import CsvImportModal from './components/CsvImportModal';
import { api, tokenStorage } from './services/api';
import {
  CheckCircle,
  AlertCircle,
  RefreshCw,
  LayoutDashboard,
  Briefcase,
  Calendar,
  Bell,
  Menu,
} from 'lucide-react';

export default function App() {
  // Auth states
  const [user, setUser] = useState(null);
  const [authChecking, setAuthChecking] = useState(true);

  // Navigation & layout states
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  // Data states
  const [jobs, setJobs] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [interviews, setInterviews] = useState([]);
  const [resumes, setResumes] = useState([]);
  const [reminders, setReminders] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [templates, setTemplates] = useState([]);
  const [dbStatus, setDbStatus] = useState(null);

  // Modals state
  const [isAddJobOpen, setIsAddJobOpen] = useState(false);
  const [jobToEdit, setJobToEdit] = useState(null);
  const [selectedJobForDetail, setSelectedJobForDetail] = useState(null);

  const [isCompanyModalOpen, setIsCompanyModalOpen] = useState(false);
  const [companyToEdit, setCompanyToEdit] = useState(null);

  const [isInterviewModalOpen, setIsInterviewModalOpen] = useState(false);
  const [interviewToEdit, setInterviewToEdit] = useState(null);
  const [prefilledInterviewJob, setPrefilledInterviewJob] = useState(null);

  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [resumeToEdit, setResumeToEdit] = useState(null);

  const [isReminderModalOpen, setIsReminderModalOpen] = useState(false);
  const [isTeacherModalOpen, setIsTeacherModalOpen] = useState(false);
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  // Simplify-inspired feature modals
  const [isCopilotOpen, setIsCopilotOpen] = useState(false);
  const [isEmailSyncOpen, setIsEmailSyncOpen] = useState(false);
  const [isCsvImportOpen, setIsCsvImportOpen] = useState(false);

  // Toast notification helper
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // Check existing session token on startup
  useEffect(() => {
    const verifySession = async () => {
      const token = tokenStorage.get();
      if (!token) {
        setAuthChecking(false);
        setLoading(false);
        return;
      }

      try {
        const res = await api.getMe();
        if (res.success && res.user) {
          setUser(res.user);
        } else {
          tokenStorage.clear();
        }
      } catch {
        // Keep user on auth page if backend unavailable
      } finally {
        setAuthChecking(false);
      }
    };
    verifySession();
  }, []);

  // Fetch all initial data
  const loadData = async () => {
    try {
      const [
        jobsRes,
        companiesRes,
        interviewsRes,
        resumesRes,
        remindersRes,
        analyticsRes,
        templatesRes,
        statusRes,
      ] = await Promise.all([
        api.getJobs(),
        api.getCompanies(),
        api.getInterviews(),
        api.getResumes(),
        api.getReminders(),
        api.getAnalytics(),
        api.getEmailTemplates(),
        api.getStatus(),
      ]);

      if (jobsRes.data) setJobs(jobsRes.data);
      if (companiesRes.data) setCompanies(companiesRes.data);
      if (interviewsRes.data) setInterviews(interviewsRes.data);
      if (resumesRes.data) setResumes(resumesRes.data);
      if (remindersRes.data) setReminders(remindersRes.data);
      if (analyticsRes.data) setAnalytics(analyticsRes.data);
      if (templatesRes.data) setTemplates(templatesRes.data);
      if (statusRes.db) setDbStatus(statusRes.db);
    } catch (err) {
      console.error('Error fetching data:', err);
      showToast('Error connecting to backend server', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      setLoading(true);
      loadData();
    }
  }, [user?._id]);

  // --- AUTH HANDLERS ---
  const handleAuthSuccess = (loggedInUser, token, remember = true) => {
    if (token) {
      tokenStorage.set(token);
      if (!remember) {
        // Token still stored for current session; cleared on sign out
      }
    }
    setUser(loggedInUser);
    setActiveTab('dashboard');
    showToast(`Welcome, ${loggedInUser.name.split(' ')[0]}!`);
  };

  const handleLogout = () => {
    tokenStorage.clear();
    setUser(null);
    setMobileMenuOpen(false);
    showToast('Signed out successfully');
  };

  const handleSaveProfile = async (profileData) => {
    try {
      const res = await api.updateProfile(profileData);
      if (res.success && res.user) {
        setUser(res.user);
        showToast('Profile updated!');
      } else {
        showToast(res.message || 'Failed to update profile', 'error');
      }
    } catch {
      showToast('Failed to update profile', 'error');
    }
  };

  // --- JOB HANDLERS ---
  const handleSaveJob = async (jobData) => {
    try {
      if (jobToEdit) {
        const res = await api.updateJob(jobToEdit._id, jobData);
        if (res.success) {
          showToast('Job application updated!');
        }
      } else {
        const res = await api.createJob(jobData);
        if (res.success) {
          showToast('New job application recorded!');
        }
      }
      setIsAddJobOpen(false);
      setJobToEdit(null);
      loadData();
    } catch (err) {
      showToast('Failed to save application', 'error');
    }
  };

  const handleUpdateJobStatus = async (jobId, newStatus, note = '') => {
    try {
      const payload = { status: newStatus };
      if (note) payload.statusNote = note;
      const res = await api.updateJob(jobId, payload);
      if (res.success) {
        showToast(`Moved to ${newStatus}`);
        loadData();
      }
    } catch (err) {
      showToast('Failed to update status', 'error');
    }
  };

  const handleBulkImport = async (importedJobsList) => {
    try {
      const res = await api.bulkImportJobs(importedJobsList);
      if (res.success) {
        showToast(`Imported ${res.count} applications from spreadsheet!`);
        loadData();
      }
    } catch (err) {
      showToast('Bulk import failed', 'error');
    }
  };

  const handleCopilotSave = async (jobData) => {
    try {
      const res = await api.createJob(jobData);
      if (res.success) {
        showToast(`Clipped "${jobData.company}" into ${jobData.status}!`);
        loadData();
      }
    } catch (err) {
      showToast('Failed to clip job', 'error');
    }
  };

  const handleDeleteJob = async (id) => {
    if (!window.confirm('Are you sure you want to delete this job application?')) return;
    try {
      const res = await api.deleteJob(id);
      if (res.success) {
        showToast('Application deleted');
        loadData();
      }
    } catch (err) {
      showToast('Failed to delete job', 'error');
    }
  };

  // --- COMPANY HANDLERS ---
  const handleSaveCompany = async (companyData) => {
    try {
      if (companyToEdit) {
        const res = await api.updateCompany(companyToEdit._id, companyData);
        if (res.success) showToast('Company updated!');
      } else {
        const res = await api.createCompany(companyData);
        if (res.success) showToast('Company added to database!');
      }
      setIsCompanyModalOpen(false);
      setCompanyToEdit(null);
      loadData();
    } catch (err) {
      showToast('Failed to save company', 'error');
    }
  };

  const handleDeleteCompany = async (id) => {
    if (!window.confirm('Delete this company entry?')) return;
    try {
      await api.deleteCompany(id);
      showToast('Company removed');
      loadData();
    } catch (err) {
      showToast('Failed to delete company', 'error');
    }
  };

  // --- INTERVIEW HANDLERS ---
  const handleSaveInterview = async (interviewData) => {
    try {
      if (interviewToEdit) {
        const res = await api.updateInterview(interviewToEdit._id, interviewData);
        if (res.success) showToast('Interview details updated!');
      } else {
        const res = await api.createInterview(interviewData);
        if (res.success) showToast('Interview scheduled & added to calendar!');
      }
      setIsInterviewModalOpen(false);
      setInterviewToEdit(null);
      setPrefilledInterviewJob(null);
      loadData();
    } catch (err) {
      showToast('Failed to schedule interview', 'error');
    }
  };

  const handleUpdateInterviewStatus = async (id, status) => {
    try {
      await api.updateInterview(id, { status });
      showToast(`Interview marked as ${status}`);
      loadData();
    } catch (err) {
      showToast('Failed to update status', 'error');
    }
  };

  const handleDeleteInterview = async (id) => {
    if (!window.confirm('Remove this interview from calendar?')) return;
    try {
      await api.deleteInterview(id);
      showToast('Interview deleted');
      loadData();
    } catch (err) {
      showToast('Failed to delete interview', 'error');
    }
  };

  // --- RESUME HANDLERS ---
  const handleSaveResume = async (resumeData) => {
    try {
      if (resumeToEdit) {
        await api.updateResume(resumeToEdit._id, resumeData);
        showToast('Resume version updated!');
      } else {
        await api.createResume(resumeData);
        showToast('New resume version saved!');
      }
      setIsResumeModalOpen(false);
      setResumeToEdit(null);
      loadData();
    } catch (err) {
      showToast('Failed to save resume', 'error');
    }
  };

  const handleSetDefaultResume = async (id) => {
    try {
      // Mark others as false and this as true
      for (const r of resumes) {
        await api.updateResume(r._id, { isDefault: r._id === id });
      }
      showToast('Primary resume updated!');
      loadData();
    } catch (err) {
      showToast('Failed to set default', 'error');
    }
  };

  const handleDeleteResume = async (id) => {
    if (!window.confirm('Delete this resume version?')) return;
    try {
      await api.deleteResume(id);
      showToast('Resume version deleted');
      loadData();
    } catch (err) {
      showToast('Failed to delete resume', 'error');
    }
  };

  // --- REMINDER HANDLERS ---
  const handleSaveReminder = async (reminderData) => {
    try {
      await api.createReminder(reminderData);
      showToast('Reminder alert set!');
      loadData();
    } catch (err) {
      showToast('Failed to set reminder', 'error');
    }
  };

  const handleToggleReminder = async (id, isCompleted) => {
    try {
      await api.updateReminder(id, { isCompleted });
      showToast(isCompleted ? 'Marked complete!' : 'Marked active');
      loadData();
    } catch (err) {
      showToast('Failed to update reminder', 'error');
    }
  };

  const handleDeleteReminder = async (id) => {
    try {
      await api.deleteReminder(id);
      showToast('Reminder removed');
      loadData();
    } catch (err) {
      showToast('Failed to delete reminder', 'error');
    }
  };

  // Reset seed data
  const handleResetSeed = async () => {
    if (!window.confirm('Reset all demo data to initial realistic sample data?')) return;
    try {
      await api.resetSeedData();
      showToast('Sample dataset refreshed!');
      loadData();
    } catch (err) {
      showToast('Failed to reset data', 'error');
    }
  };

  // Session loading splash
  if (authChecking) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center gap-4 text-slate-300">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/30 animate-pulse">
          <Briefcase className="w-6 h-6 text-white" />
        </div>
        <div className="flex items-center gap-2 text-sm font-semibold">
          <RefreshCw className="w-4 h-4 animate-spin text-indigo-400" />
          <span>Restoring your JobTrack workspace...</span>
        </div>
      </div>
    );
  }

  // Unauthenticated -> Show Login & Sign Up Page
  if (!user) {
    return (
      <>
        {toast && (
          <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold shadow-xl border border-slate-700 animate-slideUp">
            {toast.type === 'error' ? (
              <AlertCircle className="w-4 h-4 text-rose-400" />
            ) : (
              <CheckCircle className="w-4 h-4 text-emerald-400" />
            )}
            <span>{toast.message}</span>
          </div>
        )}
        <AuthPage onAuthSuccess={handleAuthSuccess} />
      </>
    );
  }

  const mobileNavTabs = [
    { id: 'dashboard', label: 'Home', icon: LayoutDashboard },
    { id: 'jobs', label: 'Jobs', icon: Briefcase },
    { id: 'interviews', label: 'Interviews', icon: Calendar },
    { id: 'reminders', label: 'Alerts', icon: Bell },
  ];

  return (
    <div className="min-h-screen bg-[#0b0e17] text-slate-100 flex overflow-x-hidden">
      {/* Toast popup */}
      {toast && (
        <div className="fixed bottom-20 lg:bottom-5 right-4 sm:right-5 z-50 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#191f33] text-white text-xs font-semibold shadow-2xl border border-[#2d3759] animate-slideUp">
          {toast.type === 'error' ? (
            <AlertCircle className="w-4 h-4 text-rose-400" />
          ) : (
            <CheckCircle className="w-4 h-4 text-emerald-400" />
          )}
          <span>{toast.message}</span>
        </div>
      )}

      {/* Left Responsive Sidebar + Mobile Drawer */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        stats={analytics?.summary}
        user={user}
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
        mobileOpen={mobileMenuOpen}
        setMobileOpen={setMobileMenuOpen}
        onOpenCopilot={() => setIsCopilotOpen(true)}
        onOpenEmailSync={() => setIsEmailSyncOpen(true)}
        onOpenAiModal={() => setIsAiModalOpen(true)}
        onOpenTeacherModal={() => setIsTeacherModalOpen(true)}
        onOpenProfileModal={() => setIsProfileModalOpen(true)}
        onLogout={handleLogout}
      />

      {/* Right App Workspace Column */}
      <div className="flex-1 min-w-0 flex flex-col min-h-screen">
        <Topbar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          user={user}
          stats={analytics?.summary}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onOpenAddJob={() => {
            setJobToEdit(null);
            setIsAddJobOpen(true);
          }}
          onOpenCopilot={() => setIsCopilotOpen(true)}
          onOpenEmailSync={() => setIsEmailSyncOpen(true)}
          onOpenProfileModal={() => setIsProfileModalOpen(true)}
          onOpenTeacherModal={() => setIsTeacherModalOpen(true)}
          onOpenAiModal={() => setIsAiModalOpen(true)}
          onLogout={handleLogout}
        />

        {/* Main Content Area */}
        <main className="dark-workspace flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 lg:pb-8">
          {loading ? (
            <div className="h-96 flex flex-col items-center justify-center gap-3 text-slate-400">
              <RefreshCw className="w-8 h-8 animate-spin text-indigo-400" />
              <p className="text-sm font-semibold">Loading JobTrack Workspace...</p>
            </div>
          ) : (
            <div className="animate-fadeIn">
              {activeTab === 'dashboard' && (
                <DashboardTab
                  user={user}
                  analytics={analytics}
                  jobs={jobs}
                  companies={companies}
                  interviews={interviews}
                  reminders={reminders}
                  onOpenAddJob={() => {
                    setJobToEdit(null);
                    setIsAddJobOpen(true);
                  }}
                  onOpenScheduleInterview={() => {
                    setInterviewToEdit(null);
                    setPrefilledInterviewJob(null);
                    setIsInterviewModalOpen(true);
                  }}
                  onSelectJob={(job) => setSelectedJobForDetail(job)}
                  onUpdateJobStatus={handleUpdateJobStatus}
                  setActiveTab={setActiveTab}
                />
              )}

            {activeTab === 'jobs' && (
              <JobsTab
                jobs={jobs}
                externalSearch={searchQuery}
                onOpenAddJob={() => {
                  setJobToEdit(null);
                  setIsAddJobOpen(true);
                }}
                onEditJob={(job) => {
                  setJobToEdit(job);
                  setIsAddJobOpen(true);
                }}
                onDeleteJob={handleDeleteJob}
                onSelectJob={(job) => setSelectedJobForDetail(job)}
                onUpdateJobStatus={handleUpdateJobStatus}
                onOpenCopilot={() => setIsCopilotOpen(true)}
                onOpenEmailSync={() => setIsEmailSyncOpen(true)}
                onOpenCsvImport={() => setIsCsvImportOpen(true)}
              />
            )}

            {activeTab === 'companies' && (
              <CompaniesTab
                companies={companies}
                onOpenAddCompany={() => {
                  setCompanyToEdit(null);
                  setIsCompanyModalOpen(true);
                }}
                onEditCompany={(comp) => {
                  setCompanyToEdit(comp);
                  setIsCompanyModalOpen(true);
                }}
                onDeleteCompany={handleDeleteCompany}
                onFilterJobsByCompany={(compName) => {
                  setActiveTab('jobs');
                }}
              />
            )}

            {activeTab === 'interviews' && (
              <InterviewsTab
                interviews={interviews}
                onOpenScheduleInterview={() => {
                  setInterviewToEdit(null);
                  setPrefilledInterviewJob(null);
                  setIsInterviewModalOpen(true);
                }}
                onEditInterview={(interview) => {
                  setInterviewToEdit(interview);
                  setIsInterviewModalOpen(true);
                }}
                onDeleteInterview={handleDeleteInterview}
                onUpdateStatus={handleUpdateInterviewStatus}
              />
            )}

            {activeTab === 'resumes' && (
              <ResumeTab
                resumes={resumes}
                onOpenAddResume={() => {
                  setResumeToEdit(null);
                  setIsResumeModalOpen(true);
                }}
                onEditResume={(res) => {
                  setResumeToEdit(res);
                  setIsResumeModalOpen(true);
                }}
                onDeleteResume={handleDeleteResume}
                onSetDefaultResume={handleSetDefaultResume}
              />
            )}

            {activeTab === 'reminders' && (
              <RemindersTab
                reminders={reminders}
                templates={templates}
                onOpenAddReminder={() => setIsReminderModalOpen(true)}
                onToggleReminder={handleToggleReminder}
                onDeleteReminder={handleDeleteReminder}
              />
            )}

              {activeTab === 'analytics' && (
                <AnalyticsTab
                  analytics={analytics}
                  resumes={resumes}
                  jobs={jobs}
                />
              )}
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="bg-[#0e121e] border-t border-[#1d2235] py-5 px-4 text-center text-xs text-slate-400 space-y-1 mb-14 lg:mb-0">
          <p>
            <strong className="text-white font-bold">JobTrack</strong> – Your Career Journey, Organized.
          </p>
          <p>© 2026 JobTrack. All rights reserved.</p>
          <p>Made with ❤️ for Students and Job Seekers.</p>
        </footer>

        {/* Mobile Bottom Navigation Bar */}
        <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-[#121523]/95 backdrop-blur-md border-t border-[#1f253a] px-2 py-1.5 flex items-center justify-around shadow-2xl">
          {mobileNavTabs.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center justify-center gap-0.5 px-3 py-1 rounded-xl text-[10px] font-semibold transition ${
                  isActive ? 'text-indigo-300 bg-indigo-500/20' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-300' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="flex flex-col items-center justify-center gap-0.5 px-3 py-1 rounded-xl text-[10px] font-semibold text-slate-400 hover:text-white transition"
          >
            <Menu className="w-4 h-4 text-slate-400" />
            <span>More</span>
          </button>
        </nav>
      </div>

      {/* MODALS */}
      <ProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        user={user}
        onSaveProfile={handleSaveProfile}
      />
      <JobModal
        isOpen={isAddJobOpen}
        onClose={() => {
          setIsAddJobOpen(false);
          setJobToEdit(null);
        }}
        onSave={handleSaveJob}
        jobToEdit={jobToEdit}
        resumes={resumes}
      />

      <JobDetailModal
        job={selectedJobForDetail}
        isOpen={!!selectedJobForDetail}
        onClose={() => setSelectedJobForDetail(null)}
        onEdit={(job) => {
          setJobToEdit(job);
          setIsAddJobOpen(true);
        }}
        onDelete={handleDeleteJob}
        onScheduleInterview={(job) => {
          setPrefilledInterviewJob(job);
          setIsInterviewModalOpen(true);
        }}
        onUpdateStatus={handleUpdateJobStatus}
      />

      <CompanyModal
        isOpen={isCompanyModalOpen}
        onClose={() => {
          setIsCompanyModalOpen(false);
          setCompanyToEdit(null);
        }}
        onSave={handleSaveCompany}
        companyToEdit={companyToEdit}
      />

      <InterviewModal
        isOpen={isInterviewModalOpen}
        onClose={() => {
          setIsInterviewModalOpen(false);
          setInterviewToEdit(null);
          setPrefilledInterviewJob(null);
        }}
        onSave={handleSaveInterview}
        interviewToEdit={interviewToEdit}
        jobs={jobs}
        prefilledJob={prefilledInterviewJob}
      />

      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => {
          setIsResumeModalOpen(false);
          setResumeToEdit(null);
        }}
        onSave={handleSaveResume}
        resumeToEdit={resumeToEdit}
      />

      <ReminderModal
        isOpen={isReminderModalOpen}
        onClose={() => setIsReminderModalOpen(false)}
        onSave={handleSaveReminder}
        jobs={jobs}
      />

      <TeacherPresentationModal
        isOpen={isTeacherModalOpen}
        onClose={() => setIsTeacherModalOpen(false)}
      />

      <AIAssistantModal
        isOpen={isAiModalOpen}
        onClose={() => setIsAiModalOpen(false)}
        resumes={resumes}
      />

      {/* Simplify-Inspired Feature Modals */}
      <CopilotClipperModal
        isOpen={isCopilotOpen}
        onClose={() => setIsCopilotOpen(false)}
        onSaveJob={handleCopilotSave}
      />

      <EmailSyncModal
        isOpen={isEmailSyncOpen}
        onClose={() => setIsEmailSyncOpen(false)}
        jobs={jobs}
        onSyncStatus={handleUpdateJobStatus}
      />

      <CsvImportModal
        isOpen={isCsvImportOpen}
        onClose={() => setIsCsvImportOpen(false)}
        onImportSuccess={handleBulkImport}
      />
    </div>
  );
}
