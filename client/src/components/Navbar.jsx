import React from 'react';
import {
  Briefcase,
  LayoutDashboard,
  Building2,
  Calendar,
  FileText,
  Bell,
  BarChart3,
  Plus,
  GraduationCap,
  Sparkles,
  Database,
  RefreshCw,
  Zap,
  Mail,
} from 'lucide-react';

export default function Navbar({
  activeTab,
  setActiveTab,
  stats,
  dbStatus,
  onOpenAddJob,
  onOpenTeacherModal,
  onOpenAiModal,
  onOpenCopilot,
  onOpenEmailSync,
  onResetSeed,
}) {
  const pendingReminders = stats?.pendingReminders || 0;
  const upcomingInterviews = stats?.upcomingInterviewsCount || 0;
  const totalApps = stats?.totalApplications || 0;

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'jobs', label: 'Applications', icon: Briefcase, badge: totalApps },
    { id: 'companies', label: 'Companies', icon: Building2 },
    { id: 'interviews', label: 'Interviews', icon: Calendar, badge: upcomingInterviews, badgeColor: 'bg-amber-500' },
    { id: 'resumes', label: 'Resume Tracker', icon: FileText },
    { id: 'reminders', label: 'Reminders', icon: Bell, badge: pendingReminders, badgeColor: 'bg-red-500' },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Project Name */}
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-blue-500 flex items-center justify-center text-white shadow-md shadow-indigo-100">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-800 bg-clip-text text-transparent">
                  JobTrack
                </span>
                <span className="px-2 py-0.5 text-[11px] font-semibold bg-indigo-50 text-indigo-700 rounded-full border border-indigo-200">
                  MERN
                </span>
              </div>
              <p className="text-[11px] text-slate-500 hidden sm:block">Smart Job Application System</p>
            </div>
          </div>

          {/* Nav Tabs */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all relative ${
                    isActive
                      ? 'bg-indigo-50 text-indigo-700 font-semibold shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full text-white ${
                        item.badgeColor || 'bg-indigo-600'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                  {isActive && (
                    <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-indigo-600 rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Simplify Copilot Button */}
            <button
              onClick={onOpenCopilot}
              title="Simplify Copilot – 1-Click Job Clipper & Autofill"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-xs transition active:scale-95"
            >
              <Zap className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
              <span>Copilot</span>
            </button>

            {/* Email Status Sync Button */}
            <button
              onClick={onOpenEmailSync}
              title="Gmail & Recruiter Email Status Sync"
              className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 transition"
            >
              <Mail className="w-3.5 h-3.5 text-red-500" />
              <span>Inbox Sync</span>
            </button>

            {/* Presentation Mode / Teacher Explanation Button */}
            <button
              onClick={onOpenTeacherModal}
              title="Project Presentation & Teacher Pitch Mode"
              className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-purple-50 to-indigo-50 text-indigo-700 border border-indigo-200/80 hover:bg-indigo-100/70 transition shadow-2xs"
            >
              <GraduationCap className="w-4 h-4 text-purple-600" />
              <span>Pitch</span>
            </button>

            {/* AI Assistant Preview Button */}
            <button
              onClick={onOpenAiModal}
              title="AI Resume & Interview Assistant Preview"
              className="hidden xl:flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100 transition"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>AI Prep</span>
            </button>

            {/* Quick Add Job Button */}
            <button
              onClick={onOpenAddJob}
              className="flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-lg text-xs sm:text-sm font-semibold bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm shadow-indigo-200 transition active:scale-95"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Add Job</span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation bar */}
        <div className="flex md:hidden overflow-x-auto py-2 space-x-1 border-t border-slate-100 no-scrollbar">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap ${
                  isActive ? 'bg-indigo-600 text-white' : 'text-slate-600 bg-slate-100'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="text-[10px] bg-white/20 px-1 rounded-full">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
