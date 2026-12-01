import React, { useState } from 'react';
import {
  Bell,
  Plus,
  CheckCircle2,
  Clock,
  AlertCircle,
  Copy,
  Check,
  Send,
  Trash2,
  Calendar,
  Sparkles,
} from 'lucide-react';

export default function RemindersTab({
  reminders,
  templates,
  onOpenAddReminder,
  onToggleReminder,
  onDeleteReminder,
}) {
  const [filter, setFilter] = useState('active'); // 'active' | 'completed' | 'all'
  const [copiedId, setCopiedId] = useState(null);

  const now = new Date();

  const filteredReminders = reminders.filter((r) => {
    if (filter === 'active') return !r.isCompleted;
    if (filter === 'completed') return r.isCompleted;
    return true;
  });

  const handleCopyTemplate = (id, body) => {
    navigator.clipboard.writeText(body);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const getPriorityBadge = (priority) => {
    switch (priority) {
      case 'High':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'Medium':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Follow-Up & Interview Reminders
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Timely follow-ups boost interview response rates by over 40%. Track action items and use proven email templates
          </p>
        </div>

        <button
          onClick={onOpenAddReminder}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-xs transition self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>New Reminder</span>
        </button>
      </div>

      {/* Main Grid: Reminders List (Left) + Email Templates (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Reminders List (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 shadow-2xs p-5">
            {/* Filter buttons */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setFilter('active')}
                  className={`px-3 py-1 text-xs font-semibold rounded-lg transition ${
                    filter === 'active'
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  Pending ({reminders.filter((r) => !r.isCompleted).length})
                </button>
                <button
                  onClick={() => setFilter('completed')}
                  className={`px-3 py-1 text-xs font-semibold rounded-lg transition ${
                    filter === 'completed'
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  Completed ({reminders.filter((r) => r.isCompleted).length})
                </button>
                <button
                  onClick={() => setFilter('all')}
                  className={`px-3 py-1 text-xs font-semibold rounded-lg transition ${
                    filter === 'all'
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  All ({reminders.length})
                </button>
              </div>
            </div>

            {/* List */}
            <div className="mt-4 space-y-3">
              {filteredReminders.length === 0 ? (
                <div className="py-12 text-center text-slate-400">
                  <CheckCircle2 className="w-9 h-9 mx-auto text-emerald-400 mb-2" />
                  <p className="text-sm font-semibold">No reminders in this view</p>
                  <p className="text-xs text-slate-400 mt-0.5">Stay proactive to get regular recruiter responses</p>
                </div>
              ) : (
                filteredReminders.map((rem) => {
                  const dueDate = new Date(rem.dueDate);
                  const isOverdue = !rem.isCompleted && dueDate < now;

                  return (
                    <div
                      key={rem._id}
                      className={`p-3.5 rounded-xl border transition flex items-start justify-between gap-3 ${
                        rem.isCompleted
                          ? 'bg-slate-50 border-slate-200/80 opacity-70'
                          : isOverdue
                          ? 'bg-rose-50/40 border-rose-200'
                          : 'bg-white border-slate-200 hover:shadow-2xs'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        {/* Checkbox */}
                        <input
                          type="checkbox"
                          checked={rem.isCompleted}
                          onChange={() => onToggleReminder(rem._id, !rem.isCompleted)}
                          className="w-4 h-4 mt-1 rounded text-indigo-600 border-slate-300 focus:ring-indigo-500 cursor-pointer"
                        />

                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span
                              className={`font-bold text-sm ${
                                rem.isCompleted ? 'line-through text-slate-400' : 'text-slate-900'
                              }`}
                            >
                              {rem.title}
                            </span>
                            <span
                              className={`px-1.5 py-0.2 text-[10px] font-bold rounded border ${getPriorityBadge(
                                rem.priority
                              )}`}
                            >
                              {rem.priority} Priority
                            </span>
                          </div>

                          <div className="flex items-center gap-3 text-xs text-slate-500 mt-1 flex-wrap">
                            {rem.company && (
                              <span className="font-semibold text-slate-700">{rem.company}</span>
                            )}
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3 text-slate-400" />
                              Due: {dueDate.toLocaleDateString()}
                              {isOverdue && (
                                <span className="font-bold text-rose-600 ml-1">(Overdue)</span>
                              )}
                            </span>
                            <span className="text-[11px] px-1.5 py-0.2 bg-slate-100 rounded text-slate-600">
                              {rem.type}
                            </span>
                          </div>

                          {rem.notes && (
                            <p className="mt-1.5 text-xs text-slate-600 bg-slate-50 p-2 rounded border border-slate-100">
                              {rem.notes}
                            </p>
                          )}
                        </div>
                      </div>

                      <button
                        onClick={() => onDeleteReminder(rem._id)}
                        className="p-1.5 text-slate-400 hover:text-red-600 rounded hover:bg-red-50 transition shrink-0"
                        title="Delete Reminder"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Right: Email Follow-Up Templates Library (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 shadow-2xs p-5">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
              <div className="p-1.5 rounded-lg bg-indigo-50 text-indigo-600">
                <Send className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm">Follow-Up Email Templates</h3>
                <p className="text-[11px] text-slate-500">Ready-made drafts. Click copy & paste into your email!</p>
              </div>
            </div>

            <div className="mt-4 space-y-4 max-h-[600px] overflow-y-auto pr-1">
              {templates?.map((tpl) => {
                const isCopied = copiedId === tpl.id;
                return (
                  <div
                    key={tpl.id}
                    className="p-3.5 rounded-xl border border-slate-200/90 bg-slate-50/70 hover:bg-slate-50 transition"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="font-bold text-slate-900 text-xs">{tpl.title}</h4>
                        <p className="text-[11px] text-slate-500 mt-0.5">{tpl.description}</p>
                      </div>

                      <button
                        onClick={() => handleCopyTemplate(tpl.id, `Subject: ${tpl.subject}\n\n${tpl.body}`)}
                        className={`px-2.5 py-1 rounded-md text-xs font-semibold flex items-center gap-1 transition ${
                          isCopied
                            ? 'bg-emerald-600 text-white'
                            : 'bg-white border border-slate-300 text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-300'
                        }`}
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3 h-3" />
                            <span>Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="mt-2.5 p-2 bg-white rounded border border-slate-200 font-mono text-[10px] text-slate-700 max-h-32 overflow-y-auto leading-relaxed">
                      <div className="font-bold text-indigo-700 pb-1 mb-1 border-b border-slate-100 truncate">
                        Subject: {tpl.subject}
                      </div>
                      <div className="whitespace-pre-wrap">{tpl.body}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
