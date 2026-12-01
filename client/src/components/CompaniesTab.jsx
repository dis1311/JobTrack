import React, { useState } from 'react';
import {
  Building2,
  Search,
  Plus,
  ExternalLink,
  MapPin,
  Briefcase,
  Star,
  Mail,
  Edit2,
  Trash2,
  Globe,
} from 'lucide-react';

export default function CompaniesTab({
  companies,
  onOpenAddCompany,
  onEditCompany,
  onDeleteCompany,
  onFilterJobsByCompany,
}) {
  const [search, setSearch] = useState('');

  const filteredCompanies = companies.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.location?.toLowerCase().includes(search.toLowerCase()) ||
      c.industry?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Company Directory & Database
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Store company profiles, career portals, recruiter contacts, and your application history
          </p>
        </div>

        <button
          onClick={onOpenAddCompany}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-xs transition self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add Company</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-2xs flex items-center gap-2">
        <Search className="w-4 h-4 text-slate-400 shrink-0 ml-2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by company name, location, or industry..."
          className="w-full text-xs sm:text-sm bg-transparent focus:outline-none"
        />
      </div>

      {/* Grid of Company Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredCompanies.length === 0 ? (
          <div className="col-span-full py-12 text-center text-slate-400 bg-white rounded-xl border border-slate-200">
            <Building2 className="w-10 h-10 mx-auto text-slate-300 mb-2" />
            <p className="text-sm font-semibold">No companies found</p>
            <p className="text-xs text-slate-400 mt-1">Add a company to organize your target dream employers</p>
          </div>
        ) : (
          filteredCompanies.map((comp) => (
            <div
              key={comp._id}
              className="bg-white rounded-xl border border-slate-200/90 shadow-2xs hover:shadow-md transition-shadow p-5 flex flex-col justify-between"
            >
              <div>
                {/* Header row: Logo + Name + Rating */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-indigo-50 to-blue-100 border border-indigo-200/60 text-indigo-700 font-extrabold flex items-center justify-center text-base shadow-2xs">
                      {comp.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-base leading-tight">{comp.name}</h3>
                      <span className="text-xs text-indigo-600 font-medium">{comp.industry || 'Tech'}</span>
                    </div>
                  </div>

                  {/* Stars */}
                  <div className="flex items-center text-amber-400">
                    <Star className="w-4 h-4 fill-amber-400" />
                    <span className="text-xs font-bold text-slate-700 ml-1">{comp.rating || 5}.0</span>
                  </div>
                </div>

                {/* Location */}
                <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-600">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="truncate">{comp.location || 'Multiple Locations / Remote'}</span>
                </div>

                {/* Notes */}
                {comp.notes && (
                  <p className="mt-2 text-xs text-slate-500 line-clamp-2 leading-relaxed bg-slate-50 p-2 rounded-lg border border-slate-100">
                    {comp.notes}
                  </p>
                )}

                {/* Recruiter / HR Contact */}
                {comp.hrContact && (comp.hrContact.name || comp.hrContact.email) && (
                  <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center gap-1.5 text-xs text-slate-600">
                    <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="truncate">
                      {comp.hrContact.name ? `${comp.hrContact.name}: ` : ''}
                      {comp.hrContact.email || 'Contact saved'}
                    </span>
                  </div>
                )}
              </div>

              {/* Footer Actions */}
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  {comp.website && (
                    <a
                      href={comp.website}
                      target="_blank"
                      rel="noreferrer"
                      className="text-slate-500 hover:text-indigo-600 flex items-center gap-1 font-medium transition"
                    >
                      <Globe className="w-3.5 h-3.5" />
                      <span>Website</span>
                    </a>
                  )}
                  {comp.careersUrl && (
                    <a
                      href={comp.careersUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-indigo-600 hover:underline flex items-center gap-1 font-semibold transition"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Careers</span>
                    </a>
                  )}
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => onEditCompany(comp)}
                    className="p-1.5 text-slate-400 hover:text-indigo-600 rounded hover:bg-slate-100 transition"
                    title="Edit Company"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => onDeleteCompany(comp._id)}
                    className="p-1.5 text-slate-400 hover:text-red-600 rounded hover:bg-red-50 transition"
                    title="Delete Company"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
