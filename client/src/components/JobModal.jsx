import React, { useState, useEffect } from 'react';
import { X, Briefcase, Building, MapPin, Globe, DollarSign, Calendar, Link, FileText, User, Bell } from 'lucide-react';

export default function JobModal({ isOpen, onClose, onSave, jobToEdit, resumes }) {
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    companyWebsite: '',
    platform: 'LinkedIn',
    status: 'Applied',
    location: 'Remote',
    type: 'Full-time',
    salary: '',
    appliedDate: new Date().toISOString().slice(0, 10),
    deadline: '',
    jobUrl: '',
    resumeVersion: 'Default Resume',
    priority: 'Medium',
    contactPerson: {
      name: '',
      email: '',
      phone: '',
      role: '',
    },
    followUpDate: '',
    description: '',
    notes: '',
    coverLetter: '',
    portfolioUrl: '',
    tagsInput: '',
  });

  useEffect(() => {
    if (jobToEdit) {
      setFormData({
        title: jobToEdit.title || '',
        company: jobToEdit.company || '',
        companyWebsite: jobToEdit.companyWebsite || '',
        platform: jobToEdit.platform || 'LinkedIn',
        status: jobToEdit.status || 'Applied',
        location: jobToEdit.location || 'Remote',
        type: jobToEdit.type || 'Full-time',
        salary: jobToEdit.salary || '',
        appliedDate: jobToEdit.appliedDate ? new Date(jobToEdit.appliedDate).toISOString().slice(0, 10) : new Date().toISOString().slice(0, 10),
        deadline: jobToEdit.deadline ? new Date(jobToEdit.deadline).toISOString().slice(0, 10) : '',
        jobUrl: jobToEdit.jobUrl || '',
        resumeVersion: jobToEdit.resumeVersion || 'Default Resume',
        priority: jobToEdit.priority || 'Medium',
        contactPerson: {
          name: jobToEdit.contactPerson?.name || '',
          email: jobToEdit.contactPerson?.email || '',
          phone: jobToEdit.contactPerson?.phone || '',
          role: jobToEdit.contactPerson?.role || '',
        },
        followUpDate: jobToEdit.followUpDate ? new Date(jobToEdit.followUpDate).toISOString().slice(0, 10) : '',
        description: jobToEdit.description || '',
        notes: jobToEdit.notes || '',
        coverLetter: jobToEdit.coverLetter || '',
        portfolioUrl: jobToEdit.portfolioUrl || '',
        tagsInput: (jobToEdit.tags || []).join(', '),
      });
    } else {
      setFormData({
        title: '',
        company: '',
        companyWebsite: '',
        platform: 'LinkedIn',
        status: 'Applied',
        location: 'Remote',
        type: 'Full-time',
        salary: '',
        appliedDate: new Date().toISOString().slice(0, 10),
        deadline: '',
        jobUrl: '',
        resumeVersion: resumes?.[0]?.fileName || 'Default Resume',
        priority: 'Medium',
        contactPerson: { name: '', email: '', phone: '', role: '' },
        followUpDate: '',
        description: '',
        notes: '',
        coverLetter: '',
        portfolioUrl: '',
        tagsInput: '#NewGrad, #Tech',
      });
    }
  }, [jobToEdit, isOpen, resumes]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.company.trim()) {
      alert('Please fill in Job Title and Company Name');
      return;
    }
    const tags = formData.tagsInput
      ? formData.tagsInput
          .split(',')
          .map((t) => t.trim())
          .filter((t) => t.length > 0)
          .map((t) => (t.startsWith('#') ? t : `#${t}`))
      : [];

    onSave({
      ...formData,
      tags,
    });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 max-w-2xl w-full overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 text-base">
                {jobToEdit ? 'Edit Job Application' : 'Add New Job Application'}
              </h3>
              <p className="text-xs text-slate-500">Record application details, status, and recruiter contacts</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="overflow-y-auto p-6 space-y-4 text-xs sm:text-sm">
          {/* Company & Title */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Company Name *</label>
              <input
                type="text"
                required
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                placeholder="e.g. Google, Infosys, Razorpay"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Job Title / Role *</label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g. Frontend Developer, SDE-1"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Platform & Status */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Platform Applied Through</label>
              <select
                value={formData.platform}
                onChange={(e) => setFormData({ ...formData, platform: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
              >
                <option value="LinkedIn">LinkedIn</option>
                <option value="Naukri">Naukri</option>
                <option value="Indeed">Indeed</option>
                <option value="Company Website">Company Website</option>
                <option value="Referral">Referral</option>
                <option value="Wellfound">Wellfound / AngelList</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Application Status</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500 font-medium"
              >
                <option value="Wishlist">Wishlist</option>
                <option value="Applied">Applied</option>
                <option value="In Review">In Review</option>
                <option value="Interview">Interview</option>
                <option value="Offer">Offer</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Job Type</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
              >
                <option value="Full-time">Full-time</option>
                <option value="Internship">Internship</option>
                <option value="Contract">Contract</option>
                <option value="Part-time">Part-time</option>
              </select>
            </div>
          </div>

          {/* Location & Salary */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Location</label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="e.g. Bengaluru / Remote / Hybrid"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Salary / Stipend</label>
              <input
                type="text"
                value={formData.salary}
                onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
                placeholder="e.g. ₹12 LPA or $80,000/yr"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Dates: Applied Date & Deadline */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Applied Date</label>
              <input
                type="date"
                value={formData.appliedDate}
                onChange={(e) => setFormData({ ...formData, appliedDate: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Deadline / Expiry</label>
              <input
                type="date"
                value={formData.deadline}
                onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Auto Follow-up Date</label>
              <input
                type="date"
                value={formData.followUpDate}
                onChange={(e) => setFormData({ ...formData, followUpDate: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Job URL & Resume Version */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Job Posting URL</label>
              <input
                type="url"
                value={formData.jobUrl}
                onChange={(e) => setFormData({ ...formData, jobUrl: e.target.value })}
                placeholder="https://..."
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Resume Version Used</label>
              <input
                type="text"
                value={formData.resumeVersion}
                onChange={(e) => setFormData({ ...formData, resumeVersion: e.target.value })}
                placeholder="e.g. FullStack_React_v2.pdf"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Recruiter / Contact details */}
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 space-y-2">
            <span className="font-semibold text-slate-700 flex items-center gap-1.5 text-xs uppercase tracking-wider">
              <User className="w-3.5 h-3.5 text-indigo-500" />
              Recruiter / Contact Person (Optional)
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <input
                type="text"
                placeholder="Recruiter Name"
                value={formData.contactPerson.name}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    contactPerson: { ...formData.contactPerson, name: e.target.value },
                  })
                }
                className="px-2.5 py-1.5 bg-white border border-slate-300 rounded-md text-xs"
              />
              <input
                type="email"
                placeholder="Recruiter Email"
                value={formData.contactPerson.email}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    contactPerson: { ...formData.contactPerson, email: e.target.value },
                  })
                }
                className="px-2.5 py-1.5 bg-white border border-slate-300 rounded-md text-xs"
              />
              <input
                type="text"
                placeholder="Role / Title"
                value={formData.contactPerson.role}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    contactPerson: { ...formData.contactPerson, role: e.target.value },
                  })
                }
                className="px-2.5 py-1.5 bg-white border border-slate-300 rounded-md text-xs"
              />
            </div>
          </div>

          {/* Tags & Portfolio URL (Simplify Feature) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Tags / Categories</label>
              <input
                type="text"
                value={formData.tagsInput}
                onChange={(e) => setFormData({ ...formData, tagsInput: e.target.value })}
                placeholder="e.g. #Summer2025, #Remote, #Fintech"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Portfolio / Work Sample Link</label>
              <input
                type="url"
                value={formData.portfolioUrl}
                onChange={(e) => setFormData({ ...formData, portfolioUrl: e.target.value })}
                placeholder="https://github.com/... or portfolio site"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Cover Letter (Simplify Feature) */}
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Cover Letter Submitted</label>
            <textarea
              rows={2}
              value={formData.coverLetter}
              onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
              placeholder="Paste custom cover letter or bullet points submitted with this application..."
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500 font-mono text-xs leading-relaxed"
            />
          </div>

          {/* Notes */}
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Notes & Application Details</label>
            <textarea
              rows={2}
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="e.g. Mentioned referral by college alumni. Next round is technical interview..."
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
            />
          </div>

          {/* Modal Footer */}
          <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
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
              {jobToEdit ? 'Save Changes' : 'Create Application'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
