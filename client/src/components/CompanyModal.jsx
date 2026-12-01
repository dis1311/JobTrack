import React, { useState, useEffect } from 'react';
import { X, Building2, Globe, MapPin, Star, User, Mail, Phone } from 'lucide-react';

export default function CompanyModal({ isOpen, onClose, onSave, companyToEdit }) {
  const [formData, setFormData] = useState({
    name: '',
    website: '',
    location: '',
    industry: 'Software & Technology',
    careersUrl: '',
    rating: 5,
    notes: '',
    hrContact: {
      name: '',
      email: '',
      phone: '',
    },
  });

  useEffect(() => {
    if (companyToEdit) {
      setFormData({
        name: companyToEdit.name || '',
        website: companyToEdit.website || '',
        location: companyToEdit.location || '',
        industry: companyToEdit.industry || 'Software & Technology',
        careersUrl: companyToEdit.careersUrl || '',
        rating: companyToEdit.rating || 5,
        notes: companyToEdit.notes || '',
        hrContact: {
          name: companyToEdit.hrContact?.name || '',
          email: companyToEdit.hrContact?.email || '',
          phone: companyToEdit.hrContact?.phone || '',
        },
      });
    } else {
      setFormData({
        name: '',
        website: '',
        location: '',
        industry: 'Software & Technology',
        careersUrl: '',
        rating: 5,
        notes: '',
        hrContact: { name: '', email: '', phone: '' },
      });
    }
  }, [companyToEdit, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      alert('Please enter company name');
      return;
    }
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 max-w-lg w-full overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 text-base">
                {companyToEdit ? 'Edit Company Profile' : 'Add New Company'}
              </h3>
              <p className="text-xs text-slate-500">Save company details, website & contacts</p>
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
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs sm:text-sm">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Company Name *</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Google, Microsoft, Razorpay"
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Industry</label>
              <input
                type="text"
                value={formData.industry}
                onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                placeholder="e.g. Fintech, SaaS, IT Services"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Location</label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="e.g. Bengaluru, Hyderabad, Remote"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Company Website</label>
              <input
                type="url"
                value={formData.website}
                onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                placeholder="https://company.com"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Careers Portal URL</label>
              <input
                type="url"
                value={formData.careersUrl}
                onChange={(e) => setFormData({ ...formData, careersUrl: e.target.value })}
                placeholder="https://company.com/careers"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* HR Contact */}
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
            <span className="font-semibold text-slate-700 text-xs uppercase tracking-wider block">
              Recruiter / HR Contact (Optional)
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input
                type="text"
                placeholder="HR Name"
                value={formData.hrContact.name}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    hrContact: { ...formData.hrContact, name: e.target.value },
                  })
                }
                className="px-2.5 py-1.5 bg-white border border-slate-300 rounded-md text-xs"
              />
              <input
                type="email"
                placeholder="HR Email"
                value={formData.hrContact.email}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    hrContact: { ...formData.hrContact, email: e.target.value },
                  })
                }
                className="px-2.5 py-1.5 bg-white border border-slate-300 rounded-md text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Company Notes / Culture</label>
            <textarea
              rows={2}
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="e.g. High bar for data structures, good campus culture..."
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
            />
          </div>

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
              {companyToEdit ? 'Save Changes' : 'Add Company'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
