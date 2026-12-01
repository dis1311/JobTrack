import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, Video, User, Building, FileText, Link } from 'lucide-react';

export default function InterviewModal({
  isOpen,
  onClose,
  onSave,
  interviewToEdit,
  jobs,
  prefilledJob,
}) {
  const [formData, setFormData] = useState({
    jobId: '',
    company: '',
    role: '',
    round: 'Technical Round 1',
    date: new Date(Date.now() + 86400000).toISOString().slice(0, 10),
    time: '02:00 PM',
    type: 'Google Meet',
    meetingLink: '',
    interviewer: {
      name: '',
      role: '',
      email: '',
    },
    status: 'Scheduled',
    prepNotes: '',
    feedback: '',
  });

  useEffect(() => {
    if (interviewToEdit) {
      setFormData({
        jobId: interviewToEdit.jobId || '',
        company: interviewToEdit.company || '',
        role: interviewToEdit.role || '',
        round: interviewToEdit.round || 'Technical Round 1',
        date: interviewToEdit.date ? new Date(interviewToEdit.date).toISOString().slice(0, 10) : new Date().toISOString().slice(0, 10),
        time: interviewToEdit.time || '02:00 PM',
        type: interviewToEdit.type || 'Google Meet',
        meetingLink: interviewToEdit.meetingLink || '',
        interviewer: {
          name: interviewToEdit.interviewer?.name || '',
          role: interviewToEdit.interviewer?.role || '',
          email: interviewToEdit.interviewer?.email || '',
        },
        status: interviewToEdit.status || 'Scheduled',
        prepNotes: interviewToEdit.prepNotes || '',
        feedback: interviewToEdit.feedback || '',
      });
    } else if (prefilledJob) {
      setFormData({
        jobId: prefilledJob._id,
        company: prefilledJob.company || '',
        role: prefilledJob.title || '',
        round: 'Technical Round 1',
        date: new Date(Date.now() + 86400000).toISOString().slice(0, 10),
        time: '02:00 PM',
        type: 'Google Meet',
        meetingLink: '',
        interviewer: {
          name: prefilledJob.contactPerson?.name || '',
          role: prefilledJob.contactPerson?.role || '',
          email: prefilledJob.contactPerson?.email || '',
        },
        status: 'Scheduled',
        prepNotes: '',
        feedback: '',
      });
    } else {
      setFormData({
        jobId: '',
        company: '',
        role: '',
        round: 'Technical Round 1',
        date: new Date(Date.now() + 86400000).toISOString().slice(0, 10),
        time: '02:00 PM',
        type: 'Google Meet',
        meetingLink: '',
        interviewer: { name: '', role: '', email: '' },
        status: 'Scheduled',
        prepNotes: '',
        feedback: '',
      });
    }
  }, [interviewToEdit, prefilledJob, isOpen]);

  if (!isOpen) return null;

  const handleJobSelect = (jobId) => {
    const selected = jobs?.find((j) => j._id === jobId);
    if (selected) {
      setFormData((prev) => ({
        ...prev,
        jobId: selected._id,
        company: selected.company,
        role: selected.title,
        interviewer: {
          name: selected.contactPerson?.name || prev.interviewer.name,
          role: selected.contactPerson?.role || prev.interviewer.role,
          email: selected.contactPerson?.email || prev.interviewer.email,
        },
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.company.trim() || !formData.role.trim() || !formData.date) {
      alert('Please fill in Company, Role and Date');
      return;
    }
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 max-w-xl w-full overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-amber-50 text-amber-600">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 text-base">
                {interviewToEdit ? 'Edit Interview' : 'Schedule Interview Round'}
              </h3>
              <p className="text-xs text-slate-500">Record upcoming interview rounds & meeting links</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="overflow-y-auto p-6 space-y-4 text-xs sm:text-sm">
          {/* Link to existing application if any */}
          {jobs && jobs.length > 0 && !interviewToEdit && (
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Link to an Existing Application (Optional)
              </label>
              <select
                value={formData.jobId}
                onChange={(e) => handleJobSelect(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-700 focus:outline-none focus:border-indigo-500"
              >
                <option value="">-- Choose from your applications --</option>
                {jobs.map((j) => (
                  <option key={j._id} value={j._id}>
                    {j.company} - {j.title} ({j.status})
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Company & Role */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Company Name *</label>
              <input
                type="text"
                required
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                placeholder="e.g. Razorpay, Swiggy, Microsoft"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Job Role *</label>
              <input
                type="text"
                required
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                placeholder="e.g. Frontend Engineer, SDE-1"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Round & Mode */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Interview Round</label>
              <input
                type="text"
                value={formData.round}
                onChange={(e) => setFormData({ ...formData, round: e.target.value })}
                placeholder="e.g. Technical Round 1, System Design, HR"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Platform / Format</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
              >
                <option value="Google Meet">Google Meet</option>
                <option value="Zoom">Zoom</option>
                <option value="MS Teams">MS Teams</option>
                <option value="HackerRank / Coding Test">HackerRank / Coding Test</option>
                <option value="In-Person">In-Person</option>
                <option value="Phone Call">Phone Call</option>
              </select>
            </div>
          </div>

          {/* Date & Time */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Date *</label>
              <input
                type="date"
                required
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Time</label>
              <input
                type="text"
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                placeholder="e.g. 03:30 PM - 04:30 PM"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Meeting Link */}
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Meeting Link (URL)</label>
            <input
              type="url"
              value={formData.meetingLink}
              onChange={(e) => setFormData({ ...formData, meetingLink: e.target.value })}
              placeholder="https://meet.google.com/... or Teams link"
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
            />
          </div>

          {/* Interviewer */}
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
            <span className="font-semibold text-slate-700 text-xs uppercase tracking-wider block">
              Interviewer Info (Optional)
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input
                type="text"
                placeholder="Interviewer Name"
                value={formData.interviewer.name}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    interviewer: { ...formData.interviewer, name: e.target.value },
                  })
                }
                className="px-2.5 py-1.5 bg-white border border-slate-300 rounded-md text-xs"
              />
              <input
                type="text"
                placeholder="Role / Title (e.g. Engineering Manager)"
                value={formData.interviewer.role}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    interviewer: { ...formData.interviewer, role: e.target.value },
                  })
                }
                className="px-2.5 py-1.5 bg-white border border-slate-300 rounded-md text-xs"
              />
            </div>
          </div>

          {/* Prep Checklist / Notes */}
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Preparation Checklist & Notes</label>
            <textarea
              rows={2}
              value={formData.prepNotes}
              onChange={(e) => setFormData({ ...formData, prepNotes: e.target.value })}
              placeholder="e.g. Review payment system design, prepare STAR stories for behavioral questions..."
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
            />
          </div>

          {/* Feedback (if completed or editing) */}
          {interviewToEdit && (
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Post-Interview Feedback & Learnings</label>
              <textarea
                rows={2}
                value={formData.feedback}
                onChange={(e) => setFormData({ ...formData, feedback: e.target.value })}
                placeholder="How did the round go? Questions asked, self-assessment..."
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
              />
            </div>
          )}

          {/* Footer */}
          <div className="pt-3 border-t border-slate-200 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100 font-semibold transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-xs transition"
            >
              {interviewToEdit ? 'Update Interview' : 'Confirm Schedule'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
