import React, { useState } from 'react';
import {
  X,
  Zap,
  Sparkles,
  Link as LinkIcon,
  Building,
  Briefcase,
  MapPin,
  DollarSign,
  Tag,
  CheckCircle,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';

export default function CopilotClipperModal({ isOpen, onClose, onSaveJob }) {
  const [inputUrl, setInputUrl] = useState('');
  const [inputText, setInputText] = useState('');
  const [isParsing, setIsParsing] = useState(false);
  const [parsedJob, setParsedJob] = useState(null);

  if (!isOpen) return null;

  // Presets simulating Copilot capturing jobs from popular job portals
  const samplePresets = [
    {
      label: 'LinkedIn: Stripe Frontend Engineer',
      url: 'https://www.linkedin.com/jobs/view/stripe-frontend-engineer-remote',
      text: `Stripe is hiring a Software Engineer, Frontend (React, TypeScript). 
Location: Remote (US / Global). 
Salary: $140,000 - $185,000 USD/year + Equity.
About the role: Build intuitive payment dashboards and financial infrastructure interfaces using React, TypeScript, and modern web APIs. Minimum 1+ years experience or fresh grad with strong internship projects.`,
    },
    {
      label: 'Naukri: Zepto SDE-1 (Full Stack)',
      url: 'https://www.naukri.com/job-listings-zepto-software-development-engineer-1',
      text: `Zepto Quick Commerce is hiring SDE-1 (Node.js & React).
Location: Bengaluru, Karnataka (On-site / Hybrid).
CTC: ₹18,00,000 - ₹24,00,000 LPA.
Skills required: Strong data structures, React.js, Express, Redis, high-throughput microservices. Apply before deadline next month.`,
    },
    {
      label: 'Indeed: Microsoft Azure Cloud Intern',
      url: 'https://in.indeed.com/viewjob?jk=microsoft-azure-software-intern',
      text: `Microsoft Corporation - Azure Cloud Engineering Intern (Summer 2025).
Location: Hyderabad / Bengaluru.
Stipend: ₹1,25,000 per month.
Requirements: Currently enrolled in Bachelor's or Master's in CS/IT. Strong proficiency in C++, Java, Python, or Go. Familiarity with cloud primitives and distributed systems.`,
    },
  ];

  const handleLoadPreset = (preset) => {
    setInputUrl(preset.url);
    setInputText(preset.text);
    runParser(preset.url, preset.text);
  };

  const runParser = (url, text) => {
    setIsParsing(true);
    setTimeout(() => {
      const combined = (url + ' ' + text).toLowerCase();

      // Company detection
      let company = 'Tech Company';
      if (combined.includes('stripe')) company = 'Stripe';
      else if (combined.includes('zepto')) company = 'Zepto';
      else if (combined.includes('microsoft')) company = 'Microsoft';
      else if (combined.includes('google')) company = 'Google';
      else if (combined.includes('amazon')) company = 'Amazon';
      else if (combined.includes('uber')) company = 'Uber';
      else if (combined.includes('swiggy')) company = 'Swiggy';
      else if (combined.includes('zomato')) company = 'Zomato';

      // Title detection
      let title = 'Software Engineer';
      if (combined.includes('frontend')) title = 'Frontend Engineer (React / TypeScript)';
      else if (combined.includes('full stack') || combined.includes('fullstack')) title = 'Full Stack Developer';
      else if (combined.includes('sde-1') || combined.includes('sde 1')) title = 'SDE-1 (Software Development Engineer)';
      else if (combined.includes('intern')) title = 'Software Engineering Intern (Summer 2025)';
      else if (combined.includes('backend')) title = 'Backend Engineer (Node.js / Go)';

      // Platform detection
      let platform = 'Other';
      if (combined.includes('linkedin')) platform = 'LinkedIn';
      else if (combined.includes('naukri')) platform = 'Naukri';
      else if (combined.includes('indeed')) platform = 'Indeed';
      else if (combined.includes('greenhouse') || combined.includes('lever') || combined.includes('careers')) platform = 'Company Website';

      // Location
      let location = 'Remote';
      if (combined.includes('bengaluru') || combined.includes('bangalore')) location = 'Bengaluru, India';
      else if (combined.includes('hyderabad')) location = 'Hyderabad, India';
      else if (combined.includes('pune')) location = 'Pune, India';
      else if (combined.includes('gurgaon')) location = 'Gurgaon, India';
      else if (combined.includes('hybrid')) location = 'Hybrid (Remote / Office)';

      // Type
      let type = combined.includes('intern') ? 'Internship' : 'Full-time';

      // Salary
      let salary = '';
      if (combined.includes('$140,000')) salary = '$140,000 - $185,000 / yr';
      else if (combined.includes('18,00,000') || combined.includes('18 lpa') || combined.includes('24 lpa')) salary = '₹18 - ₹24 LPA';
      else if (combined.includes('1,25,000')) salary = '₹1,25,000 / month stipend';
      else if (combined.includes('lpa')) salary = 'Market Competitive';

      // Tags
      const tags = ['#CopilotClipped'];
      if (type === 'Internship') tags.push('#Internship', '#Summer2025');
      if (combined.includes('new grad') || combined.includes('freshers') || combined.includes('sde-1')) tags.push('#NewGrad');
      if (location.toLowerCase().includes('remote')) tags.push('#Remote');
      if (combined.includes('fintech') || company === 'Stripe') tags.push('#Fintech');

      setParsedJob({
        company,
        title,
        platform,
        location,
        type,
        salary,
        jobUrl: url || 'https://careers.' + company.toLowerCase() + '.com',
        description: text.slice(0, 300) + '...',
        status: 'Wishlist',
        tags,
        priority: 'High',
        appliedDate: new Date().toISOString().slice(0, 10),
      });
      setIsParsing(false);
    }, 600);
  };

  const handleManualParse = (e) => {
    e.preventDefault();
    if (!inputUrl.trim() && !inputText.trim()) {
      alert('Please paste a job link or job description snippet');
      return;
    }
    runParser(inputUrl, inputText);
  };

  const handleConfirmSave = (targetStatus) => {
    if (!parsedJob) return;
    onSaveJob({
      ...parsedJob,
      status: targetStatus,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-2xl w-full overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-indigo-900 via-indigo-800 to-purple-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-500/30 text-amber-300">
              <Zap className="w-5 h-5 fill-amber-300 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-base sm:text-lg text-white">
                  Simplify Copilot – 1-Click Job Clipper
                </h3>
                <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-indigo-400/30 text-indigo-200 border border-indigo-300/30">
                  Autofill Active
                </span>
              </div>
              <p className="text-xs text-indigo-200">
                Instantly capture and log job postings from LinkedIn, Indeed, Naukri, or career portals
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-5 text-xs sm:text-sm">
          {/* Quick Presets for 1-Click Testing */}
          <div>
            <span className="font-bold text-slate-700 text-xs uppercase tracking-wider block mb-2 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              Try One-Click Sample Job Captures:
            </span>
            <div className="flex flex-wrap gap-2">
              {samplePresets.map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleLoadPreset(preset)}
                  className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-indigo-50 hover:border-indigo-300 text-slate-700 hover:text-indigo-700 text-xs font-medium transition"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Input Form */}
          <form onSubmit={handleManualParse} className="space-y-3 pt-2 border-t border-slate-100">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Paste Job Posting URL:
              </label>
              <div className="relative">
                <LinkIcon className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="url"
                  value={inputUrl}
                  onChange={(e) => setInputUrl(e.target.value)}
                  placeholder="https://www.linkedin.com/jobs/view/... or greenhouse.io link"
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs focus:outline-none focus:border-indigo-500 font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Or Paste Job Description Snippet:
              </label>
              <textarea
                rows={3}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Paste role title, company, requirements, or salary from the job posting..."
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs focus:outline-none focus:border-indigo-500 leading-relaxed"
              />
            </div>

            <button
              type="submit"
              disabled={isParsing}
              className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-xs transition active:scale-98 disabled:opacity-50"
            >
              <Zap className="w-4 h-4 text-amber-300 fill-amber-300" />
              <span>{isParsing ? 'Autofilling Fields...' : 'Extract & Autofill Job Details'}</span>
            </button>
          </form>

          {/* Parsed Output Card */}
          {parsedJob && (
            <div className="p-4 rounded-xl border border-indigo-200 bg-indigo-50/50 space-y-3 animate-fadeIn">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white font-bold flex items-center justify-center text-sm shadow-2xs">
                    {parsedJob.company.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-sm">{parsedJob.company}</h4>
                    <p className="text-xs text-indigo-700 font-medium">{parsedJob.title}</p>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-white text-indigo-700 border border-indigo-200">
                  {parsedJob.platform}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                <div className="p-2 bg-white rounded-lg border border-indigo-100">
                  <span className="text-[10px] text-slate-400 uppercase font-semibold block">Location</span>
                  <span className="font-bold text-slate-800 truncate block">{parsedJob.location}</span>
                </div>
                <div className="p-2 bg-white rounded-lg border border-indigo-100">
                  <span className="text-[10px] text-slate-400 uppercase font-semibold block">Job Type</span>
                  <span className="font-bold text-slate-800 truncate block">{parsedJob.type}</span>
                </div>
                <div className="p-2 bg-white rounded-lg border border-indigo-100 col-span-2 sm:col-span-1">
                  <span className="text-[10px] text-slate-400 uppercase font-semibold block">Salary / Stipend</span>
                  <span className="font-bold text-emerald-700 truncate block">
                    {parsedJob.salary || 'Competitive'}
                  </span>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                {parsedJob.tags?.map((t, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 rounded text-[10px] font-semibold bg-white text-indigo-700 border border-indigo-200"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Action Buttons: Save to Wishlist or Move to Applied */}
              <div className="pt-2 border-t border-indigo-200/80 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => handleConfirmSave('Wishlist')}
                  className="px-3.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs transition"
                >
                  Save to Wishlist
                </button>
                <button
                  type="button"
                  onClick={() => handleConfirmSave('Applied')}
                  className="px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs flex items-center gap-1.5 shadow-xs transition"
                >
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-300" />
                  <span>Save as Applied</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <span>Replaces manual data entry with automatic smart parsing</span>
          <button
            onClick={onClose}
            className="px-3 py-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 font-medium transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
