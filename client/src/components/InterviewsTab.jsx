import React, { useState } from 'react';
import {
  Calendar as CalendarIcon,
  Clock,
  Video,
  ExternalLink,
  Plus,
  CheckCircle2,
  AlertCircle,
  FileText,
  User,
  Edit2,
  Trash2,
  CalendarPlus,
} from 'lucide-react';

export default function InterviewsTab({
  interviews,
  onOpenScheduleInterview,
  onEditInterview,
  onDeleteInterview,
  onUpdateStatus,
}) {
  const [filter, setFilter] = useState('upcoming'); // 'upcoming' | 'all' | 'past'

  const now = new Date();

  const filteredInterviews = interviews.filter((i) => {
    const interviewDate = new Date(i.date);
    if (filter === 'upcoming') {
      return interviewDate >= now && i.status !== 'Cancelled';
    }
    if (filter === 'past') {
      return interviewDate < now || i.status === 'Completed';
    }
    return true;
  });

  // Generate Google Calendar Link
  const createGoogleCalendarUrl = (item) => {
    const start = new Date(item.date).toISOString().replace(/-|:|\.\d\d\d/g, '');
    const end = new Date(new Date(item.date).getTime() + 60 * 60 * 1000)
      .toISOString()
      .replace(/-|:|\.\d\d\d/g, '');
    const title = encodeURIComponent(`Interview: ${item.company} (${item.round})`);
    const details = encodeURIComponent(
      `Role: ${item.role}\nRound: ${item.round}\nMeeting: ${item.meetingLink || 'Check company email'}\nNotes: ${item.prepNotes || ''}`
    );
    const location = encodeURIComponent(item.meetingLink || item.type);
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${start}/${end}&details=${details}&location=${location}`;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'Cancelled':
        return 'bg-rose-100 text-rose-800 border-rose-200';
      case 'Rescheduled':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      default:
        return 'bg-amber-100 text-amber-800 border-amber-200';
    }
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Interview Schedules & Preparation
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Never miss an interview round. Manage dates, virtual meeting links, and prep checklists
          </p>
        </div>

        <button
          onClick={onOpenScheduleInterview}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-xs transition self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Schedule Interview</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
        <button
          onClick={() => setFilter('upcoming')}
          className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition ${
            filter === 'upcoming'
              ? 'bg-indigo-600 text-white'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Upcoming Interviews
        </button>
        <button
          onClick={() => setFilter('past')}
          className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition ${
            filter === 'past'
              ? 'bg-indigo-600 text-white'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Completed / Past
        </button>
        <button
          onClick={() => setFilter('all')}
          className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition ${
            filter === 'all'
              ? 'bg-indigo-600 text-white'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          All ({interviews.length})
        </button>
      </div>

      {/* Interviews List / Cards */}
      <div className="space-y-4">
        {filteredInterviews.length === 0 ? (
          <div className="py-12 text-center text-slate-400 bg-white rounded-xl border border-slate-200">
            <CalendarIcon className="w-10 h-10 mx-auto text-slate-300 mb-2" />
            <p className="text-sm font-semibold">No interviews match this filter</p>
            <p className="text-xs text-slate-400 mt-1">Schedule an interview to start your prep checklist</p>
          </div>
        ) : (
          filteredInterviews.map((item) => {
            const dateObj = new Date(item.date);
            const isToday = new Date().toDateString() === dateObj.toDateString();
            const isUpcoming = dateObj >= now;

            return (
              <div
                key={item._id}
                className="bg-white rounded-xl border border-slate-200/90 shadow-2xs hover:shadow-md transition p-5 flex flex-col md:flex-row md:items-start justify-between gap-5"
              >
                {/* Left Side: Date Block & Role Info */}
                <div className="flex items-start gap-4">
                  {/* Big Date Badge */}
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-b from-indigo-50 to-indigo-100/60 border border-indigo-200 flex flex-col items-center justify-center shrink-0 shadow-2xs text-center">
                    <span className="text-[11px] font-bold text-red-500 uppercase tracking-wider leading-none">
                      {dateObj.toLocaleString('en-US', { month: 'short' })}
                    </span>
                    <span className="text-xl font-extrabold text-slate-900 leading-tight">
                      {dateObj.getDate()}
                    </span>
                    <span className="text-[10px] font-medium text-slate-500 leading-none">
                      {dateObj.toLocaleString('en-US', { weekday: 'short' })}
                    </span>
                  </div>

                  {/* Interview Information */}
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-bold text-slate-900 text-base">{item.company}</h3>
                      <span className="text-xs text-slate-500">· {item.role}</span>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-semibold border ${getStatusColor(item.status)}`}>
                        {item.status}
                      </span>
                      {isToday && (
                        <span className="px-2 py-0.5 text-[11px] font-bold rounded bg-rose-500 text-white animate-pulse">
                          Happening Today!
                        </span>
                      )}
                    </div>

                    <p className="text-xs font-semibold text-indigo-700">{item.round}</p>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pt-0.5">
                      <span className="flex items-center gap-1 font-medium">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        {item.time || dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                      <span className="flex items-center gap-1 font-medium">
                        <Video className="w-3.5 h-3.5 text-indigo-500" />
                        {item.type}
                      </span>
                      {item.interviewer?.name && (
                        <span className="flex items-center gap-1">
                          <User className="w-3.5 h-3.5 text-slate-400" />
                          {item.interviewer.name} {item.interviewer.role ? `(${item.interviewer.role})` : ''}
                        </span>
                      )}
                    </div>

                    {/* Prep Notes */}
                    {item.prepNotes && (
                      <div className="mt-2 text-xs text-slate-600 bg-amber-50/70 border border-amber-200/60 p-2.5 rounded-lg">
                        <span className="font-bold text-amber-900 block mb-0.5">Preparation Strategy:</span>
                        {item.prepNotes}
                      </div>
                    )}

                    {/* Post-interview Feedback */}
                    {item.feedback && (
                      <div className="mt-2 text-xs text-slate-600 bg-emerald-50/70 border border-emerald-200/60 p-2.5 rounded-lg">
                        <span className="font-bold text-emerald-900 block mb-0.5">Interview Feedback & Notes:</span>
                        {item.feedback}
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Side Actions */}
                <div className="flex flex-col sm:flex-row md:flex-col items-end gap-2.5 shrink-0 self-end md:self-start">
                  <div className="flex items-center gap-2">
                    {/* Join Meeting Link */}
                    {item.meetingLink && (
                      <a
                        href={item.meetingLink}
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center gap-1.5 shadow-2xs transition"
                      >
                        <Video className="w-3.5 h-3.5" />
                        <span>Join Meeting</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}

                    {/* Add to Google Calendar */}
                    {isUpcoming && (
                      <a
                        href={createGoogleCalendarUrl(item)}
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1.5 border border-slate-200 transition"
                        title="Add to Google Calendar"
                      >
                        <CalendarPlus className="w-3.5 h-3.5 text-indigo-600" />
                        <span>Add to GCal</span>
                      </a>
                    )}
                  </div>

                  {/* Status Dropdown & Edit / Delete */}
                  <div className="flex items-center gap-2 pt-1">
                    <select
                      value={item.status}
                      onChange={(e) => onUpdateStatus(item._id, e.target.value)}
                      className="text-xs bg-slate-50 border border-slate-300 rounded px-2 py-1 text-slate-700 font-medium"
                    >
                      <option value="Scheduled">Scheduled</option>
                      <option value="Completed">Completed</option>
                      <option value="Rescheduled">Rescheduled</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>

                    <button
                      onClick={() => onEditInterview(item)}
                      className="p-1.5 text-slate-400 hover:text-indigo-600 rounded hover:bg-slate-100 transition"
                      title="Edit Interview"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => onDeleteInterview(item._id)}
                      className="p-1.5 text-slate-400 hover:text-red-600 rounded hover:bg-red-50 transition"
                      title="Delete Interview"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
