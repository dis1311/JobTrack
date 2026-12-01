import React, { useState } from 'react';
import {
  X,
  Sparkles,
  FileSearch,
  MessageSquare,
  CheckCircle,
  AlertCircle,
  ArrowRight,
  Send,
  Zap,
} from 'lucide-react';

export default function AIAssistantModal({ isOpen, onClose, resumes }) {
  const [activeTab, setActiveTab] = useState('resume-matcher'); // 'resume-matcher' | 'interview-prep'
  const [selectedResumeId, setSelectedResumeId] = useState(resumes?.[0]?._id || '');
  const [jobDescription, setJobDescription] = useState(
    'We are seeking a Frontend React Engineer with strong knowledge of React hooks, TypeScript, Redux Toolkit, REST APIs, Tailwind CSS, and unit testing with Jest. Experience in performance optimization and responsive web design is required.'
  );
  const [analysisResult, setAnalysisResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Interview prep role selector
  const [selectedRole, setSelectedRole] = useState('Frontend Engineer (React)');

  if (!isOpen) return null;

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      const selectedResume = resumes?.find((r) => r._id === selectedResumeId) || resumes?.[0];
      const resumeSkills = selectedResume?.skills || ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'];

      const jdLower = jobDescription.toLowerCase();
      const matched = resumeSkills.filter((s) => jdLower.includes(s.toLowerCase().replace('.js', '')));

      // Missing keywords
      const commonTechKeywords = ['TypeScript', 'Redux Toolkit', 'Jest', 'Unit Testing', 'Docker', 'GraphQL', 'Next.js', 'CI/CD'];
      const missing = commonTechKeywords.filter((k) => jdLower.includes(k.toLowerCase()) && !resumeSkills.some((s) => s.toLowerCase().includes(k.toLowerCase())));

      const score = Math.min(95, Math.max(65, Math.round((matched.length / (matched.length + missing.length || 1)) * 100)));

      setAnalysisResult({
        score,
        matched,
        missing: missing.length > 0 ? missing : ['TypeScript', 'Unit Testing'],
        feedback:
          score > 80
            ? 'Strong match! Your resume covers the primary technical requirements. Add 1-2 bullet points showcasing performance optimization to maximize interview call rates.'
            : 'Good foundational match. Consider highlighting TypeScript and state management in your project descriptions to boost ATS screening scores.',
      });
      setIsAnalyzing(false);
    }, 700);
  };

  const sampleQuestions = {
    'Frontend Engineer (React)': [
      {
        q: 'How does React Virtual DOM and the Fiber reconciler optimize UI updates?',
        tip: 'Mention diffing algorithm, key prop significance, batching updates, and avoiding unnecessary re-renders with useMemo/useCallback.',
      },
      {
        q: 'Explain the difference between Client-Side Rendering (CSR) and Server-Side Rendering (SSR).',
        tip: 'Contrast initial load time, SEO indexing, server computation vs client CPU, and hydration.',
      },
      {
        q: 'Describe a situation where a web application suffered from performance lag and how you resolved it.',
        tip: 'Use STAR method: explain the bottleneck (bundle size, heavy re-renders, layout thrashing) and resolution (code splitting, lazy loading, debouncing).',
      },
    ],
    'Full Stack Engineer (MERN)': [
      {
        q: 'How do you design RESTful endpoints and secure JWT authentication between React and Express?',
        tip: 'Discuss HTTP-only cookies vs localStorage, token expiry, refresh token rotation, and bcrypt password hashing.',
      },
      {
        q: 'When would you choose MongoDB vs a relational database like PostgreSQL?',
        tip: 'Contrast flexible schema, rapid prototyping, horizontal sharding with strict ACID transactions and relational constraints.',
      },
      {
        q: 'How do you handle error boundaries in React and global error middleware in Express?',
        tip: 'Explain component lifecycle error boundaries in client and centralized try-catch / next(err) middleware in Node.',
      },
    ],
    'Campus Placement / Fresher': [
      {
        q: 'Tell me about yourself and walk me through your favorite academic or side project.',
        tip: 'Keep it to 90 seconds: background, passion for coding, problem solved in your project, technologies used, and key learning.',
      },
      {
        q: 'What is the difference between Array and LinkedList? When would you use which?',
        tip: 'Discuss contiguous memory, O(1) random access vs O(N), insertion/deletion complexity, and cache locality.',
      },
      {
        q: 'What are the 4 fundamental pillars of Object-Oriented Programming (OOP)?',
        tip: 'Encapsulation, Abstraction, Inheritance, and Polymorphism with real-world examples (e.g. Vehicle class, Bank Account).',
      },
    ],
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 max-w-3xl w-full overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-indigo-900 to-indigo-950 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-indigo-500/30 text-amber-300">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-base sm:text-lg text-white">AI Career Assistant (Future Scope)</h3>
                <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-indigo-500/30 text-indigo-200 border border-indigo-400/30">
                  Interactive Preview
                </span>
              </div>
              <p className="text-xs text-indigo-200">ATS resume keyword matcher and curated interview preparation</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Toggle */}
        <div className="flex items-center gap-2 px-6 pt-4 border-b border-slate-200 bg-slate-50/50">
          <button
            onClick={() => setActiveTab('resume-matcher')}
            className={`flex items-center gap-1.5 px-4 py-2 text-xs font-semibold border-b-2 transition ${
              activeTab === 'resume-matcher'
                ? 'border-indigo-600 text-indigo-700 bg-white rounded-t-lg'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <FileSearch className="w-4 h-4" />
            <span>AI Resume & Job Matcher</span>
          </button>
          <button
            onClick={() => setActiveTab('interview-prep')}
            className={`flex items-center gap-1.5 px-4 py-2 text-xs font-semibold border-b-2 transition ${
              activeTab === 'interview-prep'
                ? 'border-indigo-600 text-indigo-700 bg-white rounded-t-lg'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>AI Interview Prep Questions</span>
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 overflow-y-auto space-y-5 text-xs sm:text-sm">
          {activeTab === 'resume-matcher' ? (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Select Your Resume Version to Compare:
                  </label>
                  <select
                    value={selectedResumeId}
                    onChange={(e) => setSelectedResumeId(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 text-xs focus:outline-none focus:border-indigo-500"
                  >
                    {resumes?.map((r) => (
                      <option key={r._id} value={r._id}>
                        {r.title} ({r.version})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Paste Target Job Description (From LinkedIn, Naukri, or Indeed):
                </label>
                <textarea
                  rows={4}
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 text-xs focus:outline-none focus:border-indigo-500 font-mono leading-relaxed"
                />
              </div>

              <button
                onClick={handleAnalyze}
                disabled={isAnalyzing}
                className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-sm transition active:scale-98 disabled:opacity-50"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>{isAnalyzing ? 'Analyzing ATS Keywords...' : 'Run AI Match & ATS Compatibility Check'}</span>
              </button>

              {/* Analysis Result Display */}
              {analysisResult && (
                <div className="p-4 rounded-xl border border-indigo-200 bg-indigo-50/50 space-y-3 animate-fadeIn">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-slate-500 uppercase">ATS Compatibility Score</span>
                      <h4 className="text-2xl font-extrabold text-indigo-700">{analysisResult.score}% Match</h4>
                    </div>
                    <div className="w-12 h-12 rounded-full border-4 border-indigo-600 flex items-center justify-center font-bold text-indigo-800 bg-white">
                      {analysisResult.score}%
                    </div>
                  </div>

                  <p className="text-xs text-slate-700 leading-relaxed bg-white p-3 rounded-lg border border-indigo-100">
                    {analysisResult.feedback}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div className="p-2.5 bg-emerald-50 rounded-lg border border-emerald-200">
                      <span className="font-bold text-emerald-900 block mb-1 flex items-center gap-1 text-xs">
                        <CheckCircle className="w-3.5 h-3.5" /> Matched Skills Found:
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {analysisResult.matched.map((m, idx) => (
                          <span key={idx} className="px-1.5 py-0.5 rounded bg-white text-emerald-800 text-[10px] font-semibold border border-emerald-200">
                            {m}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="p-2.5 bg-amber-50 rounded-lg border border-amber-200">
                      <span className="font-bold text-amber-900 block mb-1 flex items-center gap-1 text-xs">
                        <AlertCircle className="w-3.5 h-3.5" /> Recommended Keywords to Add:
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {analysisResult.missing.map((m, idx) => (
                          <span key={idx} className="px-1.5 py-0.5 rounded bg-white text-amber-800 text-[10px] font-semibold border border-amber-200">
                            + {m}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Select Interview Track / Role:</label>
                <div className="flex flex-wrap gap-2">
                  {Object.keys(sampleQuestions).map((role) => (
                    <button
                      key={role}
                      onClick={() => setSelectedRole(role)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                        selectedRole === role
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {role}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3 pt-2">
                {sampleQuestions[selectedRole]?.map((item, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 space-y-1.5">
                    <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider block">
                      Question #{idx + 1}
                    </span>
                    <h5 className="font-bold text-slate-900 text-xs sm:text-sm">{item.q}</h5>
                    <div className="p-2.5 bg-white rounded-lg border border-slate-200 text-xs text-slate-600">
                      <strong className="text-slate-800">STAR Tip & Key Discussion Points:</strong> {item.tip}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-semibold transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
