import React from 'react';
import {
  Briefcase,
  LayoutDashboard,
  Building2,
  Calendar,
  FileText,
  Bell,
  BarChart3,
  GraduationCap,
  Sparkles,
  Zap,
  Mail,
  LogOut,
  ChevronLeft,
  ChevronRight,
  X,
  Settings,
} from 'lucide-react';

export default function Sidebar({
  activeTab,
  setActiveTab,
  stats,
  user,
  collapsed,
  setCollapsed,
  mobileOpen,
  setMobileOpen,
  onOpenCopilot,
  onOpenEmailSync,
  onOpenAiModal,
  onOpenTeacherModal,
  onOpenProfileModal,
  onLogout,
}) {
  const pendingReminders = stats?.pendingReminders || 0;
  const upcomingInterviews = stats?.upcomingInterviewsCount || 0;
  const totalApps = stats?.totalApplications || 0;

  const workspaceItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'jobs', label: 'Applications', icon: Briefcase, badge: totalApps, badgeClass: 'bg-indigo-500/25 text-indigo-300' },
    { id: 'companies', label: 'Companies', icon: Building2 },
    { id: 'interviews', label: 'Interviews', icon: Calendar, badge: upcomingInterviews, badgeClass: 'bg-amber-500/25 text-amber-300' },
  ];

  const toolItems = [
    { id: 'resumes', label: 'Resume Tracker', icon: FileText },
    { id: 'reminders', label: 'Reminders', icon: Bell, badge: pendingReminders, badgeClass: 'bg-rose-500/25 text-rose-300' },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  ];

  const handleSelectTab = (id) => {
    setActiveTab(id);
    setMobileOpen(false);
  };

  const handleToolClick = (fn) => {
    setMobileOpen(false);
    fn();
  };

  const getInitials = (name = '') => {
    const parts = name.trim().split(/\s+/);
    if (!parts[0]) return 'JT';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  const SidebarContent = ({ isMobile = false }) => {
    const isCompact = !isMobile && collapsed;

    return (
      <div className="flex flex-col h-full bg-[#121523] text-slate-300 select-none">
        {/* Brand Header */}
        <div
          className={`h-16 flex items-center ${
            isCompact ? 'justify-center px-2' : 'justify-between px-5'
          } border-b border-[#1e2337] shrink-0`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-violet-600 via-indigo-500 to-blue-500 flex items-center justify-center text-white shadow-lg shadow-indigo-600/30 shrink-0">
              <Briefcase className="w-4 h-4" />
            </div>
            {!isCompact && (
              <div className="min-w-0">
                <span className="font-extrabold text-lg tracking-tight text-white truncate block leading-none">
                  JobTrack
                </span>
                <p className="text-[10px] text-slate-400 mt-1 truncate">Smart Career Tracker</p>
              </div>
            )}
          </div>

          {isMobile ? (
            <button
              onClick={() => setMobileOpen(false)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition"
              aria-label="Close navigation menu"
            >
              <X className="w-5 h-5" />
            </button>
          ) : (
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="hidden lg:flex p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition"
              title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
          )}
        </div>

        {/* Navigation Links */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
          {/* Workspace Group */}
          <div>
            {!isCompact && (
              <p className="px-3 mb-2 text-[10px] font-bold uppercase tracking-widest text-slate-500">
                Workspace
              </p>
            )}
            <nav className="space-y-1">
              {workspaceItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleSelectTab(item.id)}
                    title={isCompact ? item.label : undefined}
                    className={`w-full flex items-center ${
                      isCompact ? 'justify-center px-2' : 'justify-between px-3.5'
                    } py-2.5 rounded-full text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-indigo-600/30 font-semibold'
                        : 'text-slate-400 hover:text-white hover:bg-white/[0.05]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                      {!isCompact && <span className="truncate">{item.label}</span>}
                    </div>
                    {!isCompact && item.badge !== undefined && item.badge > 0 && (
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          isActive ? 'bg-white/20 text-white' : item.badgeClass
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Tools Group */}
          <div>
            {!isCompact && (
              <p className="px-3 mb-2 text-[10px] font-bold uppercase tracking-widest text-slate-500">
                Insights & Prep
              </p>
            )}
            <nav className="space-y-1">
              {toolItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleSelectTab(item.id)}
                    title={isCompact ? item.label : undefined}
                    className={`w-full flex items-center ${
                      isCompact ? 'justify-center px-2' : 'justify-between px-3.5'
                    } py-2.5 rounded-full text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-indigo-600/30 font-semibold'
                        : 'text-slate-400 hover:text-white hover:bg-white/[0.05]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                      {!isCompact && <span className="truncate">{item.label}</span>}
                    </div>
                    {!isCompact && item.badge !== undefined && item.badge > 0 && (
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          isActive ? 'bg-white/20 text-white' : item.badgeClass
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Smart Suite Group */}
          <div>
            {!isCompact && (
              <p className="px-3 mb-2 text-[10px] font-bold uppercase tracking-widest text-slate-500">
                Smart Suite
              </p>
            )}
            <div className="space-y-1">
              <button
                onClick={() => handleToolClick(onOpenCopilot)}
                title={isCompact ? 'Copilot Clipper' : undefined}
                className={`w-full flex items-center ${
                  isCompact ? 'justify-center px-2' : 'justify-between px-3.5'
                } py-2.5 rounded-full text-sm font-medium text-indigo-200 bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-500/25 transition`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Zap className="w-4 h-4 text-amber-300 fill-amber-300 shrink-0" />
                  {!isCompact && <span className="truncate">Copilot Clipper</span>}
                </div>
                {!isCompact && (
                  <span className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded-full bg-indigo-500/30 text-indigo-200">
                    1-Click
                  </span>
                )}
              </button>

              <button
                onClick={() => handleToolClick(onOpenEmailSync)}
                title={isCompact ? 'Inbox Sync' : undefined}
                className={`w-full flex items-center ${
                  isCompact ? 'justify-center px-2' : 'gap-3 px-3.5'
                } py-2 rounded-full text-sm font-medium text-slate-400 hover:text-white hover:bg-white/[0.05] transition`}
              >
                <Mail className="w-4 h-4 text-rose-400 shrink-0" />
                {!isCompact && <span className="truncate">Inbox Sync</span>}
              </button>

              <button
                onClick={() => handleToolClick(onOpenAiModal)}
                title={isCompact ? 'AI Prep Assistant' : undefined}
                className={`w-full flex items-center ${
                  isCompact ? 'justify-center px-2' : 'gap-3 px-3.5'
                } py-2 rounded-full text-sm font-medium text-slate-400 hover:text-white hover:bg-white/[0.05] transition`}
              >
                <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
                {!isCompact && <span className="truncate">AI Prep Assistant</span>}
              </button>

              <button
                onClick={() => handleToolClick(onOpenTeacherModal)}
                title={isCompact ? 'Teacher Pitch Mode' : undefined}
                className={`w-full flex items-center ${
                  isCompact ? 'justify-center px-2' : 'gap-3 px-3.5'
                } py-2 rounded-full text-sm font-medium text-slate-400 hover:text-white hover:bg-white/[0.05] transition`}
              >
                <GraduationCap className="w-4 h-4 text-purple-400 shrink-0" />
                {!isCompact && <span className="truncate">Teacher Pitch</span>}
              </button>
            </div>
          </div>
        </div>

        {/* User Account Footer */}
        <div className="p-3 border-t border-[#1e2337] shrink-0">
          <div
            className={`flex items-center ${
              isCompact ? 'flex-col gap-2' : 'justify-between gap-2'
            } p-2.5 rounded-2xl bg-[#181c2e] border border-[#242b44]`}
          >
            <button
              onClick={() => handleToolClick(onOpenProfileModal)}
              className={`flex items-center gap-2.5 min-w-0 text-left group ${isCompact ? '' : 'flex-1'}`}
              title="Edit Profile"
            >
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-violet-500 to-blue-500 text-white font-bold text-xs flex items-center justify-center shrink-0 shadow">
                {getInitials(user?.name)}
              </div>
              {!isCompact && (
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-white truncate group-hover:text-indigo-300 transition">
                    {user?.name || 'User'}
                  </p>
                  <p className="text-[11px] text-slate-400 truncate">
                    {user?.targetRole || user?.role || 'Job Seeker'}
                  </p>
                </div>
              )}
            </button>

            <div className={`flex items-center ${isCompact ? 'gap-1' : 'gap-0.5'} shrink-0`}>
              {!isCompact && (
                <button
                  onClick={() => handleToolClick(onOpenProfileModal)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition"
                  title="Profile Settings"
                >
                  <Settings className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                onClick={onLogout}
                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/15 transition"
                title="Sign Out"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside
        className={`hidden lg:block shrink-0 transition-all duration-200 border-r border-[#1e2337] ${
          collapsed ? 'w-[76px]' : 'w-64'
        }`}
      >
        <div className="sticky top-0 h-screen">
          <SidebarContent isMobile={false} />
        </div>
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative w-72 max-w-[85vw] h-full shadow-2xl z-10 animate-slideInLeft">
            <SidebarContent isMobile={true} />
          </div>
        </div>
      )}
    </>
  );
}
