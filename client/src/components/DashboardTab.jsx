import React, { useState } from 'react';
import {
  Briefcase,
  Calendar,
  Clock,
  ArrowRight,
  ExternalLink,
  Plus,
  Video,
  Award,
  Building2,
  MapPin,
  CheckCircle2,
  Send,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';

function CircularGauge({ value = 0, label, color = '#8b5cf6' }) {
  const clamped = Math.max(0, Math.min(100, Number(value) || 0));
  const radius = 24;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="relative w-16 h-16 flex items-center justify-center">
        <svg className="w-16 h-16 -rotate-90" viewBox="0 0 60 60">
          <circle
            cx="30"
            cy="30"
            r={radius}
            fill="none"
            stroke="#222840"
            strokeWidth="5"
          />
          <circle
            cx="30"
            cy="30"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="5"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
          />
        </svg>
        <span className="absolute text-xs font-extrabold text-white tabular-nums">{clamped}%</span>
      </div>
      <span className="text-[11px] font-medium text-slate-400 text-center">{label}</span>
    </div>
  );
}

export default function DashboardTab({
  user,
  analytics,
  jobs,
  companies,
  interviews,
  reminders,
  onOpenAddJob,
  onOpenScheduleInterview,
  onSelectJob,
  onUpdateJobStatus,
  setActiveTab,
}) {
  const [showAppsLine, setShowAppsLine] = useState(true);
  const [showInterviewsLine, setShowInterviewsLine] = useState(true);

  const summary = analytics?.summary || {};
  const monthlyTrends = analytics?.monthlyTrends || [];
  const upcomingInterviews =
    interviews?.filter((i) => new Date(i.date) >= new Date() && i.status !== 'Cancelled').slice(0, 3) || [];
  const pendingRemindersList = reminders?.filter((r) => !r.isCompleted).slice(0, 3) || [];

  const getInitials = (name = '') => {
    const parts = name.trim().split(/\s+/);
    if (!parts[0]) return 'JT';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  // 4 Vibrant Jobie-Style KPI Cards
  const kpiCards = [
    {
      label: 'Interviews Scheduled',
      value: summary.interviewCount || 0,
      sub: `${upcomingInterviews.length} upcoming sessions`,
      icon: Calendar,
      gradient: 'from-[#4c2f96] to-[#341f6c]',
      border: 'border-violet-400/20',
      iconBg: 'bg-white/15 text-white',
    },
    {
      label: 'Applications Sent',
      value: summary.totalApplications || 0,
      sub: `${summary.wishlistCount || 0} saved in wishlist`,
      icon: Briefcase,
      gradient: 'from-[#1d5488] to-[#13385d]',
      border: 'border-sky-400/20',
      iconBg: 'bg-white/15 text-white',
    },
    {
      label: 'Job Offers',
      value: summary.offerCount || 0,
      sub: `${summary.offerRate || 0}% offer conversion`,
      icon: Award,
      gradient: 'from-[#17684b] to-[#0e4632]',
      border: 'border-emerald-400/20',
      iconBg: 'bg-white/15 text-white',
    },
    {
      label: 'In Review / Screened',
      value: summary.inReviewCount || 0,
      sub: `${summary.pendingReminders || 0} follow-ups pending`,
      icon: Clock,
      gradient: 'from-[#754f1c] to-[#4e3411]',
      border: 'border-amber-400/20',
      iconBg: 'bg-white/15 text-white',
    },
  ];

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Offer':
        return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30';
      case 'Interview':
        return 'bg-amber-500/15 text-amber-300 border-amber-500/30';
      case 'In Review':
        return 'bg-violet-500/15 text-violet-300 border-violet-500/30';
      case 'Applied':
        return 'bg-sky-500/15 text-sky-300 border-sky-500/30';
      case 'Rejected':
        return 'bg-rose-500/15 text-rose-300 border-rose-500/30';
      default:
        return 'bg-slate-500/15 text-slate-300 border-slate-500/30';
    }
  };

  const companyPalette = [
    'bg-violet-600/25 text-violet-300 border-violet-500/30',
    'bg-sky-600/25 text-sky-300 border-sky-500/30',
    'bg-emerald-600/25 text-emerald-300 border-emerald-500/30',
    'bg-amber-600/25 text-amber-300 border-amber-500/30',
  ];

  return (
    <div className="space-y-6">
      {/* Row 1: 4 Vibrant Colored KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpiCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div
              key={idx}
              className={`rounded-2xl bg-gradient-to-br ${card.gradient} border ${card.border} p-5 shadow-lg transition-transform hover:-translate-y-0.5`}
            >
              <div className="flex items-center justify-between gap-3">
                <div className={`w-11 h-11 rounded-2xl ${card.iconBg} flex items-center justify-center shrink-0`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-right min-w-0">
                  <p className="text-xs font-medium text-white/80 truncate">{card.label}</p>
                  <p className="text-3xl font-extrabold text-white tabular-nums mt-0.5">{card.value}</p>
                </div>
              </div>
              <p className="text-[11px] text-white/70 mt-3 truncate">{card.sub}</p>
            </div>
          );
        })}
      </div>

      {/* Row 2: Left Profile + Gauges + Activities | Right Smooth Spline Stats + Interviews */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Profile & Recent Alerts Card */}
        <div className="lg:col-span-4 rounded-2xl bg-[#141827] border border-[#222840] p-5 shadow-xl space-y-6">
          {/* User Profile Avatar & Target Role */}
          <div className="flex flex-col items-center text-center pt-1">
            <div className="relative p-1 rounded-full bg-gradient-to-tr from-violet-500 via-indigo-500 to-cyan-400">
              <div className="w-20 h-20 rounded-full bg-[#191f33] flex items-center justify-center text-xl font-extrabold text-white">
                {getInitials(user?.name)}
              </div>
            </div>
            <h2 className="mt-3 text-base font-bold text-white">{user?.name || 'JobTrack Member'}</h2>
            <p className="text-xs text-slate-400">
              {user?.targetRole || 'Software Engineer'} · {user?.role || 'Student'}
            </p>
          </div>

          {/* 3 Circular Progress Rings */}
          <div className="grid grid-cols-3 gap-2 py-4 border-y border-[#222840]">
            <CircularGauge value={summary.interviewRate || 0} label="Callback" color="#f59e0b" />
            <CircularGauge value={summary.responseRate || 0} label="Response" color="#10b981" />
            <CircularGauge value={summary.offerRate || 0} label="Offer Rate" color="#8b5cf6" />
          </div>

          {/* Recent Activities / Follow-Up Alerts */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-white">Recent Alerts</h3>
              <button
                onClick={() => setActiveTab('reminders')}
                className="text-xs font-semibold text-indigo-400 hover:text-indigo-300"
              >
                View All
              </button>
            </div>

            <div className="space-y-2.5">
              {pendingRemindersList.length === 0 ? (
                <div className="py-5 text-center text-slate-400 text-xs">
                  <CheckCircle2 className="w-6 h-6 mx-auto text-emerald-400 mb-1" />
                  All follow-ups completed!
                </div>
              ) : (
                pendingRemindersList.map((rem) => (
                  <div
                    key={rem._id}
                    className="p-3 rounded-xl bg-[#191f33] border border-[#252d47] flex items-start gap-3"
                  >
                    <div className="w-8 h-8 rounded-lg bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 flex items-center justify-center shrink-0">
                      <Send className="w-3.5 h-3.5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-slate-200 line-clamp-2">{rem.title}</p>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        {rem.company ? `${rem.company} · ` : ''}
                        {new Date(rem.dueDate).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Vacancy / Application Stats Chart + Upcoming Interviews */}
        <div className="lg:col-span-8 space-y-6">
          {/* Application & Interview Spline Chart */}
          <div className="rounded-2xl bg-[#141827] border border-[#222840] p-5 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#222840]">
              <div>
                <h3 className="text-base font-bold text-white">Application &amp; Interview Stats</h3>
                <p className="text-xs text-slate-400">Monthly job applications vs interview callbacks</p>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <button
                  onClick={() => setShowAppsLine(!showAppsLine)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold border transition flex items-center gap-1.5 ${
                    showAppsLine
                      ? 'bg-violet-500/20 text-violet-300 border-violet-500/40'
                      : 'bg-[#191f33] text-slate-500 border-[#252d47]'
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-violet-400" />
                  Applications
                </button>
                <button
                  onClick={() => setShowInterviewsLine(!showInterviewsLine)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold border transition flex items-center gap-1.5 ${
                    showInterviewsLine
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                      : 'bg-[#191f33] text-slate-500 border-[#252d47]'
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  Interviews
                </button>
              </div>
            </div>

            <div className="h-64 mt-4">
              {monthlyTrends.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={monthlyTrends} margin={{ top: 10, right: 12, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="appsGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.35} />
                        <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="intGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.35} />
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#222840" />
                    <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} allowDecimals={false} axisLine={false} tickLine={false} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#191f33',
                        borderColor: '#2d3659',
                        borderRadius: '12px',
                        color: '#fff',
                        fontSize: '12px',
                      }}
                    />
                    {showAppsLine && (
                      <Area
                        type="monotone"
                        dataKey="applications"
                        name="Applications"
                        stroke="#8b5cf6"
                        strokeWidth={3}
                        fill="url(#appsGrad)"
                      />
                    )}
                    {showInterviewsLine && (
                      <Area
                        type="monotone"
                        dataKey="interviews"
                        name="Interviews"
                        stroke="#10b981"
                        strokeWidth={3}
                        fill="url(#intGrad)"
                      />
                    )}
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-xs text-slate-400">
                  Add job applications to see your monthly trend chart.
                </div>
              )}
            </div>
          </div>

          {/* Upcoming Interviews Compact Card */}
          <div className="rounded-2xl bg-[#141827] border border-[#222840] p-5 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-[#222840]">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-amber-400" />
                <h3 className="text-sm font-bold text-white">Upcoming Interviews</h3>
                <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-amber-500/20 text-amber-300">
                  {upcomingInterviews.length} Scheduled
                </span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={onOpenScheduleInterview}
                  className="text-xs font-semibold text-slate-300 hover:text-white flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" /> Schedule
                </button>
                <button
                  onClick={() => setActiveTab('interviews')}
                  className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
                >
                  View All <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="mt-4 space-y-3">
              {upcomingInterviews.length === 0 ? (
                <div className="py-6 text-center text-slate-400 text-xs">
                  No upcoming interviews scheduled.
                </div>
              ) : (
                upcomingInterviews.map((int) => {
                  const dateObj = new Date(int.date);
                  return (
                    <div
                      key={int._id}
                      className="p-3.5 rounded-xl bg-[#191f33] border border-[#252d47] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-[#121626] border border-[#2a3352] flex flex-col items-center justify-center shrink-0">
                          <span className="text-[10px] font-bold text-rose-400 uppercase leading-none">
                            {dateObj.toLocaleString('en-US', { month: 'short' })}
                          </span>
                          <span className="text-sm font-extrabold text-white leading-tight">
                            {dateObj.getDate()}
                          </span>
                        </div>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h4 className="font-bold text-white text-sm">{int.company}</h4>
                            <span className="text-xs text-slate-400">· {int.role}</span>
                          </div>
                          <p className="text-xs text-slate-300 mt-0.5">{int.round}</p>
                          <div className="flex items-center gap-3 text-[11px] text-slate-400 mt-1">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {int.time || dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                            <span className="flex items-center gap-1">
                              <Video className="w-3 h-3 text-indigo-400" />
                              {int.type}
                            </span>
                          </div>
                        </div>
                      </div>

                      {int.meetingLink && (
                        <a
                          href={int.meetingLink}
                          target="_blank"
                          rel="noreferrer"
                          className="px-3 py-1.5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1 self-end sm:self-center transition"
                        >
                          <span>Join</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Row 3: Active Job Applications Cards (Jobie Recommended Jobs layout) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-white">Recent Applications</h3>
            <p className="text-xs text-slate-400">Click any card to inspect details or update status</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenAddJob}
              className="px-3 py-1.5 rounded-full text-xs font-semibold bg-[#181d30] hover:bg-[#222942] text-slate-200 border border-[#283150] flex items-center gap-1 transition"
            >
              <Plus className="w-3.5 h-3.5" /> New
            </button>
            <button
              onClick={() => setActiveTab('jobs')}
              className="px-3 py-1.5 rounded-full text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
            >
              View All ({jobs.length}) <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {jobs.slice(0, 6).map((job, idx) => (
            <div
              key={job._id}
              onClick={() => onSelectJob(job)}
              className="rounded-2xl bg-[#141827] hover:bg-[#191e32] border border-[#222840] hover:border-indigo-500/40 p-5 cursor-pointer transition-all group shadow-lg"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-400 truncate">{job.company}</p>
                  <h4 className="text-sm font-bold text-white group-hover:text-indigo-300 transition truncate mt-0.5">
                    {job.title}
                  </h4>
                </div>
                <div
                  className={`w-10 h-10 rounded-xl border flex items-center justify-center font-extrabold text-xs shrink-0 ${
                    companyPalette[idx % companyPalette.length]
                  }`}
                >
                  {job.company.slice(0, 2).toUpperCase()}
                </div>
              </div>

              <p className="text-xs font-semibold text-emerald-400 mt-3 truncate">
                {job.salary || 'Compensation not listed'}
              </p>

              <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                {job.description || job.notes || `Applied via ${job.platform} for ${job.title}.`}
              </p>

              <div className="mt-4 pt-3 border-t border-[#222840] flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-[#1d233a] text-slate-300 truncate">
                    {job.platform}
                  </span>
                  <span className="text-[11px] text-slate-400 flex items-center gap-1 truncate">
                    <MapPin className="w-3 h-3 shrink-0" />
                    <span className="truncate">{job.location || 'Remote'}</span>
                  </span>
                </div>

                <div onClick={(e) => e.stopPropagation()}>
                  <select
                    value={job.status}
                    onChange={(e) => onUpdateJobStatus(job._id, e.target.value)}
                    className={`text-[10px] font-bold px-2.5 py-1 rounded-full border bg-[#141827] focus:outline-none cursor-pointer ${getStatusBadge(
                      job.status
                    )}`}
                  >
                    <option value="Wishlist">Wishlist</option>
                    <option value="Applied">Applied</option>
                    <option value="In Review">In Review</option>
                    <option value="Interview">Interview</option>
                    <option value="Offer">Offer</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Row 4: Featured Companies Strip */}
      {companies && companies.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white">Target Companies</h3>
            <button
              onClick={() => setActiveTab('companies')}
              className="px-3 py-1 rounded-full text-xs font-semibold border border-[#252d47] text-slate-300 hover:text-white hover:border-indigo-500/40 flex items-center gap-1 transition"
            >
              View More <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {companies.slice(0, 4).map((comp, idx) => (
              <div
                key={comp._id}
                onClick={() => setActiveTab('companies')}
                className="rounded-2xl bg-[#141827] hover:bg-[#191e32] border border-[#222840] p-4 flex items-center gap-3.5 cursor-pointer transition"
              >
                <div
                  className={`w-11 h-11 rounded-xl border flex items-center justify-center font-extrabold text-sm shrink-0 ${
                    companyPalette[idx % companyPalette.length]
                  }`}
                >
                  {comp.name.slice(0, 2).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-white truncate">{comp.name}</h4>
                  <p className="text-xs text-slate-400 truncate flex items-center gap-1">
                    <Building2 className="w-3 h-3 shrink-0" />
                    {comp.industry || 'Technology'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
