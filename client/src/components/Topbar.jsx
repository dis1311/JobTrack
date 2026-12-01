import React, { useState, useRef, useEffect } from 'react';
import {
  Menu,
  Plus,
  Zap,
  Mail,
  ChevronDown,
  User,
  LogOut,
  GraduationCap,
  Sparkles,
  Search,
  Bell,
} from 'lucide-react';

const TAB_META = {
  dashboard: { title: 'Dashboard', subtitle: 'Overview of your job search momentum' },
  jobs: { title: 'Applications Pipeline', subtitle: 'Track and drag opportunities across stages' },
  companies: { title: 'Company Directory', subtitle: 'Target employers, portals & recruiter notes' },
  interviews: { title: 'Interview Schedule', subtitle: 'Upcoming sessions, links & preparation notes' },
  resumes: { title: 'Resume Tracker', subtitle: 'Compare versions & interview callback rates' },
  reminders: { title: 'Reminders & Templates', subtitle: 'Stay on top of follow-ups & outreach' },
  analytics: { title: 'Search Analytics', subtitle: 'Funnel conversion & portal performance' },
};

export default function Topbar({
  activeTab,
  setActiveTab,
  user,
  stats,
  searchQuery,
  setSearchQuery,
  onOpenMobileMenu,
  onOpenAddJob,
  onOpenCopilot,
  onOpenEmailSync,
  onOpenProfileModal,
  onOpenTeacherModal,
  onOpenAiModal,
  onLogout,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  const meta = TAB_META[activeTab] || TAB_META.dashboard;
  const pendingReminders = stats?.pendingReminders || 0;

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getInitials = (name = '') => {
    const parts = name.trim().split(/\s+/);
    if (!parts[0]) return 'JT';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  const handleSearchKeyDown = (e) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      setActiveTab('jobs');
    }
  };

  return (
    <header className="sticky top-0 z-30 h-16 bg-[#0f1320]/90 backdrop-blur-md border-b border-[#1d2235] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
      {/* Left: Mobile Hamburger + Active View Title */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={onOpenMobileMenu}
          className="lg:hidden p-2 -ml-1 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition"
          aria-label="Open navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="min-w-0">
          <h1 className="text-base sm:text-xl font-bold text-white tracking-tight truncate">
            {meta.title}
          </h1>
          <p className="text-[11px] text-slate-400 hidden xl:block truncate">{meta.subtitle}</p>
        </div>
      </div>

      {/* Center: Quick Search Pill (matches Jobie dark topbar) */}
      <div className="hidden md:flex flex-1 max-w-sm mx-4">
        <div className="relative w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleSearchKeyDown}
            placeholder="Search jobs, companies, roles..."
            className="w-full pl-10 pr-4 py-2 rounded-full text-xs bg-[#171c2e] border border-[#252c45] text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition"
          />
        </div>
      </div>

      {/* Right: Action Icons + Add Job + User Dropdown */}
      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        <button
          onClick={onOpenCopilot}
          title="Copilot 1-Click Job Clipper"
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold bg-[#181d30] hover:bg-[#202742] text-indigo-300 border border-indigo-500/30 transition"
        >
          <Zap className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
          <span>Copilot</span>
        </button>

        <button
          onClick={onOpenEmailSync}
          title="Inbox Email Status Sync"
          className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#181d30] hover:bg-[#202742] text-slate-300 border border-[#252c45] transition relative"
        >
          <Mail className="w-4 h-4 text-rose-400" />
        </button>

        <button
          onClick={() => setActiveTab('reminders')}
          title="Reminders & Follow-ups"
          className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#181d30] hover:bg-[#202742] text-slate-300 border border-[#252c45] transition relative"
        >
          <Bell className="w-4 h-4 text-indigo-300" />
          {pendingReminders > 0 && (
            <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-indigo-500 text-white text-[10px] font-bold flex items-center justify-center">
              {pendingReminders}
            </span>
          )}
        </button>

        <button
          onClick={onOpenAddJob}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white shadow-lg shadow-indigo-600/25 transition active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">Add Job</span>
        </button>

        {/* User Profile Dropdown */}
        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex items-center gap-2.5 pl-1.5 pr-2.5 py-1 rounded-full border border-[#252c45] bg-[#171c2e] hover:bg-[#1e243a] transition"
          >
            <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-violet-500 to-blue-500 text-white text-xs font-bold flex items-center justify-center">
              {getInitials(user?.name)}
            </div>
            <div className="hidden md:block text-left leading-tight max-w-[120px]">
              <p className="text-xs font-semibold text-white truncate">{user?.name?.split(' ')[0] || 'Account'}</p>
              <p className="text-[10px] text-slate-400 truncate">{user?.role || 'Student'}</p>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {menuOpen && (
            <div className="absolute right-0 mt-2 w-60 rounded-2xl bg-[#151a2b] border border-[#262e48] shadow-2xl py-2 z-50 animate-fadeIn">
              <div className="px-4 py-2.5 border-b border-[#222942]">
                <p className="text-xs font-bold text-white truncate">{user?.name}</p>
                <p className="text-[11px] text-slate-400 truncate">{user?.email}</p>
                <span className="inline-block mt-1.5 px-2 py-0.5 rounded-md text-[10px] font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-400/25">
                  {user?.role || 'Student'} · {user?.targetRole || 'Job Seeker'}
                </span>
              </div>

              <div className="py-1">
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenProfileModal();
                  }}
                  className="w-full px-4 py-2 text-left text-xs font-medium text-slate-300 hover:text-white hover:bg-white/5 flex items-center gap-2.5"
                >
                  <User className="w-3.5 h-3.5 text-slate-400" />
                  <span>Profile & Career Goal</span>
                </button>
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenAiModal();
                  }}
                  className="w-full px-4 py-2 text-left text-xs font-medium text-slate-300 hover:text-white hover:bg-white/5 flex items-center gap-2.5"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>AI Resume & Prep</span>
                </button>
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenTeacherModal();
                  }}
                  className="w-full px-4 py-2 text-left text-xs font-medium text-slate-300 hover:text-white hover:bg-white/5 flex items-center gap-2.5"
                >
                  <GraduationCap className="w-3.5 h-3.5 text-purple-400" />
                  <span>Teacher Pitch Mode</span>
                </button>
              </div>

              <div className="pt-1 border-t border-[#222942]">
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    onLogout();
                  }}
                  className="w-full px-4 py-2 text-left text-xs font-semibold text-rose-400 hover:bg-rose-500/10 flex items-center gap-2.5"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
