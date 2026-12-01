import React, { useState } from 'react';
import {
  X,
  Mail,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Calendar,
  Building,
  ArrowRight,
  RefreshCw,
  Award,
  XCircle,
  Clock,
} from 'lucide-react';

export default function EmailSyncModal({ isOpen, onClose, jobs, onSyncStatus }) {
  const [selectedSample, setSelectedSample] = useState('interview');
  const [emailText, setEmailText] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState(null);

  if (!isOpen) return null;

  const sampleEmails = [
    {
      id: 'interview',
      label: 'Razorpay: Technical Round 2 Invitation',
      company: 'Razorpay',
      subject: 'Interview Invitation: Round 2 Frontend Architecture at Razorpay',
      body: `Hi Candidate,

Thank you for completing the initial coding round for the Frontend Engineer position at Razorpay! 

We are pleased to invite you to Round 2: Technical & System Design. Your session is scheduled for Thursday, November 28th at 3:30 PM IST via Google Meet: https://meet.google.com/abc-defg-hij.

Please confirm your availability by replying to this email.

Best regards,
Aditi Sharma | Talent Acquisition, Razorpay`,
    },
    {
      id: 'assessment',
      label: 'Amazon: Online Coding Assessment (OA)',
      company: 'Amazon',
      subject: 'Action Required: Amazon Software Development Engineer Online Assessment',
      body: `Hello,

Thank you for your interest in the SDE-1 position at Amazon. 

You have been invited to complete the Amazon Online Assessment on HackerRank. Please complete the 90-minute coding assessment within 5 days of receiving this email. 

Click here to start: https://amazon.jobs/assessment/12345.

Amazon University Recruitment Team`,
    },
    {
      id: 'offer',
      label: 'CRED: Official Employment Offer Letter',
      company: 'CRED',
      subject: 'Congratulations! Offer of Employment from CRED',
      body: `Dear Candidate,

On behalf of CRED, we are ecstatic to extend an offer for the Graduate Software Engineer role! 

We were thoroughly impressed by your performance across all interview rounds. Attached is your formal offer letter detailing compensation (₹16.5 LPA + ESOPs) and benefits.

Please review and sign before the acceptance deadline next Friday. Welcome to CRED!

Warm regards,
Karan Mehra & People Ops Team`,
    },
    {
      id: 'rejection',
      label: 'Zomato: Application Status Update',
      company: 'Zomato',
      subject: 'Update regarding your application for React Developer at Zomato',
      body: `Hi,

Thank you for taking the time to apply for the React.js Developer role at Zomato. 

After careful consideration, our engineering team has decided to move forward with candidates whose experience more closely matches our immediate requirements. We will keep your resume on file for future openings.

We wish you the very best in your job search!

Sincerely,
Zomato Recruiting`,
    },
  ];

  const handleSelectSample = (sampleId) => {
    const s = sampleEmails.find((item) => item.id === sampleId);
    if (s) {
      setSelectedSample(sampleId);
      setEmailText(`Subject: ${s.subject}\n\n${s.body}`);
      runEmailScan(`Subject: ${s.subject}\n\n${s.body}`, s.company);
    }
  };

  const runEmailScan = (textToScan, forcedCompany = null) => {
    setIsScanning(true);
    setTimeout(() => {
      const lower = textToScan.toLowerCase();

      // Detect Company
      let detectedCompany = forcedCompany;
      if (!detectedCompany) {
        if (lower.includes('razorpay')) detectedCompany = 'Razorpay';
        else if (lower.includes('amazon')) detectedCompany = 'Amazon';
        else if (lower.includes('cred')) detectedCompany = 'CRED';
        else if (lower.includes('zomato')) detectedCompany = 'Zomato';
        else if (lower.includes('infosys')) detectedCompany = 'Infosys';
        else if (lower.includes('microsoft')) detectedCompany = 'Microsoft';
        else if (lower.includes('swiggy')) detectedCompany = 'Swiggy';
        else detectedCompany = 'Company';
      }

      // Match job in database
      const matchedJob = jobs?.find(
        (j) => j.company.toLowerCase() === detectedCompany.toLowerCase()
      );

      // Detect Intent / Status
      let detectedStatus = 'Applied';
      let confidence = 95;
      let actionTitle = 'Status detected';

      if (lower.includes('offer of employment') || lower.includes('ecstatic to extend an offer') || lower.includes('formal offer letter')) {
        detectedStatus = 'Offer';
        confidence = 99;
        actionTitle = '🎉 Job Offer Letter Extended!';
      } else if (lower.includes('interview invitation') || lower.includes('google meet') || lower.includes('teams.microsoft') || lower.includes('technical & system design')) {
        detectedStatus = 'Interview';
        confidence = 97;
        actionTitle = '📅 Interview Round Scheduled';
      } else if (lower.includes('online assessment') || lower.includes('coding assessment') || lower.includes('hackerrank') || lower.includes('test')) {
        detectedStatus = 'In Review';
        confidence = 94;
        actionTitle = '📝 Online Assessment / Screening Test';
      } else if (lower.includes('move forward with candidates') || lower.includes('decided not to move') || lower.includes('wish you the very best')) {
        detectedStatus = 'Rejected';
        confidence = 96;
        actionTitle = '❌ Application Closed / Rejection';
      } else if (lower.includes('thank you for applying') || lower.includes('application received')) {
        detectedStatus = 'Applied';
        confidence = 92;
        actionTitle = '✅ Application Received & Logged';
      }

      setScanResult({
        detectedCompany,
        detectedStatus,
        confidence,
        actionTitle,
        matchedJob,
        summary: `Email from ${detectedCompany} indicates a stage transition to "${detectedStatus}".`,
      });
      setIsScanning(false);
    }, 600);
  };

  const handleApplySync = () => {
    if (!scanResult) return;
    if (scanResult.matchedJob) {
      onSyncStatus(scanResult.matchedJob._id, scanResult.detectedStatus, `Updated via Gmail/Inbox Sync: ${scanResult.actionTitle}`);
    } else {
      alert(`No active application found for ${scanResult.detectedCompany}. Please add the application first or check company name.`);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-2xl w-full overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-red-500/20 text-red-400 border border-red-400/30">
              <Mail className="w-5 h-5 text-red-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-base sm:text-lg text-white">
                  Gmail & Recruiter Inbox Status Sync
                </h3>
                <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                  Simplify Inbox AI
                </span>
              </div>
              <p className="text-xs text-indigo-200">
                Auto-detect interview invitations, assessment links, and offer letters from recruiter emails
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
        <div className="p-6 overflow-y-auto space-y-4 text-xs sm:text-sm">
          {/* Sample recruiter emails buttons */}
          <div>
            <span className="font-bold text-slate-700 text-xs uppercase tracking-wider block mb-2 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              Try Real Recruiter Email Samples:
            </span>
            <div className="flex flex-wrap gap-2">
              {sampleEmails.map((sample) => (
                <button
                  key={sample.id}
                  onClick={() => handleSelectSample(sample.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                    selectedSample === sample.id
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-2xs'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-indigo-50'
                  }`}
                >
                  {sample.label}
                </button>
              ))}
            </div>
          </div>

          {/* Email Body Text Area */}
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Recruiter Email Content (Or Paste from your Gmail):
            </label>
            <textarea
              rows={5}
              value={emailText}
              onChange={(e) => {
                setEmailText(e.target.value);
                setSelectedSample('');
              }}
              placeholder="Paste email text from recruiter (e.g. 'We would like to invite you for an interview...')"
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs focus:outline-none focus:border-indigo-500 font-mono leading-relaxed"
            />
          </div>

          <button
            onClick={() => runEmailScan(emailText)}
            disabled={isScanning || !emailText.trim()}
            className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-xs transition active:scale-98 disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${isScanning ? 'animate-spin' : ''}`} />
            <span>{isScanning ? 'Analyzing Email Intent...' : 'Analyze Recruiter Email'}</span>
          </button>

          {/* Scan Results Card */}
          {scanResult && (
            <div className="p-4 rounded-xl border border-indigo-200 bg-indigo-50/60 space-y-3 animate-fadeIn">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Intent Detection</span>
                  <h4 className="text-sm font-extrabold text-slate-900 flex items-center gap-1.5 mt-0.5">
                    {scanResult.detectedStatus === 'Offer' && <Award className="w-4 h-4 text-emerald-600" />}
                    {scanResult.detectedStatus === 'Interview' && <Calendar className="w-4 h-4 text-amber-600" />}
                    {scanResult.detectedStatus === 'In Review' && <Clock className="w-4 h-4 text-purple-600" />}
                    {scanResult.detectedStatus === 'Rejected' && <XCircle className="w-4 h-4 text-rose-600" />}
                    <span>{scanResult.actionTitle}</span>
                  </h4>
                </div>
                <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-white text-indigo-700 border border-indigo-200">
                  {scanResult.confidence}% Confidence
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 bg-white rounded-lg border border-indigo-100">
                  <span className="text-[10px] text-slate-400 uppercase font-semibold block">Company Detected</span>
                  <span className="font-bold text-slate-800 text-xs">{scanResult.detectedCompany}</span>
                </div>
                <div className="p-2.5 bg-white rounded-lg border border-indigo-100">
                  <span className="text-[10px] text-slate-400 uppercase font-semibold block">Suggested Status</span>
                  <span className="font-bold text-indigo-700 text-xs">{scanResult.detectedStatus}</span>
                </div>
              </div>

              {/* Matched Job in Pipeline */}
              <div className="p-2.5 bg-white rounded-lg border border-indigo-100 flex items-center justify-between text-xs">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-semibold block">Matched Application</span>
                  {scanResult.matchedJob ? (
                    <span className="font-semibold text-slate-900">
                      {scanResult.matchedJob.company} - {scanResult.matchedJob.title} (Currently: {scanResult.matchedJob.status})
                    </span>
                  ) : (
                    <span className="text-rose-600 font-medium">No active application matched for {scanResult.detectedCompany}</span>
                  )}
                </div>

                {scanResult.matchedJob && (
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0">
                    Linked
                  </span>
                )}
              </div>

              {/* 1-Click Sync Button */}
              {scanResult.matchedJob && (
                <button
                  type="button"
                  onClick={handleApplySync}
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-xs transition active:scale-98"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-200" />
                  <span>
                    Sync Status & Move {scanResult.matchedJob.company} to "{scanResult.detectedStatus}"
                  </span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <span>Automatically updates application progress from recruiter communications</span>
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
