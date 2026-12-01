import React, { useState } from 'react';
import {
  FileText,
  Plus,
  CheckCircle,
  TrendingUp,
  Download,
  Trash2,
  Edit2,
  Award,
  Tag,
  Star,
  ExternalLink,
} from 'lucide-react';

export default function ResumeTab({
  resumes,
  onOpenAddResume,
  onEditResume,
  onDeleteResume,
  onSetDefaultResume,
}) {
  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Resume Version Tracker & Performance
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Maintain role-tailored resumes and measure which version gets the highest interview conversion rate
          </p>
        </div>

        <button
          onClick={onOpenAddResume}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-xs transition self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add Resume Version</span>
        </button>
      </div>

      {/* Grid of Resume Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {resumes.map((res) => (
          <div
            key={res._id}
            className={`bg-white rounded-xl border p-5 shadow-2xs hover:shadow-md transition flex flex-col justify-between ${
              res.isDefault ? 'border-indigo-400 ring-2 ring-indigo-100' : 'border-slate-200'
            }`}
          >
            <div>
              {/* Header: Title, Version, Default badge */}
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm leading-snug">{res.title}</h3>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-[11px] font-bold text-indigo-600 bg-indigo-50 px-1.5 py-0.2 rounded">
                        {res.version || 'v1.0'}
                      </span>
                      {res.isDefault && (
                        <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.2 rounded flex items-center gap-0.5">
                          <CheckCircle className="w-2.5 h-2.5 text-emerald-600" />
                          Default
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Target Role */}
              <div className="mt-3">
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                  Target Role
                </span>
                <p className="text-xs font-bold text-slate-800 mt-0.5">{res.targetRole || 'General'}</p>
              </div>

              {/* Performance Metrics Box */}
              <div className="grid grid-cols-3 gap-2 mt-3 p-2.5 bg-slate-50 rounded-xl border border-slate-200 text-center">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-medium">Applied</span>
                  <p className="text-sm font-extrabold text-slate-800">{res.appliedCount || 0}</p>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-medium">Interviews</span>
                  <p className="text-sm font-extrabold text-amber-600">{res.interviewCount || 0}</p>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-medium">Callback %</span>
                  <p className="text-sm font-extrabold text-emerald-600">{res.conversionRate || 0}%</p>
                </div>
              </div>

              {/* Skills Tags */}
              {res.skills && res.skills.length > 0 && (
                <div className="mt-3">
                  <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                    Featured Skills
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {res.skills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-medium bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Notes */}
              {res.notes && (
                <p className="mt-3 text-xs text-slate-500 bg-slate-50/80 p-2 rounded-lg border border-slate-100 leading-relaxed">
                  {res.notes}
                </p>
              )}
            </div>

            {/* Footer Actions */}
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-[11px] text-slate-400 font-mono truncate max-w-[140px]">
                {res.fileName || 'resume.pdf'}
              </span>

              <div className="flex items-center gap-1.5">
                {!res.isDefault && (
                  <button
                    onClick={() => onSetDefaultResume(res._id)}
                    className="px-2 py-1 text-[11px] font-semibold text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 rounded transition"
                  >
                    Set Default
                  </button>
                )}
                <button
                  onClick={() => onEditResume(res)}
                  className="p-1.5 text-slate-400 hover:text-indigo-600 rounded hover:bg-slate-100 transition"
                  title="Edit Resume Details"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => onDeleteResume(res._id)}
                  className="p-1.5 text-slate-400 hover:text-red-600 rounded hover:bg-red-50 transition"
                  title="Delete Resume Version"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
