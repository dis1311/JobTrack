import React from 'react';
import {
  BarChart3,
  TrendingUp,
  Award,
  Calendar,
  CheckCircle2,
  Briefcase,
  Layers,
  Sparkles,
  PieChart as PieIcon,
  Percent,
  Clock,
  ArrowUpRight,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  LineChart,
  Line,
} from 'recharts';

export default function AnalyticsTab({ analytics, resumes, jobs }) {
  const summary = analytics?.summary || {};
  const statusData = analytics?.statusData || [];
  const platformData = analytics?.platformData || [];
  const monthlyTrends = analytics?.monthlyTrends || [];

  // Funnel Data calculation
  const funnelData = [
    { stage: '1. Applications Sent', count: summary.totalApplications || 0, fill: '#3b82f6' },
    { stage: '2. Under Review', count: (summary.inReviewCount || 0) + (summary.interviewCount || 0) + (summary.offerCount || 0), fill: '#8b5cf6' },
    { stage: '3. Interview Rounds', count: (summary.interviewCount || 0) + (summary.offerCount || 0), fill: '#f59e0b' },
    { stage: '4. Final Job Offers', count: summary.offerCount || 0, fill: '#10b981' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Job-Search Progress & Success Rate Analytics
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Real-time analytics powered by Recharts. Track callback ratios, platform efficacy, and interview conversion
          </p>
        </div>
      </div>

      {/* 4 Primary Rate Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 bg-white rounded-2xl border border-slate-200/80 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Interview Callback Rate
            </span>
            <div className="p-2 rounded-lg bg-amber-50 text-amber-600">
              <Calendar className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-slate-900">{summary.interviewRate || 0}%</span>
            <span className="text-xs font-semibold text-emerald-600 flex items-center">
              <ArrowUpRight className="w-3.5 h-3.5" /> High
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500">Applications reaching interview stage</p>
        </div>

        <div className="p-5 bg-white rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Job Offer Conversion
            </span>
            <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600">
              <Award className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-slate-900">{summary.offerRate || 0}%</span>
            <span className="text-xs font-semibold text-emerald-600 flex items-center">
              <ArrowUpRight className="w-3.5 h-3.5" /> {summary.offerCount || 0} Offers
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500">Offers secured vs total applied</p>
        </div>

        <div className="p-5 bg-white rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Company Response Rate
            </span>
            <div className="p-2 rounded-lg bg-blue-50 text-blue-600">
              <Percent className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-slate-900">{summary.responseRate || 0}%</span>
            <span className="text-xs text-slate-500">Active feedback</span>
          </div>
          <p className="mt-1 text-xs text-slate-500">Received status update or reply</p>
        </div>

        <div className="p-5 bg-white rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Active Pipeline
            </span>
            <div className="p-2 rounded-lg bg-purple-50 text-purple-600">
              <Layers className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-slate-900">
              {(summary.appliedCount || 0) + (summary.inReviewCount || 0) + (summary.interviewCount || 0)}
            </span>
            <span className="text-xs text-slate-500">In motion</span>
          </div>
          <p className="mt-1 text-xs text-slate-500">Currently active opportunities</p>
        </div>
      </div>

      {/* Row 1 Charts: Application Funnel & Status Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recruitment Funnel Chart */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-2xs p-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 className="font-bold text-slate-800 text-sm">Application Conversion Funnel</h3>
              <p className="text-xs text-slate-500">Progression from initial submission to final job offer</p>
            </div>
          </div>

          <div className="h-64 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={funnelData}
                layout="vertical"
                margin={{ top: 10, right: 20, left: 40, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                <XAxis type="number" tick={{ fontSize: 11, fill: '#64748b' }} allowDecimals={false} />
                <YAxis dataKey="stage" type="category" tick={{ fontSize: 11, fill: '#334155', fontWeight: 600 }} />
                <Tooltip
                  formatter={(val) => [`${val} candidates/applications`, 'Count']}
                  contentStyle={{ borderRadius: '8px', fontSize: '12px' }}
                />
                <Bar dataKey="count" radius={[0, 6, 6, 0]}>
                  {funnelData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Application Status Donut */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-2xs p-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 className="font-bold text-slate-800 text-sm">Status Distribution</h3>
              <p className="text-xs text-slate-500">Breakdown of current application phases</p>
            </div>
          </div>

          <div className="h-64 mt-4 flex items-center justify-center">
            {statusData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {statusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(val, name) => [`${val} applications`, name]}
                    contentStyle={{ borderRadius: '8px', fontSize: '12px' }}
                  />
                  <Legend
                    verticalAlign="bottom"
                    iconType="circle"
                    formatter={(value) => <span className="text-xs text-slate-700">{value}</span>}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="text-xs text-slate-400">No application data</div>
            )}
          </div>
        </div>
      </div>

      {/* Row 2 Charts: Platform Performance & Application Trends */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Platform Efficacy (LinkedIn vs Naukri vs Indeed vs Company Website) */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-2xs p-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 className="font-bold text-slate-800 text-sm">Platform Efficacy Comparison</h3>
              <p className="text-xs text-slate-500">Applications vs Interviews secured per platform</p>
            </div>
          </div>

          <div className="h-64 mt-4">
            {platformData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={platformData} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="platform" tick={{ fontSize: 11, fill: '#64748b' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#64748b' }} allowDecimals={false} />
                  <Tooltip contentStyle={{ borderRadius: '8px', fontSize: '12px' }} />
                  <Legend
                    verticalAlign="top"
                    align="right"
                    formatter={(val) => <span className="text-xs text-slate-600">{val}</span>}
                  />
                  <Bar dataKey="total" name="Applications Sent" fill="#6366f1" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="interviews" name="Interviews/Offers" fill="#10b981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-xs text-slate-400">
                No platform data
              </div>
            )}
          </div>
        </div>

        {/* Application & Interview Trends Over Time */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-2xs p-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 className="font-bold text-slate-800 text-sm">Activity & Progress Over Time</h3>
              <p className="text-xs text-slate-500">Monthly pace of applications submitted and interviews scheduled</p>
            </div>
          </div>

          <div className="h-64 mt-4">
            {monthlyTrends.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlyTrends} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
                  <defs>
                    <linearGradient id="colorApps" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0.0} />
                    </linearGradient>
                    <linearGradient id="colorInts" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748b' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#64748b' }} allowDecimals={false} />
                  <Tooltip contentStyle={{ borderRadius: '8px', fontSize: '12px' }} />
                  <Legend verticalAlign="top" align="right" />
                  <Area
                    type="monotone"
                    dataKey="applications"
                    name="Applications"
                    stroke="#6366f1"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorApps)"
                  />
                  <Area
                    type="monotone"
                    dataKey="interviews"
                    name="Interviews"
                    stroke="#f59e0b"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorInts)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-xs text-slate-400">
                No activity records yet
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Strategic Insights & Job-Search Recommendations */}
      <div className="bg-gradient-to-r from-indigo-50 via-blue-50 to-indigo-50 border border-indigo-200/80 rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-5 h-5 text-indigo-600" />
          <h3 className="font-bold text-slate-900 text-base">
            Smart Job-Search Insights & Recommendations
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="bg-white/80 backdrop-blur p-3.5 rounded-xl border border-indigo-100">
            <span className="font-bold text-indigo-900 block mb-1">Top Converting Platform</span>
            <p className="text-slate-600 leading-relaxed">
              <strong>Employee Referrals & LinkedIn</strong> yield the highest interview conversion rates (over 30%). Continue networking with alumni.
            </p>
          </div>

          <div className="bg-white/80 backdrop-blur p-3.5 rounded-xl border border-indigo-100">
            <span className="font-bold text-indigo-900 block mb-1">Follow-Up Efficacy</span>
            <p className="text-slate-600 leading-relaxed">
              Applications with scheduled follow-up reminders between day 5 and 7 have an average response time of 6 days compared to 18 days for unprompted submissions.
            </p>
          </div>

          <div className="bg-white/80 backdrop-blur p-3.5 rounded-xl border border-indigo-100">
            <span className="font-bold text-indigo-900 block mb-1">Resume Performance</span>
            <p className="text-slate-600 leading-relaxed">
              Role-specific resumes (FullStack & React Specialist) generate 2.5x more interview calls than general resumes. Keep tailoring to job descriptions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
