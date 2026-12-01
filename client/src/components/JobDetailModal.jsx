import React from 'react';
import {
  X,
  Briefcase,
  ExternalLink,
  MapPin,
  DollarSign,
  Calendar,
  Building,
  User,
  Clock,
  History,
  Edit2,
  Trash2,
  PlusCircle,
  FileText,
  Mail,
  Phone,
} from 'lucide-react';

export default function JobDetailModal({
  job,
  isOpen,
  onClose,
  onEdit,
  onDelete,
  onScheduleInterview,
  onUpdateStatus,
}) {
  if (!isOpen || !job) return null;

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

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 max-w-2xl w-full overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-slate-900 to-indigo-950 text-white flex items-start justify-between">
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur border border-white/20 flex items-center justify-center text-white font-extrabold text-lg shrink-0">
              {job.company.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-bold text-lg sm:text-xl text-white">{job.company}</h3>
                <span className={`px-2 py-0.5 rounded-full text-xs font-semibold border ${getStatusBadge(job.status)}`}>
                  {job.status}
                </span>
              </div>
              <p className="text-sm text-indigo-200 font-medium">{job.title}</p>
              <div className="flex items-center gap-3 text-xs text-indigo-300 mt-1">
                <span>{job.platform}</span>
                <span>·</span>
                <span>{job.type || 'Full-time'}</span>
                <span>·</span>
                <span>{job.location || 'Remote'}</span>
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-5 text-sm">
          {/* Quick Info Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-[11px] font-semibold text-slate-400 uppercase">Salary</span>
              <p className="font-bold text-slate-800 text-xs sm:text-sm mt-0.5 truncate">
                {job.salary || 'Not specified'}
              </p>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-[11px] font-semibold text-slate-400 uppercase">Applied Date</span>
              <p className="font-bold text-slate-800 text-xs sm:text-sm mt-0.5">
                {new Date(job.appliedDate).toLocaleDateString()}
              </p>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-[11px] font-semibold text-slate-400 uppercase">Deadline</span>
              <p className="font-bold text-slate-800 text-xs sm:text-sm mt-0.5 truncate">
                {job.deadline ? new Date(job.deadline).toLocaleDateString() : 'None set'}
              </p>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-[11px] font-semibold text-slate-400 uppercase">Resume</span>
              <p className="font-bold text-indigo-600 text-xs sm:text-sm mt-0.5 truncate" title={job.resumeVersion}>
                {job.resumeVersion || 'Default'}
              </p>
            </div>
          </div>

          {/* Links: Job Posting & Company Site */}
          <div className="flex flex-wrap items-center gap-3">
            {job.jobUrl && (
              <a
                href={job.jobUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100 text-xs font-semibold border border-indigo-200 transition"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Original Job Posting</span>
              </a>
            )}
            {job.companyWebsite && (
              <a
                href={job.companyWebsite}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 text-xs font-semibold border border-slate-200 transition"
              >
                <Building className="w-3.5 h-3.5" />
                <span>Company Website</span>
              </a>
            )}
            {job.portfolioUrl && (
              <a
                href={job.portfolioUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 text-xs font-semibold border border-emerald-200 transition"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Submitted Portfolio / Work Sample</span>
              </a>
            )}
          </div>

          {/* Tags */}
          {job.tags && job.tags.length > 0 && (
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Tags:</span>
              {job.tags.map((t, idx) => (
                <span
                  key={idx}
                  className="px-2 py-0.5 rounded-md text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200"
                >
                  {t}
                </span>
              ))}
            </div>
          )}

          {/* Cover Letter */}
          {job.coverLetter && (
            <div>
              <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider text-slate-500 mb-1">
                Submitted Cover Letter
              </h4>
              <p className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-slate-700 text-xs font-mono whitespace-pre-wrap leading-relaxed">
                {job.coverLetter}
              </p>
            </div>
          )}

          {/* Recruiter / Contact details */}
          {job.contactPerson && (job.contactPerson.name || job.contactPerson.email) && (
            <div className="p-3.5 bg-indigo-50/60 rounded-xl border border-indigo-100 space-y-1">
              <span className="text-xs font-bold text-indigo-900 uppercase tracking-wider flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-indigo-600" />
                Contact / Recruiter Details
              </span>
              <div className="text-xs text-slate-700 mt-1 flex flex-wrap gap-x-4 gap-y-1">
                {job.contactPerson.name && <span><strong>Name:</strong> {job.contactPerson.name}</span>}
                {job.contactPerson.role && <span><strong>Role:</strong> {job.contactPerson.role}</span>}
                {job.contactPerson.email && (
                  <a
                    href={`mailto:${job.contactPerson.email}`}
                    className="text-indigo-600 hover:underline flex items-center gap-1"
                  >
                    <Mail className="w-3 h-3" />
                    {job.contactPerson.email}
                  </a>
                )}
                {job.contactPerson.phone && (
                  <span className="flex items-center gap-1 text-slate-600">
                    <Phone className="w-3 h-3" />
                    {job.contactPerson.phone}
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Notes */}
          {job.notes && (
            <div>
              <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider text-slate-500 mb-1">
                Notes & Interview Learnings
              </h4>
              <p className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-slate-700 text-xs sm:text-sm whitespace-pre-wrap leading-relaxed">
                {job.notes}
              </p>
            </div>
          )}

          {/* Application History Timeline */}
          <div>
            <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
              <History className="w-3.5 h-3.5 text-indigo-600" />
              Application Progress Timeline
            </h4>
            <div className="border-l-2 border-indigo-200 ml-2 space-y-3 pl-4 py-1">
              {job.history && job.history.length > 0 ? (
                job.history.map((h, idx) => (
                  <div key={idx} className="relative">
                    <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-indigo-600 border-2 border-white ring-2 ring-indigo-200" />
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-xs text-slate-800">{h.status}</span>
                      <span className="text-[11px] text-slate-400">
                        {new Date(h.date).toLocaleDateString()}
                      </span>
                    </div>
                    {h.note && <p className="text-xs text-slate-600 mt-0.5">{h.note}</p>}
                  </div>
                ))
              ) : (
                <div className="text-xs text-slate-400">Application initiated</div>
              )}
            </div>
          </div>
        </div>

        {/* Modal Footer / Actions */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                onClose();
                onScheduleInterview(job);
              }}
              className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-xs font-semibold flex items-center gap-1.5 transition shadow-2xs"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Schedule Interview</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                onClose();
                onEdit(job);
              }}
              className="px-3 py-1.5 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100 text-xs font-semibold flex items-center gap-1.5 transition"
            >
              <Edit2 className="w-3.5 h-3.5" />
              <span>Edit</span>
            </button>
            <button
              onClick={() => {
                onClose();
                onDelete(job._id);
              }}
              className="px-3 py-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 text-xs font-semibold flex items-center gap-1.5 transition"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Delete</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
