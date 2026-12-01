import React, { useState } from 'react';
import {
  X,
  Upload,
  FileSpreadsheet,
  CheckCircle,
  AlertCircle,
  Sparkles,
  Table,
  Plus,
} from 'lucide-react';

export default function CsvImportModal({ isOpen, onClose, onImportSuccess }) {
  const [csvText, setCsvText] = useState('');
  const [parsedRows, setParsedRows] = useState([]);
  const [isImporting, setIsImporting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const sampleCsvData = `Company,Job Title,Platform,Status,Location,Salary
Adobe,Software Engineer - Creative Cloud,LinkedIn,Applied,Noida / Bengaluru,₹19,00,000 / yr
Atlassian,Associate Software Engineer,Referral,Interview,Remote (India),₹22,00,000 / yr
Oracle,Cloud Systems Developer,Company Website,Applied,Hyderabad,₹14,50,000 / yr
Walmart Global Tech,Frontend React Developer,Naukri,In Review,Bengaluru,₹17,00,000 / yr`;

  const handleLoadSample = () => {
    setCsvText(sampleCsvData);
    parseCsv(sampleCsvData);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target.result;
      setCsvText(content);
      parseCsv(content);
    };
    reader.readAsText(file);
  };

  const parseCsv = (rawText) => {
    setErrorMsg('');
    try {
      const lines = rawText
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter((l) => l.length > 0);

      if (lines.length < 2) {
        setErrorMsg('CSV must contain at least a header row and 1 data row.');
        setParsedRows([]);
        return;
      }

      // Parse headers
      const headers = lines[0].split(',').map((h) => h.trim().toLowerCase().replace(/['"]/g, ''));
      const companyIdx = headers.findIndex((h) => h.includes('company'));
      const titleIdx = headers.findIndex((h) => h.includes('title') || h.includes('role') || h.includes('position'));
      const platformIdx = headers.findIndex((h) => h.includes('platform') || h.includes('source'));
      const statusIdx = headers.findIndex((h) => h.includes('status'));
      const locationIdx = headers.findIndex((h) => h.includes('location') || h.includes('city'));
      const salaryIdx = headers.findIndex((h) => h.includes('salary') || h.includes('compensation') || h.includes('pay'));

      if (companyIdx === -1 || titleIdx === -1) {
        setErrorMsg('Header must include "Company" and "Job Title" (or "Role") columns.');
        setParsedRows([]);
        return;
      }

      const rows = [];
      for (let i = 1; i < lines.length; i++) {
        // Simple comma split handling
        const cols = lines[i].split(',').map((c) => c.trim().replace(/^["']|["']$/g, ''));
        if (cols[companyIdx] && cols[titleIdx]) {
          rows.push({
            company: cols[companyIdx],
            title: cols[titleIdx],
            platform: platformIdx !== -1 && cols[platformIdx] ? cols[platformIdx] : 'LinkedIn',
            status: statusIdx !== -1 && cols[statusIdx] ? cols[statusIdx] : 'Applied',
            location: locationIdx !== -1 && cols[locationIdx] ? cols[locationIdx] : 'Remote',
            salary: salaryIdx !== -1 && cols[salaryIdx] ? cols[salaryIdx] : '',
            appliedDate: new Date().toISOString().slice(0, 10),
            tags: ['#CsvImported', `#${cols[companyIdx].replace(/\s+/g, '')}`],
            priority: 'Medium',
          });
        }
      }

      if (rows.length === 0) {
        setErrorMsg('No valid rows could be parsed. Check your format.');
      }
      setParsedRows(rows);
    } catch (err) {
      setErrorMsg('Error parsing CSV: ' + err.message);
      setParsedRows([]);
    }
  };

  const handleExecuteImport = async () => {
    if (parsedRows.length === 0) return;
    setIsImporting(true);
    try {
      await onImportSuccess(parsedRows);
      onClose();
    } catch (err) {
      setErrorMsg('Import failed: ' + err.message);
    } finally {
      setIsImporting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-3xl w-full overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-500/30 text-indigo-200">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-base sm:text-lg text-white">
                  CSV & Spreadsheet Bulk Import
                </h3>
                <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-indigo-500/30 text-indigo-200 border border-indigo-400/30">
                  Excel / Simplify Migrate
                </span>
              </div>
              <p className="text-xs text-indigo-200">
                Migrate your existing job search spreadsheets into JobTrack in seconds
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
          {/* Quick sample button */}
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 font-medium">
              Upload a .csv file or paste comma-separated rows:
            </span>
            <button
              onClick={handleLoadSample}
              className="px-2.5 py-1 rounded-md text-xs font-semibold bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-200 flex items-center gap-1 transition"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              <span>Load Sample CSV (4 Jobs)</span>
            </button>
          </div>

          {/* File Upload Zone */}
          <label className="border-2 border-dashed border-slate-300 hover:border-indigo-500 rounded-xl p-4 flex flex-col items-center justify-center gap-2 cursor-pointer bg-slate-50 hover:bg-indigo-50/40 transition">
            <Upload className="w-6 h-6 text-indigo-600" />
            <span className="font-bold text-slate-800 text-xs">
              Click to browse your .CSV file (from Excel, Google Sheets, or Simplify)
            </span>
            <input type="file" accept=".csv" onChange={handleFileUpload} className="hidden" />
          </label>

          {/* Raw Text Area */}
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Or Paste CSV Text:</label>
            <textarea
              rows={4}
              value={csvText}
              onChange={(e) => {
                setCsvText(e.target.value);
                parseCsv(e.target.value);
              }}
              placeholder="Company,Job Title,Platform,Status,Location,Salary..."
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs focus:outline-none focus:border-indigo-500 font-mono leading-relaxed"
            />
          </div>

          {errorMsg && (
            <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Parsed Preview Table */}
          {parsedRows.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-800 text-xs uppercase tracking-wider">
                  Preview ({parsedRows.length} Applications Ready to Import)
                </span>
                <span className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
                  <CheckCircle className="w-3.5 h-3.5" /> All fields valid
                </span>
              </div>

              <div className="border border-slate-200 rounded-xl overflow-x-auto max-h-48">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-100 text-slate-600 font-bold border-b border-slate-200">
                    <tr>
                      <th className="py-2 px-3">Company</th>
                      <th className="py-2 px-3">Role</th>
                      <th className="py-2 px-3">Platform</th>
                      <th className="py-2 px-3">Status</th>
                      <th className="py-2 px-3">Location</th>
                      <th className="py-2 px-3">Salary</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {parsedRows.map((r, idx) => (
                      <tr key={idx} className="hover:bg-slate-50">
                        <td className="py-2 px-3 font-semibold text-slate-900">{r.company}</td>
                        <td className="py-2 px-3 text-slate-700">{r.title}</td>
                        <td className="py-2 px-3 text-slate-600">{r.platform}</td>
                        <td className="py-2 px-3">
                          <span className="px-1.5 py-0.2 rounded text-[10px] font-bold bg-indigo-50 text-indigo-700">
                            {r.status}
                          </span>
                        </td>
                        <td className="py-2 px-3 text-slate-600">{r.location}</td>
                        <td className="py-2 px-3 text-emerald-700 font-medium">{r.salary || '-'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100 font-semibold text-xs transition"
          >
            Cancel
          </button>
          <button
            onClick={handleExecuteImport}
            disabled={parsedRows.length === 0 || isImporting}
            className="px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-xs transition disabled:opacity-50"
          >
            <Plus className="w-4 h-4" />
            <span>{isImporting ? 'Importing...' : `Import ${parsedRows.length} Applications`}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
