import React, { useState } from 'react';
import {
  X,
  GraduationCap,
  Copy,
  Check,
  CheckCircle,
  AlertTriangle,
  Lightbulb,
  Cpu,
  Layers,
  Sparkles,
  Target,
  ExternalLink,
} from 'lucide-react';

export default function TeacherPresentationModal({ isOpen, onClose }) {
  const [copiedPitch, setCopiedPitch] = useState(false);

  if (!isOpen) return null;

  const teacherPitchText = `"JobTrack is a smart job application management system that helps students and freshers organize job applications from different platforms like Naukri, LinkedIn, and Indeed. It allows users to save company details, track application status, manage interviews, receive reminders, and analyze their job-search progress through one centralized dashboard."`;

  const handleCopyPitch = () => {
    navigator.clipboard.writeText(teacherPitchText);
    setCopiedPitch(true);
    setTimeout(() => setCopiedPitch(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-4xl w-full overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-600/50 backdrop-blur border border-indigo-400/40 text-white">
              <GraduationCap className="w-6 h-6 text-indigo-200" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-lg sm:text-xl text-white">JobTrack – Project Presentation Guide</h3>
                <span className="px-2 py-0.5 text-[11px] font-bold rounded-full bg-indigo-500/30 text-indigo-200 border border-indigo-400/30">
                  College / Viva Ready
                </span>
              </div>
              <p className="text-xs text-indigo-300">Smart Job Application Management System (Academic & Industry Overview)</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-sm">
          {/* Pitch for Teacher Callout Box */}
          <div className="p-5 bg-gradient-to-r from-indigo-50 via-purple-50 to-indigo-50 border-2 border-indigo-200 rounded-2xl relative shadow-2xs">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2 text-indigo-900 font-bold text-sm">
                <Sparkles className="w-4 h-4 text-purple-600" />
                <span>Short Explanation for Your Teacher / Viva Pitch:</span>
              </div>
              <button
                onClick={handleCopyPitch}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
                  copiedPitch
                    ? 'bg-emerald-600 text-white'
                    : 'bg-white text-indigo-700 border border-indigo-200 hover:bg-indigo-50 shadow-2xs'
                }`}
              >
                {copiedPitch ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Teacher Pitch</span>
                  </>
                )}
              </button>
            </div>
            <blockquote className="mt-2 text-slate-800 font-medium italic text-sm sm:text-base leading-relaxed bg-white/70 p-3.5 rounded-xl border border-indigo-100">
              {teacherPitchText}
            </blockquote>
            <p className="mt-2 text-[11px] font-bold text-indigo-700 uppercase tracking-wider">
              Main Objective: "Find jobs anywhere, manage all applications in one place."
            </p>
          </div>

          {/* Problem & Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl border border-rose-200 bg-rose-50/50">
              <span className="font-bold text-rose-900 text-xs uppercase tracking-wider block mb-1">
                1. The Problem
              </span>
              <p className="text-slate-700 text-xs leading-relaxed">
                Students and job seekers apply for multiple openings through fragmented platforms like <strong>Naukri, LinkedIn, Indeed</strong>, and company websites. They often forget application details, interview dates, follow-up timelines, and which resume was sent to which company.
              </p>
            </div>

            <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/50">
              <span className="font-bold text-emerald-900 text-xs uppercase tracking-wider block mb-1">
                2. The Proposed Solution
              </span>
              <p className="text-slate-700 text-xs leading-relaxed">
                <strong>JobTrack</strong> provides a centralized dashboard to save company and job details, track application statuses via Kanban & table views, manage interview schedules, store resume versions, send email follow-ups, and monitor progress with real-time visual analytics.
              </p>
            </div>
          </div>

          {/* 7 Main Features */}
          <div>
            <h4 className="font-bold text-slate-900 text-sm mb-3 flex items-center gap-2">
              <Target className="w-4 h-4 text-indigo-600" />
              <span>3. Core System Features</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-lg border border-slate-200 bg-slate-50">
                <span className="font-bold text-slate-800 block">1. Dashboard</span>
                <span className="text-slate-600">Total applications, in review, scheduled interviews, job offers, and rejections.</span>
              </div>
              <div className="p-3 rounded-lg border border-slate-200 bg-slate-50">
                <span className="font-bold text-slate-800 block">2. Job Management</span>
                <span className="text-slate-600">Add, edit, delete, and move jobs across Kanban stages or sortable list views.</span>
              </div>
              <div className="p-3 rounded-lg border border-slate-200 bg-slate-50">
                <span className="font-bold text-slate-800 block">3. Company Database</span>
                <span className="text-slate-600">Directory of company names, career websites, locations, and HR contact profiles.</span>
              </div>
              <div className="p-3 rounded-lg border border-slate-200 bg-slate-50">
                <span className="font-bold text-slate-800 block">4. Interview Calendar</span>
                <span className="text-slate-600">Schedule rounds, virtual links, prep notes, and 1-click Google Calendar integration.</span>
              </div>
              <div className="p-3 rounded-lg border border-slate-200 bg-slate-50">
                <span className="font-bold text-slate-800 block">5. Resume Tracker</span>
                <span className="text-slate-600">Store and compare multiple resume versions with live interview callback rates.</span>
              </div>
              <div className="p-3 rounded-lg border border-slate-200 bg-slate-50">
                <span className="font-bold text-slate-800 block">6. Reminders & Templates</span>
                <span className="text-slate-600">Follow-up alerts plus ready-made email templates for recruiter check-ins.</span>
              </div>
              <div className="p-3 rounded-lg border border-slate-200 bg-slate-50 col-span-full sm:col-span-1">
                <span className="font-bold text-slate-800 block">7. Visual Analytics</span>
                <span className="text-slate-600">Comprehensive charts showing status distribution, platform efficacy & trends.</span>
              </div>
            </div>
          </div>

          {/* Technology Stack */}
          <div>
            <h4 className="font-bold text-slate-900 text-sm mb-3 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-indigo-600" />
              <span>4. Technology Stack (MERN Architecture)</span>
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs">
              <div className="p-3 rounded-xl border border-indigo-200 bg-indigo-50/60">
                <span className="font-bold text-indigo-900 block text-sm">React.js & Vite</span>
                <span className="text-slate-600">Component UI, hooks & hot module reload</span>
              </div>
              <div className="p-3 rounded-xl border border-sky-200 bg-sky-50/60">
                <span className="font-bold text-sky-900 block text-sm">Tailwind CSS</span>
                <span className="text-slate-600">Modern responsive styling & design tokens</span>
              </div>
              <div className="p-3 rounded-xl border border-emerald-200 bg-emerald-50/60">
                <span className="font-bold text-emerald-900 block text-sm">Node & Express.js</span>
                <span className="text-slate-600">RESTful API backend & business logic</span>
              </div>
              <div className="p-3 rounded-xl border border-amber-200 bg-amber-50/60">
                <span className="font-bold text-amber-900 block text-sm">MongoDB & Recharts</span>
                <span className="text-slate-600">Mongoose schemas & interactive data visualizations</span>
              </div>
            </div>
          </div>

          {/* Advantages & Disadvantages */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50">
              <span className="font-bold text-slate-800 text-xs uppercase tracking-wider block mb-2 flex items-center gap-1.5 text-emerald-700">
                <CheckCircle className="w-4 h-4" /> 5. Advantages
              </span>
              <ul className="space-y-1.5 text-xs text-slate-600 list-disc list-inside">
                <li>Saves time and prevents missing critical interview dates.</li>
                <li>Organizes multiple job applications across different portals.</li>
                <li>Provides actionable analytics to refine resumes and target companies.</li>
                <li>Streamlines follow-up communications with recruiter email templates.</li>
                <li>Ideal for students, freshers, and university campus placement drives.</li>
              </ul>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50">
              <span className="font-bold text-slate-800 text-xs uppercase tracking-wider block mb-2 flex items-center gap-1.5 text-amber-700">
                <AlertTriangle className="w-4 h-4" /> 6. Current Disadvantages / Boundaries
              </span>
              <ul className="space-y-1.5 text-xs text-slate-600 list-disc list-inside">
                <li>Manual entry required for job applications in the initial version.</li>
                <li>Requires internet connection for cloud databases and calendar links.</li>
                <li>Depends on accurate user-entered information and dates.</li>
                <li>Application management system; cannot guarantee job selection.</li>
              </ul>
            </div>
          </div>

          {/* Future Scope */}
          <div className="p-4 rounded-xl border border-purple-200 bg-purple-50/50">
            <span className="font-bold text-purple-900 text-xs uppercase tracking-wider block mb-2 flex items-center gap-1.5">
              <Lightbulb className="w-4 h-4 text-purple-600" />
              7. Future Scope & Enhancements
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
              <div>• <strong>AI-based resume analysis:</strong> Automated ATS score matching for job descriptions.</div>
              <div>• <strong>Job portal integrations:</strong> Chrome extension to 1-click import jobs from LinkedIn/Naukri.</div>
              <div>• <strong>Automatic email reminders:</strong> SMTP/SendGrid background cron jobs for morning briefings.</div>
              <div>• <strong>AI interview preparation:</strong> Mock questions and automated feedback.</div>
              <div>• <strong>Mobile application:</strong> React Native mobile app for notifications on the go.</div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <span className="text-xs text-slate-500">Ready to demonstrate live to evaluators and peers</span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition"
          >
            Close Presentation Guide
          </button>
        </div>
      </div>
    </div>
  );
}
