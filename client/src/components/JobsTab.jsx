import React, { useState, useEffect } from 'react';
import {
  Briefcase,
  Search,
  Filter,
  Plus,
  Kanban,
  Table as TableIcon,
  Download,
  Upload,
  Calendar,
  ExternalLink,
  Edit2,
  Trash2,
  Clock,
  Eye,
  Building,
  MapPin,
  Tag,
  DollarSign,
  Zap,
  Mail,
  GripVertical,
  CheckCircle,
} from 'lucide-react';

export default function JobsTab({
  jobs,
  externalSearch = '',
  onOpenAddJob,
  onEditJob,
  onDeleteJob,
  onSelectJob,
  onUpdateJobStatus,
  onOpenCopilot,
  onOpenEmailSync,
  onOpenCsvImport,
}) {
  const [viewMode, setViewMode] = useState('kanban'); // 'kanban' | 'table'
  const [search, setSearch] = useState(externalSearch);

  useEffect(() => {
    if (externalSearch !== undefined) {
      setSearch(externalSearch);
    }
  }, [externalSearch]);
  const [selectedPlatform, setSelectedPlatform] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedTag, setSelectedTag] = useState('All');
  const [sortBy, setSortBy] = useState('appliedDate_desc');
  const [draggedOverCol, setDraggedOverCol] = useState(null);

  const platforms = ['All', 'LinkedIn', 'Naukri', 'Indeed', 'Company Website', 'Referral', 'Wellfound', 'Other'];
  const statuses = ['All', 'Wishlist', 'Applied', 'In Review', 'Interview', 'Offer', 'Rejected'];

  const kanbanColumns = [
    { id: 'Wishlist', label: 'Wishlist / Saved', color: 'border-slate-300 bg-slate-50 text-slate-700' },
    { id: 'Applied', label: 'Applied', color: 'border-blue-300 bg-blue-50 text-blue-700' },
    { id: 'In Review', label: 'Screening / OA', color: 'border-purple-300 bg-purple-50 text-purple-700' },
    { id: 'Interview', label: 'Interviewing', color: 'border-amber-300 bg-amber-50 text-amber-700' },
    { id: 'Offer', label: 'Offer', color: 'border-emerald-300 bg-emerald-50 text-emerald-700' },
    { id: 'Rejected', label: 'Rejected', color: 'border-rose-300 bg-rose-50 text-rose-700' },
  ];

  // Extract all unique tags
  const allTags = ['All', ...Array.from(new Set(jobs.flatMap((j) => j.tags || [])))];

  // Calculate days elapsed since applied
  const getDaysAgo = (dateStr) => {
    if (!dateStr) return 'Recently';
    const diffDays = Math.floor((new Date() - new Date(dateStr)) / (1000 * 60 * 60 * 24));
    if (diffDays <= 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays}d ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)}w ago`;
    return `${Math.floor(diffDays / 30)}mo ago`;
  };

  // Drag and Drop handlers
  const handleDragStart = (e, jobId) => {
    e.dataTransfer.setData('text/plain', jobId);
  };

  const handleDragOver = (e, colId) => {
    e.preventDefault();
    setDraggedOverCol(colId);
  };

  const handleDrop = (e, targetStatus) => {
    e.preventDefault();
    setDraggedOverCol(null);
    const jobId = e.dataTransfer.getData('text/plain');
    if (jobId) {
      onUpdateJobStatus(jobId, targetStatus);
    }
  };

  // Filtering and sorting
  const filteredJobs = jobs
    .filter((j) => {
      const matchSearch =
        search === '' ||
        j.company?.toLowerCase().includes(search.toLowerCase()) ||
        j.title?.toLowerCase().includes(search.toLowerCase()) ||
        j.location?.toLowerCase().includes(search.toLowerCase());
      const matchPlatform = selectedPlatform === 'All' || j.platform === selectedPlatform;
      const matchStatus = selectedStatus === 'All' || j.status === selectedStatus;
      const matchTag = selectedTag === 'All' || (j.tags && j.tags.includes(selectedTag));
      return matchSearch && matchPlatform && matchStatus && matchTag;
    })
    .sort((a, b) => {
      if (sortBy === 'appliedDate_asc') return new Date(a.appliedDate) - new Date(b.appliedDate);
      if (sortBy === 'company_asc') return (a.company || '').localeCompare(b.company || '');
      if (sortBy === 'company_desc') return (b.company || '').localeCompare(a.company || '');
      if (sortBy === 'deadline_asc') return new Date(a.deadline || '9999-12-31') - new Date(b.deadline || '9999-12-31');
      return new Date(b.appliedDate) - new Date(a.appliedDate);
    });

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Offer':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'Interview':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'In Review':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'Applied':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Rejected':
        return 'bg-rose-100 text-rose-800 border-rose-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const getPlatformBadge = (platform) => {
    switch (platform) {
      case 'LinkedIn':
        return 'bg-sky-50 text-sky-700 border-sky-200';
      case 'Naukri':
        return 'bg-blue-50 text-blue-800 border-blue-200';
      case 'Indeed':
        return 'bg-indigo-50 text-indigo-700 border-indigo-200';
      case 'Referral':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      default:
        return 'bg-slate-50 text-slate-600 border-slate-200';
    }
  };

  // Export to CSV
  const exportToCSV = () => {
    const headers = ['Company', 'Job Title', 'Platform', 'Status', 'Location', 'Type', 'Salary', 'Applied Date', 'Deadline', 'Tags', 'Job URL'];
    const rows = filteredJobs.map((j) => [
      `"${j.company}"`,
      `"${j.title}"`,
      `"${j.platform}"`,
      `"${j.status}"`,
      `"${j.location || ''}"`,
      `"${j.type || ''}"`,
      `"${j.salary || ''}"`,
      `"${new Date(j.appliedDate).toLocaleDateString()}"`,
      `"${j.deadline ? new Date(j.deadline).toLocaleDateString() : ''}"`,
      `"${(j.tags || []).join(' ')}"`,
      `"${j.jobUrl || ''}"`,
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `JobTrack_Applications_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-5">
      {/* Header Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Job Applications Pipeline
            </h1>
            <span className="px-2 py-0.5 text-xs font-bold rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
              {filteredJobs.length} Positions
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500">
            Drag cards across stages, auto-sync recruiter emails, or clip new postings with Copilot
          </p>
        </div>

        {/* Action Buttons Toolbar */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* Simplify Copilot Clipper Button */}
          <button
            onClick={onOpenCopilot}
            title="Simplify Copilot 1-Click Job Clipper & Autofill"
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white text-xs font-semibold shadow-xs transition"
          >
            <Zap className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
            <span>Copilot Clipper</span>
          </button>

          {/* Inbox Status Sync Button */}
          <button
            onClick={onOpenEmailSync}
            title="Gmail & Recruiter Email Status Sync"
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition"
          >
            <Mail className="w-3.5 h-3.5 text-red-500" />
            <span>Inbox Sync</span>
          </button>

          {/* Import CSV */}
          <button
            onClick={onOpenCsvImport}
            title="Import Applications from Excel / Simplify CSV"
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition"
          >
            <Upload className="w-3.5 h-3.5 text-indigo-600" />
            <span className="hidden sm:inline">Import CSV</span>
          </button>

          {/* Export CSV */}
          <button
            onClick={exportToCSV}
            title="Export Applications to CSV"
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 text-xs font-semibold transition"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Export</span>
          </button>

          {/* View Mode Toggle */}
          <div className="flex items-center p-1 bg-slate-200/80 rounded-lg">
            <button
              onClick={() => setViewMode('kanban')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition ${
                viewMode === 'kanban' ? 'bg-white text-indigo-700 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Kanban className="w-3.5 h-3.5" />
              <span>Kanban</span>
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition ${
                viewMode === 'table' ? 'bg-white text-indigo-700 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <TableIcon className="w-3.5 h-3.5" />
              <span>Table</span>
            </button>
          </div>

          {/* Manual Add Job */}
          <button
            onClick={onOpenAddJob}
            className="flex items-center gap-1 px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-xs transition"
          >
            <Plus className="w-4 h-4" />
            <span>Add Job</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-3.5 bg-white rounded-2xl border border-slate-200/80 shadow-sm space-y-2.5">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by company, job title, or location..."
              className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 lg:flex items-center gap-2.5">
            {/* Platform Filter */}
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-slate-500 font-medium whitespace-nowrap">Platform:</span>
              <select
                value={selectedPlatform}
                onChange={(e) => setSelectedPlatform(e.target.value)}
                className="w-full lg:w-auto py-2 px-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:border-indigo-500"
              >
                {platforms.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            {/* Status Filter */}
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-slate-500 font-medium whitespace-nowrap">Status:</span>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full lg:w-auto py-2 px-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:border-indigo-500"
              >
                {statuses.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort By */}
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-slate-500 font-medium whitespace-nowrap">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full lg:w-auto py-2 px-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:border-indigo-500"
              >
                <option value="appliedDate_desc">Newest Applied</option>
                <option value="appliedDate_asc">Oldest Applied</option>
                <option value="company_asc">Company (A-Z)</option>
                <option value="company_desc">Company (Z-A)</option>
                <option value="deadline_asc">Deadline (Soonest)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Tags Bar (Simplify Feature) */}
        {allTags.length > 1 && (
          <div className="flex items-center gap-1.5 overflow-x-auto pt-1 no-scrollbar text-xs">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider shrink-0 mr-1 flex items-center gap-1">
              <Tag className="w-3 h-3 text-indigo-500" /> Tags:
            </span>
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-2 py-0.5 rounded-full text-[11px] font-semibold whitespace-nowrap transition ${
                  selectedTag === tag
                    ? 'bg-indigo-600 text-white shadow-2xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Main View: Kanban or Table */}
      {viewMode === 'kanban' ? (
        /* KANBAN BOARD VIEW WITH NATIVE DRAG AND DROP */
        <div className="flex gap-4 items-start overflow-x-auto pb-4 snap-x snap-mandatory">
          {kanbanColumns.map((col) => {
            const colJobs = filteredJobs.filter((j) => j.status === col.id);
            const isTarget = draggedOverCol === col.id;

            return (
              <div
                key={col.id}
                onDragOver={(e) => handleDragOver(e, col.id)}
                onDrop={(e) => handleDrop(e, col.id)}
                className={`rounded-2xl border p-3.5 w-[275px] sm:w-[290px] shrink-0 snap-start transition-all ${
                  isTarget
                    ? 'bg-indigo-50/90 border-indigo-400 ring-2 ring-indigo-200'
                    : 'bg-slate-100/80 border-slate-200/80'
                }`}
              >
                {/* Column Header */}
                <div className="flex items-center justify-between pb-2 border-b border-slate-200/80 mb-3">
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-xs uppercase tracking-wider text-slate-700">
                      {col.label}
                    </span>
                    <span className="px-1.5 py-0.2 text-[10px] font-bold rounded-full bg-white border border-slate-200 text-slate-700">
                      {colJobs.length}
                    </span>
                  </div>
                </div>

                {/* Cards in Column */}
                <div className="space-y-3 min-h-[160px]">
                  {colJobs.length === 0 ? (
                    <div className="h-24 rounded-lg border-2 border-dashed border-slate-300/80 flex items-center justify-center text-xs text-slate-400 italic">
                      Drop jobs here
                    </div>
                  ) : (
                    colJobs.map((job) => (
                      <div
                        key={job._id}
                        draggable
                        onDragStart={(e) => handleDragStart(e, job._id)}
                        onClick={() => onSelectJob(job)}
                        className="bg-white rounded-xl p-3 border border-slate-200 shadow-2xs hover:shadow-md transition-shadow cursor-grab active:cursor-grabbing relative group"
                      >
                        {/* Company & Role */}
                        <div className="flex items-start justify-between gap-1.5">
                          <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-700 font-bold flex items-center justify-center text-[11px] border border-indigo-100 shrink-0">
                              {job.company.slice(0, 2).toUpperCase()}
                            </div>
                            <div>
                              <h4 className="font-bold text-slate-900 text-xs leading-snug group-hover:text-indigo-600 transition">
                                {job.company}
                              </h4>
                              <p className="text-[11px] text-slate-500 font-medium line-clamp-1">{job.title}</p>
                            </div>
                          </div>
                          <GripVertical className="w-3.5 h-3.5 text-slate-300 opacity-0 group-hover:opacity-100 transition shrink-0 cursor-grab" />
                        </div>

                        {/* Badges: Platform, Days Ago */}
                        <div className="flex flex-wrap items-center gap-1.5 mt-2">
                          <span
                            className={`px-1.5 py-0.2 rounded text-[10px] font-medium border ${getPlatformBadge(
                              job.platform
                            )}`}
                          >
                            {job.platform}
                          </span>
                          <span className="text-[10px] text-slate-500 bg-slate-100 px-1.5 py-0.2 rounded flex items-center gap-0.5">
                            <Clock className="w-2.5 h-2.5 text-slate-400" />
                            {getDaysAgo(job.appliedDate)}
                          </span>
                          {job.priority === 'High' && (
                            <span className="text-[9px] font-bold text-red-700 bg-red-50 border border-red-200 px-1.5 py-0.2 rounded">
                              High
                            </span>
                          )}
                        </div>

                        {/* Tags */}
                        {job.tags && job.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-2">
                            {job.tags.slice(0, 2).map((t, idx) => (
                              <span
                                key={idx}
                                className="text-[9px] font-semibold text-indigo-600 bg-indigo-50/80 px-1.5 py-0.2 rounded"
                              >
                                {t}
                              </span>
                            ))}
                            {job.tags.length > 2 && (
                              <span className="text-[9px] text-slate-400 font-medium">+{job.tags.length - 2}</span>
                            )}
                          </div>
                        )}

                        {/* Salary if present */}
                        {job.salary && (
                          <div className="mt-2 text-[11px] font-semibold text-emerald-700 flex items-center gap-0.5 truncate">
                            <DollarSign className="w-3 h-3 text-emerald-500 shrink-0" />
                            <span className="truncate">{job.salary}</span>
                          </div>
                        )}

                        {/* Quick Move / Status Transition Dropdown */}
                        <div
                          className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <span className="text-[10px] text-slate-400 font-mono">
                            {new Date(job.appliedDate).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                          </span>

                          <select
                            value={job.status}
                            onChange={(e) => onUpdateJobStatus(job._id, e.target.value)}
                            className="text-[10px] font-semibold bg-slate-50 border border-slate-200 rounded px-1.5 py-0.5 text-slate-700 hover:border-indigo-400 focus:outline-none"
                          >
                            {kanbanColumns.map((c) => (
                              <option key={c.id} value={c.id}>
                                Move to {c.label.split('/')[0]}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* TABLE / LIST VIEW */
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-600">
              <thead className="bg-slate-50 text-[11px] uppercase tracking-wider font-semibold text-slate-500 border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4">Company</th>
                  <th className="py-3 px-4">Role & Tags</th>
                  <th className="py-3 px-4">Platform</th>
                  <th className="py-3 px-4">Location</th>
                  <th className="py-3 px-4">Salary</th>
                  <th className="py-3 px-4">Applied</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredJobs.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-8 text-center text-slate-400 text-xs">
                      No job applications match your filters.
                    </td>
                  </tr>
                ) : (
                  filteredJobs.map((job) => (
                    <tr
                      key={job._id}
                      onClick={() => onSelectJob(job)}
                      className="hover:bg-slate-50/80 transition cursor-pointer group"
                    >
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100 text-indigo-700 font-bold flex items-center justify-center text-xs shrink-0">
                            {job.company.slice(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <span className="font-bold text-slate-900 group-hover:text-indigo-600 transition">
                              {job.company}
                            </span>
                            {job.companyWebsite && (
                              <a
                                href={job.companyWebsite}
                                target="_blank"
                                rel="noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="block text-[11px] text-slate-400 hover:text-indigo-500 truncate max-w-[130px]"
                              >
                                {job.companyWebsite.replace(/^https?:\/\//, '')}
                              </a>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-semibold text-slate-800 text-xs">{job.title}</div>
                        <div className="flex flex-wrap gap-1 mt-0.5">
                          {job.tags?.map((t, idx) => (
                            <span key={idx} className="text-[10px] text-indigo-600 font-medium">
                              {t}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-2 py-0.5 rounded text-xs font-medium border ${getPlatformBadge(
                            job.platform
                          )}`}
                        >
                          {job.platform}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-xs text-slate-600">{job.location || 'Remote'}</td>
                      <td className="py-3 px-4 text-xs font-semibold text-slate-700">
                        {job.salary || <span className="text-slate-400 font-normal">Not stated</span>}
                      </td>
                      <td className="py-3 px-4 text-xs text-slate-500">
                        <div>{new Date(job.appliedDate).toLocaleDateString()}</div>
                        <span className="text-[10px] text-slate-400">{getDaysAgo(job.appliedDate)}</span>
                      </td>
                      <td className="py-3 px-4" onClick={(e) => e.stopPropagation()}>
                        <select
                          value={job.status}
                          onChange={(e) => onUpdateJobStatus(job._id, e.target.value)}
                          className={`text-xs font-semibold px-2 py-1 rounded-md border focus:ring-1 focus:ring-indigo-500 cursor-pointer ${getStatusBadge(
                            job.status
                          )}`}
                        >
                          <option value="Wishlist">Wishlist</option>
                          <option value="Applied">Applied</option>
                          <option value="In Review">Screening</option>
                          <option value="Interview">Interview</option>
                          <option value="Offer">Offer</option>
                          <option value="Rejected">Rejected</option>
                        </select>
                      </td>
                      <td className="py-3 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => onEditJob(job)}
                            className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-slate-100 rounded transition"
                            title="Edit Application"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => onDeleteJob(job._id)}
                            className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded transition"
                            title="Delete Application"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
