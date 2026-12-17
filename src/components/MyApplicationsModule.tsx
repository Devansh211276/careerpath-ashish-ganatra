import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BarChart3,
  Bell,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  ExternalLink,
  FileSpreadsheet,
  FileText,
  History,
  Lock,
  MessageSquarePlus,
  PlusCircle,
  Printer,
  Search,
  Share2,
  ShieldAlert,
  ShieldCheck,
  X,
} from 'lucide-react';
import { EXCHANGE_RATES_DEC_2026 } from '../data/careerData';
import {
  APPLICATION_STATUSES,
  type ApplicationRecord,
  type DetailedApplicationStatus,
} from '../types/applications';
import {
  computeDashboardStats,
  createCustomApplicationRecord,
  isSubmittedOrBeyond,
} from '../utils/applicationStore';
import {
  exportApplicationsCSV,
  exportApplicationsExcel,
  exportApplicationsPDF,
} from '../utils/exportUtils';

interface MyApplicationsModuleProps {
  records: ApplicationRecord[];
  displayCurrency: 'USD' | 'INR';
  onTransitionStatus: (
    appId: string,
    newStatus: DetailedApplicationStatus,
    options: {
      note?: string;
      referenceNumber?: string;
      confirmationEvidence?: string;
      submissionDate?: string;
      verified?: boolean;
    }
  ) => void;
  onUpdateFields: (appId: string, patch: Partial<ApplicationRecord>, timelineLog?: string) => void;
  onAddCustomRecord: (rec: ApplicationRecord) => void;
  onCopySyncLink: () => void;
  syncCopied: boolean;
}

type SortKey = 'latest' | 'oldest' | 'salary-desc' | 'salary-asc' | 'status';

export function MyApplicationsModule({
  records,
  displayCurrency,
  onTransitionStatus,
  onUpdateFields,
  onAddCustomRecord,
  onCopySyncLink,
  syncCopied,
}: MyApplicationsModuleProps) {
  const [subView, setSubView] = useState<'history' | 'analytics'>('history');
  const [selectedAppId, setSelectedAppId] = useState<string | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [customError, setCustomError] = useState<string | null>(null);
  const [customForm, setCustomForm] = useState({
    company: '',
    designation: '',
    country: 'DRC',
    market: 'Africa' as 'India' | 'Africa',
    location: '',
    industry: 'Mining & Metals',
    advertisedSalaryOriginal: '',
    totalMonthlyUSD: 3200,
    salaryDisclosed: false,
    officialApplicationUrl: '',
    applicationDeadline: '',
    status: 'Awaiting Approval' as DetailedApplicationStatus,
    referenceNumber: '',
    notesAndRemarks: '',
  });

  // Filters
  const [searchText, setSearchText] = useState('');
  const [companyFilter, setCompanyFilter] = useState('ALL');
  const [countryFilter, setCountryFilter] = useState('ALL');
  const [designationFilter, setDesignationFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | DetailedApplicationStatus>('ALL');
  const [marketFilter, setMarketFilter] = useState<'ALL' | 'India' | 'Africa'>('ALL');
  const [industryFilter, setIndustryFilter] = useState('ALL');
  const [dateFilter, setDateFilter] = useState<'ALL' | 'SUBMITTED' | 'NOT_SUBMITTED'>('ALL');
  const [salaryRangeFilter, setSalaryRangeFilter] = useState<'ALL' | 'HIGH' | 'MID' | 'LOW'>('ALL');
  const [sortBy, setSortBy] = useState<SortKey>('salary-desc');

  // Detail Form State
  const [pendingStatus, setPendingStatus] = useState<DetailedApplicationStatus>('Awaiting Approval');
  const [statusNote, setStatusNote] = useState('');
  const [refInput, setRefInput] = useState('');
  const [evidenceInput, setEvidenceInput] = useState('');
  const [subDateInput, setSubDateInput] = useState('');
  const [commNoteInput, setCommNoteInput] = useState('');
  const [copiedMsg, setCopiedMsg] = useState<string | null>(null);

  const stats = useMemo(() => computeDashboardStats(records), [records]);

  const uniqueCompanies = useMemo(() => Array.from(new Set(records.map((r) => r.company))).sort(), [records]);
  const uniqueCountries = useMemo(() => Array.from(new Set(records.map((r) => r.country))).sort(), [records]);
  const uniqueDesignations = useMemo(
    () => Array.from(new Set(records.map((r) => r.designation))).sort(),
    [records]
  );
  const uniqueIndustries = useMemo(() => Array.from(new Set(records.map((r) => r.industry))).sort(), [records]);

  const filteredRecords = useMemo(() => {
    const filtered = records.filter((r) => {
      if (companyFilter !== 'ALL' && r.company !== companyFilter) return false;
      if (countryFilter !== 'ALL' && r.country !== countryFilter) return false;
      if (designationFilter !== 'ALL' && r.designation !== designationFilter) return false;
      if (statusFilter !== 'ALL' && r.status !== statusFilter) return false;
      if (marketFilter !== 'ALL' && r.market !== marketFilter) return false;
      if (industryFilter !== 'ALL' && r.industry !== industryFilter) return false;
      if (dateFilter === 'SUBMITTED' && !r.submissionDate) return false;
      if (dateFilter === 'NOT_SUBMITTED' && r.submissionDate) return false;
      if (salaryRangeFilter === 'HIGH' && r.totalMonthlyUSD < 3200) return false;
      if (salaryRangeFilter === 'MID' && (r.totalMonthlyUSD < 1500 || r.totalMonthlyUSD >= 3200)) return false;
      if (salaryRangeFilter === 'LOW' && r.totalMonthlyUSD >= 1500) return false;

      if (searchText.trim()) {
        const q = searchText.toLowerCase();
        const hay = `${r.appId} ${r.company} ${r.designation} ${r.country} ${r.location} ${r.industry} ${r.referenceNumber}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return filtered.slice().sort((a, b) => {
      if (sortBy === 'latest') {
        const da = a.submissionDate || a.lastUpdatedAt;
        const db = b.submissionDate || b.lastUpdatedAt;
        return db.localeCompare(da);
      }
      if (sortBy === 'oldest') {
        const da = a.submissionDate || a.discoveredAt;
        const db = b.submissionDate || b.discoveredAt;
        return da.localeCompare(db);
      }
      if (sortBy === 'salary-desc') return b.totalMonthlyUSD - a.totalMonthlyUSD;
      if (sortBy === 'salary-asc') return a.totalMonthlyUSD - b.totalMonthlyUSD;
      return a.status.localeCompare(b.status);
    });
  }, [
    records,
    companyFilter,
    countryFilter,
    designationFilter,
    statusFilter,
    marketFilter,
    industryFilter,
    dateFilter,
    salaryRangeFilter,
    searchText,
    sortBy,
  ]);

  const upcomingFollowUps = useMemo(() => {
    return records
      .filter((r) => Boolean(r.nextFollowUpDate) || Boolean(r.interviewDate))
      .slice()
      .sort((a, b) => (a.nextFollowUpDate || a.interviewDate).localeCompare(b.nextFollowUpDate || b.interviewDate));
  }, [records]);

  const urgentDeadlines = useMemo(() => {
    return records
      .filter((r) => /Dec\s+2026/i.test(r.applicationDeadline) && !isSubmittedOrBeyond(r.status))
      .map((r) => {
        const parsed = new Date(r.applicationDeadline);
        const now = new Date('2026-12-17T00:00:00');
        const daysLeft = Number.isNaN(parsed.getTime())
          ? 14
          : Math.max(0, Math.ceil((parsed.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)));
        return { record: r, daysLeft };
      })
      .sort((a, b) => a.daysLeft - b.daysLeft);
  }, [records]);

  const formatNormalizedPay = (usdMonthly: number) => {
    if (displayCurrency === 'INR') {
      const inrMo = Math.round(usdMonthly * EXCHANGE_RATES_DEC_2026.ratesPerUSD.INR);
      const lpa = ((inrMo * 12) / 100000).toFixed(2);
      return `₹${inrMo.toLocaleString()}/mo (₹${lpa} LPA)`;
    }
    return `$${usdMonthly.toLocaleString()}/mo`;
  };

  const analytics = useMemo(() => {
    const submitted = records.filter((r) => isSubmittedOrBeyond(r.status));
    const indiaSubmitted = submitted.filter((r) => r.market === 'India').length;
    const africaSubmitted = submitted.filter((r) => r.market === 'Africa').length;
    const indiaTotal = records.filter((r) => r.market === 'India').length;
    const africaTotal = records.filter((r) => r.market === 'Africa').length;

    const byCountry = new Map<string, { total: number; submitted: number; avgUSD: number }>();
    for (const r of records) {
      const prev = byCountry.get(r.country) || { total: 0, submitted: 0, avgUSD: 0 };
      const nextTotal = prev.total + 1;
      byCountry.set(r.country, {
        total: nextTotal,
        submitted: prev.submitted + (isSubmittedOrBeyond(r.status) ? 1 : 0),
        avgUSD: (prev.avgUSD * prev.total + r.totalMonthlyUSD) / nextTotal,
      });
    }

    const byIndustry = new Map<string, { total: number; submitted: number }>();
    for (const r of records) {
      const prev = byIndustry.get(r.industry) || { total: 0, submitted: 0 };
      byIndustry.set(r.industry, {
        total: prev.total + 1,
        submitted: prev.submitted + (isSubmittedOrBeyond(r.status) ? 1 : 0),
      });
    }

    const byDesignation = new Map<string, { total: number; submitted: number }>();
    for (const r of records) {
      const prev = byDesignation.get(r.designation) || { total: 0, submitted: 0 };
      byDesignation.set(r.designation, {
        total: prev.total + 1,
        submitted: prev.submitted + (isSubmittedOrBeyond(r.status) ? 1 : 0),
      });
    }

    const disclosedRoles = records.filter((r) => r.salaryDisclosed);
    const estimatedRoles = records.filter((r) => !r.salaryDisclosed);
    const avgDisclosedUSD =
      disclosedRoles.length > 0
        ? Math.round(disclosedRoles.reduce((s, r) => s + r.totalMonthlyUSD, 0) / disclosedRoles.length)
        : 0;
    const avgEstimatedUSD =
      estimatedRoles.length > 0
        ? Math.round(estimatedRoles.reduce((s, r) => s + r.totalMonthlyUSD, 0) / estimatedRoles.length)
        : 0;

    const denom = submitted.length;
    const interviewRate = denom > 0 ? ((stats.interviewsScheduled / denom) * 100).toFixed(1) : '0.0';
    const rejectionRate = denom > 0 ? ((stats.rejected / denom) * 100).toFixed(1) : '0.0';
    const offerRate = denom > 0 ? ((stats.offersReceived / denom) * 100).toFixed(1) : '0.0';

    return {
      submittedCount: denom,
      indiaSubmitted,
      africaSubmitted,
      indiaTotal,
      africaTotal,
      byCountry: Array.from(byCountry.entries()),
      byIndustry: Array.from(byIndustry.entries()),
      byDesignation: Array.from(byDesignation.entries()),
      disclosedCount: disclosedRoles.length,
      estimatedCount: estimatedRoles.length,
      avgDisclosedUSD,
      avgEstimatedUSD,
      interviewRate,
      rejectionRate,
      offerRate,
    };
  }, [records, stats]);

  const selectedRecord = useMemo(
    () => records.find((r) => r.appId === selectedAppId) || null,
    [records, selectedAppId]
  );

  const openDetailRecord = (rec: ApplicationRecord) => {
    setSelectedAppId(rec.appId);
    setPendingStatus(rec.status);
    setRefInput(rec.referenceNumber);
    setEvidenceInput(rec.confirmationEvidence);
    setSubDateInput(rec.submissionDate);
    setStatusNote('');
    setCommNoteInput('');
  };

  const getStatusChipStyle = (status: DetailedApplicationStatus) => {
    if (status === 'Submitted — Verified' || status === 'Offer Received') return 'badge-A';
    if (
      status === 'Submitted — Awaiting Confirmation' ||
      status === 'Application Acknowledged' ||
      status === 'Under Review' ||
      status === 'Interview Scheduled' ||
      status === 'Interview Completed'
    ) {
      return 'badge-B';
    }
    if (status === 'Rejected' || status === 'Expired' || status === 'Submission Failed') return 'badge-D';
    return 'badge-C';
  };

  const copyToClipboard = (txt: string, tag: string) => {
    navigator.clipboard.writeText(txt);
    setCopiedMsg(tag);
    setTimeout(() => setCopiedMsg(null), 2000);
  };

  // =========================================================================
  // INDIVIDUAL APPLICATION RECORD PAGE
  // =========================================================================
  if (selectedRecord) {
    const rec = selectedRecord;
    const inrPerMo = Math.round(rec.totalMonthlyUSD * EXCHANGE_RATES_DEC_2026.ratesPerUSD.INR);

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
              <button className="btn" onClick={() => setSelectedAppId(null)}>
                <ArrowLeft size={15} /> Back to My Applications
              </button>
              <span className="badge badge-status-ready">{rec.appId}</span>
              <span className={`badge ${getStatusChipStyle(rec.status)}`}>{rec.status}</span>
              {rec.submissionVerified ? (
                <span className="badge badge-A">
                  <ShieldCheck size={12} /> Submission Verified
                </span>
              ) : (
                <span className="badge badge-C">
                  <ShieldAlert size={12} /> Pending Verification / Evidence
                </span>
              )}
            </div>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <a
                href={rec.officialApplicationUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-accent"
                style={{ textDecoration: 'none' }}
              >
                Open Official Portal <ExternalLink size={14} />
              </a>
              <button className="btn" onClick={() => exportApplicationsPDF([rec])}>
                <Printer size={14} /> Print Record PDF
              </button>
            </div>
          </div>

          <h2 style={{ fontSize: 22, fontWeight: 800, marginTop: 14 }}>
            {rec.designation} — {rec.company}
          </h2>
          <p style={{ margin: '4px 0 0', fontSize: 13.5, color: '#475569' }}>
            {rec.location}, {rec.country} ({rec.market}) • Industry: {rec.industry} • Last Updated: {rec.lastUpdatedAt}
          </p>
        </div>

        {/* 1. COMPANY & JOB INFORMATION */}
        <div className="grid-2">
          <div className="card">
            <h3 className="section-title">
              <Building2 size={16} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
              Company Information
            </h3>
            <div style={{ fontSize: 13, display: 'grid', gap: 7, marginTop: 10 }}>
              <div><strong>Company Name:</strong> {rec.company}</div>
              <div>
                <strong>Company Website:</strong>{' '}
                <a href={rec.companyWebsite} target="_blank" rel="noreferrer">{rec.companyWebsite}</a>
              </div>
              <div><strong>Country &amp; Market:</strong> {rec.country} ({rec.market})</div>
              <div><strong>Company Industry:</strong> {rec.industry}</div>
              <div><strong>Job Location:</strong> {rec.location}</div>
              <div><strong>Company Overview:</strong> {rec.companyOverview}</div>
            </div>
          </div>

          <div className="card">
            <h3 className="section-title">
              <FileText size={16} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
              Job Information
            </h3>
            <div style={{ fontSize: 13, display: 'grid', gap: 7, marginTop: 10 }}>
              <div><strong>Exact Designation:</strong> {rec.designation}</div>
              <div>
                <strong>Original Job Posting:</strong>{' '}
                <a href={rec.originalJobPostingUrl} target="_blank" rel="noreferrer">View Verified Posting</a>
              </div>
              <div><strong>Employment Type:</strong> {rec.employmentType}</div>
              <div><strong>Application Deadline:</strong> {rec.applicationDeadline}</div>
              <div>
                <strong>Advertised Salary:</strong> {rec.advertisedSalaryOriginal}{' '}
                <span className={`badge ${rec.salaryDisclosed ? 'badge-A' : 'badge-C'}`}>
                  {rec.salaryDisclosed ? 'Disclosed' : 'Estimated Benchmark (Unverified)'}
                </span>
              </div>
              <div>
                <strong>Normalized Compensation:</strong> ${rec.totalMonthlyUSD.toLocaleString()}/mo (≈ ₹
                {inrPerMo.toLocaleString()}/mo @ ₹{EXCHANGE_RATES_DEC_2026.ratesPerUSD.INR}/USD,{' '}
                {EXCHANGE_RATES_DEC_2026.asOfDate})
              </div>
              <div><strong>Allowances:</strong> {rec.allowancesDetail}</div>
              <div><strong>Role Scope:</strong> {rec.jobDescription}</div>
            </div>
          </div>
        </div>

        {/* 2. SUBMISSION & STATUS UPDATE WORKBENCH */}
        <div className="card">
          <h3 className="section-title">Submission Information &amp; Authorized Status Update</h3>
          <p className="section-sub" style={{ marginBottom: 12 }}>
            Submitted records are protected against deletion and preserve full status audit history. Statuses marked
            &quot;Submitted — Verified&quot; require a confirmation reference number, evidence note, or screenshot.
          </p>

          <div className="grid-2">
            <div style={{ fontSize: 13, display: 'grid', gap: 7 }}>
              <div><strong>Unique Application ID:</strong> <code>{rec.appId}</code> (Vacancy Key: <code>{rec.jobId}</code>)</div>
              <div><strong>Submission Date:</strong> {rec.submissionDate || 'Not Yet Submitted'}</div>
              <div><strong>Application Method:</strong> {rec.applicationMethod}</div>
              <div>
                <strong>Official Application URL:</strong>{' '}
                <a href={rec.officialApplicationUrl} target="_blank" rel="noreferrer">{rec.officialApplicationUrl}</a>
              </div>
              <div><strong>Application Reference No.:</strong> {rec.referenceNumber || 'None recorded yet'}</div>
              <div><strong>Confirmation Evidence:</strong> {rec.confirmationEvidence || 'No confirmation email/screenshot uploaded yet'}</div>
              <div>
                <strong>Submission Verification:</strong>{' '}
                {rec.submissionVerified ? 'Verified with Evidence' : 'Unverified / Pending Submission'}
              </div>
              {rec.confirmationScreenshotDataUrl && (
                <div style={{ marginTop: 6 }}>
                  <strong>Attached Screenshot Proof:</strong>
                  <img
                    src={rec.confirmationScreenshotDataUrl}
                    alt="Confirmation Proof"
                    style={{ display: 'block', maxWidth: '100%', maxHeight: 180, marginTop: 6, borderRadius: 8, border: '1px solid #cbd5e1' }}
                  />
                </div>
              )}
            </div>

            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 14, display: 'grid', gap: 10 }}>
              <strong style={{ fontSize: 13.5 }}>Update Application Status (Manual Authorized Control)</strong>
              <select
                className="select-box"
                value={pendingStatus}
                onChange={(e) => setPendingStatus(e.target.value as DetailedApplicationStatus)}
              >
                {APPLICATION_STATUSES.map((st) => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>

              <div className="search-controls">
                <input
                  type="date"
                  className="input-box"
                  style={{ minWidth: 150 }}
                  value={subDateInput}
                  onChange={(e) => setSubDateInput(e.target.value)}
                  title="Submission Date"
                />
                <input
                  className="input-box"
                  style={{ minWidth: 180 }}
                  placeholder="Reference / Confirmation No."
                  value={refInput}
                  onChange={(e) => setRefInput(e.target.value)}
                />
              </div>

              <input
                className="input-box"
                placeholder="Confirmation email summary / portal receipt text..."
                value={evidenceInput}
                onChange={(e) => setEvidenceInput(e.target.value)}
              />

              <input
                className="input-box"
                placeholder="Reason / audit note for this status change..."
                value={statusNote}
                onChange={(e) => setStatusNote(e.target.value)}
              />

              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                <label className="btn" style={{ cursor: 'pointer', fontSize: 12 }}>
                  Attach Confirmation Screenshot
                  <input
                    type="file"
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      const reader = new FileReader();
                      reader.onload = () => {
                        onUpdateFields(
                          rec.appId,
                          { confirmationScreenshotDataUrl: String(reader.result) },
                          `Uploaded confirmation screenshot (${file.name}).`
                        );
                      };
                      reader.readAsDataURL(file);
                    }}
                  />
                </label>

                <button
                  className="btn btn-primary"
                  onClick={() => {
                    onTransitionStatus(rec.appId, pendingStatus, {
                      note: statusNote,
                      referenceNumber: refInput,
                      confirmationEvidence: evidenceInput,
                      submissionDate: subDateInput,
                      verified: Boolean(refInput.trim() || evidenceInput.trim() || rec.confirmationScreenshotDataUrl),
                    });
                    setStatusNote('');
                  }}
                >
                  Save Status Update
                </button>
              </div>
              {isSubmittedOrBeyond(rec.status) && (
                <div style={{ fontSize: 11.5, color: '#047857', display: 'flex', alignItems: 'center', gap: 5 }}>
                  <Lock size={12} /> Protected record: submitted history cannot be erased by ordinary updates.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 3. DOCUMENTS SUBMITTED & FOLLOW-UP */}
        <div className="grid-2">
          <div className="card">
            <h3 className="section-title">Documents Submitted &amp; Version History</h3>
            <div style={{ fontSize: 13, display: 'grid', gap: 8, marginTop: 10 }}>
              <div><strong>Exact Resume Version:</strong> <code>{rec.resumeVersion}</code></div>
              <div><strong>Exact CV Version:</strong> {rec.cvVersion}</div>
              <div>
                <strong>Supporting Documents:</strong>
                <ul style={{ margin: '4px 0', paddingLeft: 18 }}>
                  {rec.supportingDocuments.map((doc) => (
                    <li key={doc}>{doc}</li>
                  ))}
                </ul>
              </div>
              <div>
                <strong>Cover Letter Snapshot:</strong>{' '}
                <button
                  className="btn"
                  style={{ padding: '3px 10px', fontSize: 12, marginLeft: 6 }}
                  onClick={() => copyToClipboard(rec.coverLetterSubmitted, 'cl')}
                >
                  <Copy size={12} /> {copiedMsg === 'cl' ? 'Copied!' : 'Copy Cover Letter'}
                </button>
                <div className="cover-letter-box" style={{ maxHeight: 150, overflowY: 'auto', marginTop: 6, fontSize: 12 }}>
                  {rec.coverLetterSubmitted}
                </div>
              </div>

              <div>
                <strong>Document Version History:</strong>
                <ul style={{ margin: '4px 0', paddingLeft: 18, fontSize: 12.5 }}>
                  {rec.documentVersionHistory.map((v) => (
                    <li key={v.version}>
                      <strong>{v.version}</strong> ({v.updatedAt}): <code>{v.fileName}</code> — {v.notes}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <strong>Application Questionnaire Answers:</strong>
                <div style={{ display: 'grid', gap: 6, marginTop: 6 }}>
                  {rec.questionnaireAnswers.map((qa, i) => (
                    <div key={qa.question} style={{ background: '#f8fafc', padding: 8, borderRadius: 6, border: '1px solid #e2e8f0', fontSize: 12 }}>
                      <div style={{ fontWeight: 700 }}>{qa.question}</div>
                      <input
                        className="input-box"
                        style={{ width: '100%', marginTop: 4, padding: '5px 8px', fontSize: 12 }}
                        value={qa.answer}
                        onChange={(e) => {
                          const next = rec.questionnaireAnswers.slice();
                          next[i] = { ...qa, answer: e.target.value };
                          onUpdateFields(rec.appId, { questionnaireAnswers: next });
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <h3 className="section-title">
              <Bell size={16} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
              Follow-Up, Recruiter Contact &amp; Interview Details
            </h3>
            <p className="section-sub" style={{ marginBottom: 10 }}>
              Manual reminder tracking only — CareerPath never sends follow-up emails without your explicit action.
            </p>
            <div style={{ display: 'grid', gap: 10, fontSize: 13 }}>
              <label>
                <strong>Recruiter Contact (Verified if published)</strong>
                <input
                  className="input-box"
                  style={{ width: '100%', marginTop: 4 }}
                  value={rec.recruiterContact}
                  onChange={(e) => onUpdateFields(rec.appId, { recruiterContact: e.target.value })}
                />
              </label>

              <div className="search-controls">
                <label style={{ flex: 1 }}>
                  <strong>Last Communication Date</strong>
                  <input
                    type="date"
                    className="input-box"
                    style={{ width: '100%', marginTop: 4 }}
                    value={rec.lastCommunicationDate}
                    onChange={(e) => onUpdateFields(rec.appId, { lastCommunicationDate: e.target.value })}
                  />
                </label>
                <label style={{ flex: 1 }}>
                  <strong>Next Follow-Up Reminder Date</strong>
                  <input
                    type="date"
                    className="input-box"
                    style={{ width: '100%', marginTop: 4 }}
                    value={rec.nextFollowUpDate}
                    onChange={(e) => onUpdateFields(rec.appId, { nextFollowUpDate: e.target.value })}
                  />
                </label>
              </div>

              <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <input
                  type="checkbox"
                  checked={rec.responseReceived}
                  onChange={(e) =>
                    onUpdateFields(
                      rec.appId,
                      { responseReceived: e.target.checked },
                      e.target.checked ? 'Marked company response received.' : undefined
                    )
                  }
                />
                <span><strong>Company Response Received</strong></span>
              </label>

              <div className="search-controls">
                <label style={{ flex: 1 }}>
                  <strong>Interview Date &amp; Time</strong>
                  <input
                    type="datetime-local"
                    className="input-box"
                    style={{ width: '100%', marginTop: 4 }}
                    value={rec.interviewDate}
                    onChange={(e) => onUpdateFields(rec.appId, { interviewDate: e.target.value })}
                  />
                </label>
              </div>

              <label>
                <strong>Interview Details (Format, Panel, Link/Venue)</strong>
                <input
                  className="input-box"
                  style={{ width: '100%', marginTop: 4 }}
                  placeholder="e.g., Teams technical interview with Supply Chain VP..."
                  value={rec.interviewDetails}
                  onChange={(e) => onUpdateFields(rec.appId, { interviewDetails: e.target.value })}
                />
              </label>

              <label>
                <strong>Notes &amp; Remarks</strong>
                <textarea
                  className="input-box"
                  rows={3}
                  style={{ width: '100%', marginTop: 4 }}
                  value={rec.notesAndRemarks}
                  onChange={(e) => onUpdateFields(rec.appId, { notesAndRemarks: e.target.value })}
                />
              </label>

              <div style={{ display: 'flex', gap: 8 }}>
                <input
                  className="input-box"
                  placeholder="Log recruiter call/email update to timeline..."
                  value={commNoteInput}
                  onChange={(e) => setCommNoteInput(e.target.value)}
                />
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    if (!commNoteInput.trim()) return;
                    onUpdateFields(
                      rec.appId,
                      { lastCommunicationDate: new Date().toISOString().slice(0, 10) },
                      commNoteInput.trim()
                    );
                    setCommNoteInput('');
                  }}
                >
                  <MessageSquarePlus size={14} /> Log Event
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 3.5 INTERVIEW PREP & NEGOTIATION BRIEF */}
        <div className="card" style={{ background: '#f0f9ff', borderColor: '#bae6fd' }}>
          <h3 className="section-title" style={{ color: '#0c4a6e' }}>
            Interview &amp; Compensation Negotiation Brief ({rec.company})
          </h3>
          <div style={{ fontSize: 13, display: 'grid', gap: 6, marginTop: 8, color: '#0f172a' }}>
            <div>
              <strong>1. Qualification Bridge:</strong> Frame <em>Diploma in Mechanical Engineering (TEB Gujarat) + 26+ years hands-on PPIC, Mining &amp; Civil EPCM leadership</em> as senior operational equivalency to Bachelor&apos;s-level requirements.
            </div>
            <div>
              <strong>2. ERP &amp; Traceability Positioning:</strong> Highlight Oracle E-Business Suite, Microsoft Dynamics NAV, Odoo, Tactive, Tally ERP 9.2, and EPM ledger tracking as rapid-onboarding readiness for SAP MM/EWM — never claim blockchain software coding.
            </div>
            <div>
              <strong>3. Compensation Anchor:</strong>{' '}
              {rec.market === 'Africa'
                ? `Anchor against previous DRC total compensation ($2,700 base + $500 grant = $3,200/mo) and confirm camp housing, food, medical evacuation, annual flights, and local tax/work-permit sponsorship.`
                : `For India, compare net take-home under New Tax Regime FY 2026–27 (~6.5% at ₹15L, ~12.8% at ₹25L) plus Vadodara/Gujarat family stability vs. DRC expat cost & permit cycles.`}
            </div>
          </div>
        </div>

        {/* 4. VISUAL APPLICATION TIMELINE & STATUS AUDIT */}
        <div className="grid-2">
          <div className="card">
            <h3 className="section-title">
              <Clock size={16} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
              Visual Chronological Application Timeline
            </h3>
            <div className="timeline-list" style={{ marginTop: 12 }}>
              {rec.timeline.map((evt) => (
                <div className="timeline-item" key={evt.id}>
                  <div className={`timeline-dot ${evt.verified ? 'verified' : 'manual'}`} />
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 6 }}>
                      <strong style={{ fontSize: 13.5 }}>{evt.title}</strong>
                      <span className={`badge ${evt.verified ? 'badge-A' : 'badge-C'}`}>
                        {evt.verified ? 'Verified Event' : 'Manual Entry / Unverified'}
                      </span>
                    </div>
                    <div style={{ fontSize: 11.5, color: '#64748b', marginTop: 2 }}>{evt.timestamp} • {evt.type}</div>
                    <div style={{ fontSize: 12.5, color: '#334155', marginTop: 4 }}>{evt.details}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h3 className="section-title">
              <History size={16} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
              Immutable Status Audit History
            </h3>
            <div className="table-scroll" style={{ marginTop: 10 }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Timestamp</th>
                    <th>Transition</th>
                    <th>Evidence / Note</th>
                  </tr>
                </thead>
                <tbody>
                  {rec.statusHistory.map((h, idx) => (
                    <tr key={`${h.changedAt}-${idx}`} style={{ cursor: 'default' }}>
                      <td style={{ whiteSpace: 'nowrap' }}>{h.changedAt}</td>
                      <td>
                        <div style={{ fontSize: 12 }}>
                          <span style={{ color: '#64748b' }}>{h.fromStatus}</span> &rarr;{' '}
                          <strong>{h.toStatus}</strong>
                        </div>
                      </td>
                      <td>
                        {h.note}{' '}
                        <span className={`badge ${h.verified ? 'badge-A' : 'badge-C'}`}>
                          {h.verified ? 'Verified' : 'Manual'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // MAIN MY APPLICATIONS VIEW (OVERVIEW + HISTORY OR ANALYTICS)
  // =========================================================================
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Top Sub-Navigation + Export Toolbar */}
      <div className="card" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
        <div className="chip-row">
          <button
            className={`chip ${subView === 'history' ? 'active' : ''}`}
            onClick={() => setSubView('history')}
          >
            Overview &amp; Complete Application History ({records.length})
          </button>
          <button
            className={`chip ${subView === 'analytics' ? 'active' : ''}`}
            onClick={() => setSubView('analytics')}
          >
            <BarChart3 size={13} style={{ verticalAlign: 'text-bottom', marginRight: 4 }} />
            India vs. Africa Application Analytics
          </button>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button className="btn btn-accent" onClick={() => { setCustomError(null); setShowAddModal(true); }}>
            <PlusCircle size={14} /> Log New Application
          </button>
          <button className="btn" onClick={onCopySyncLink} title="Share live status updates with father via WhatsApp/URL">
            <Share2 size={14} /> {syncCopied ? 'Sync Link Copied!' : 'Copy Sync Link'}
          </button>
          <button className="btn" onClick={() => exportApplicationsExcel(filteredRecords)}>
            <FileSpreadsheet size={14} /> Excel (.xls)
          </button>
          <button className="btn" onClick={() => exportApplicationsCSV(filteredRecords)}>
            <Download size={14} /> CSV
          </button>
          <button className="btn btn-primary" onClick={() => exportApplicationsPDF(filteredRecords)}>
            <Printer size={14} /> PDF Report
          </button>
        </div>
      </div>

      {/* URGENT DEADLINES & ACTION CENTER */}
      {urgentDeadlines.length > 0 && (
        <div className="card" style={{ borderColor: '#fdba74', background: '#fffaf0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
            <h3 className="section-title" style={{ color: '#9a3412', marginBottom: 0 }}>
              Urgent Closing Deadlines — Action Required ({urgentDeadlines.length})
            </h3>
            <span style={{ fontSize: 12, color: '#9a3412', fontWeight: 600 }}>
              Click any card to open submission packet &amp; portal link
            </span>
          </div>
          <div className="urgent-strip">
            {urgentDeadlines.map(({ record, daysLeft }) => (
              <div
                className="urgent-card"
                key={record.appId}
                onClick={() => openDetailRecord(record)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
                  <span className="badge badge-D">{daysLeft}d left • {record.applicationDeadline}</span>
                  <span style={{ fontSize: 11.5, fontWeight: 700, color: '#047857' }}>
                    {formatNormalizedPay(record.totalMonthlyUSD)}
                  </span>
                </div>
                <div style={{ fontWeight: 700, fontSize: 13.5, marginTop: 6 }}>{record.company}</div>
                <div style={{ fontSize: 12, color: '#475569' }}>{record.designation} • {record.country}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 1: APPLICATION OVERVIEW DASHBOARD (11 REAL-TIME METRICS) */}
      <div className="my-apps-kpi-grid">
        {[
          ['Jobs Discovered', stats.totalDiscovered, '#0f172a'],
          ['Jobs Shortlisted', stats.totalShortlisted, '#0369a1'],
          ['Apps Prepared', stats.totalPrepared, '#4338ca'],
          ['Awaiting Approval', stats.awaitingApproval, '#b45309'],
          ['Submitted', stats.submittedSuccess, '#047857'],
          ['Acknowledged', stats.acknowledged, '#0284c7'],
          ['Under Review', stats.underReview, '#7c3aed'],
          ['Interviews Scheduled', stats.interviewsScheduled, '#059669'],
          ['Rejected', stats.rejected, '#be123c'],
          ['Offers Received', stats.offersReceived, '#15803d'],
          ['Withdrawn', stats.withdrawn, '#64748b'],
        ].map(([label, val, color]) => (
          <div className="my-apps-kpi" key={String(label)}>
            <div className="num" style={{ color: String(color) }}>{val}</div>
            <div className="lbl">{label}</div>
          </div>
        ))}
      </div>

      {/* SECTION 7: UPCOMING FOLLOW-UPS & INTERVIEW REMINDERS */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
          <h3 className="section-title" style={{ marginBottom: 0 }}>
            <Calendar size={16} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
            Upcoming Follow-Ups &amp; Interview Reminders ({upcomingFollowUps.length})
          </h3>
          <span style={{ fontSize: 12, color: '#64748b' }}>
            Click any application row below to set a follow-up reminder, record recruiter replies, or schedule interviews.
          </span>
        </div>

        {upcomingFollowUps.length === 0 ? (
          <div style={{ fontSize: 13, color: '#475569', marginTop: 10 }}>
            No follow-up dates or interviews scheduled yet. Once an application is submitted, open its record to set a
            follow-up reminder date.
          </div>
        ) : (
          <div style={{ display: 'grid', gap: 8, marginTop: 12 }}>
            {upcomingFollowUps.map((r) => (
              <div
                key={r.appId}
                onClick={() => openDetailRecord(r)}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: 10,
                  padding: '10px 12px',
                  borderRadius: 8,
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  cursor: 'pointer',
                  fontSize: 13,
                }}
              >
                <div>
                  <strong>{r.company}</strong> — {r.designation} ({r.country})
                  <div style={{ fontSize: 12, color: '#475569' }}>
                    {r.interviewDate ? `Interview: ${r.interviewDate} • ` : ''}
                    {r.nextFollowUpDate ? `Follow-Up Due: ${r.nextFollowUpDate}` : ''}
                    {r.interviewDetails ? ` • ${r.interviewDetails}` : ''}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <span className={`badge ${r.responseReceived ? 'badge-A' : 'badge-C'}`}>
                    {r.responseReceived ? 'Response Received' : 'Awaiting Response'}
                  </span>
                  <span className="badge badge-status-ready">Open &rarr;</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {subView === 'history' && (
        <>
          {/* SECTION 2: FILTERS & SORTING */}
          <div className="filter-panel">
            <div className="search-controls">
              <div style={{ position: 'relative', flex: 1, minWidth: 230 }}>
                <Search size={15} style={{ position: 'absolute', left: 10, top: 10, color: '#64748b' }} />
                <input
                  className="input-box"
                  style={{ paddingLeft: 32, width: '100%' }}
                  placeholder="Search App ID, company, position, country, ref no..."
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                />
              </div>

              <select className="select-box" value={marketFilter} onChange={(e) => setMarketFilter(e.target.value as 'ALL' | 'India' | 'Africa')}>
                <option value="ALL">India &amp; Africa</option>
                <option value="Africa">Africa Only</option>
                <option value="India">India Only</option>
              </select>

              <select className="select-box" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as 'ALL' | DetailedApplicationStatus)}>
                <option value="ALL">All 16 Statuses</option>
                {APPLICATION_STATUSES.map((st) => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>

              <select className="select-box" value={sortBy} onChange={(e) => setSortBy(e.target.value as SortKey)}>
                <option value="salary-desc">Sort: Highest Salary</option>
                <option value="salary-asc">Sort: Lowest Salary</option>
                <option value="latest">Sort: Latest Application</option>
                <option value="oldest">Sort: Oldest Application</option>
                <option value="status">Sort: Current Status</option>
              </select>
            </div>

            <div className="search-controls">
              <select className="select-box" value={companyFilter} onChange={(e) => setCompanyFilter(e.target.value)}>
                <option value="ALL">All Companies</option>
                {uniqueCompanies.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>

              <select className="select-box" value={countryFilter} onChange={(e) => setCountryFilter(e.target.value)}>
                <option value="ALL">All Countries</option>
                {uniqueCountries.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>

              <select className="select-box" value={designationFilter} onChange={(e) => setDesignationFilter(e.target.value)}>
                <option value="ALL">All Designations</option>
                {uniqueDesignations.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>

              <select className="select-box" value={industryFilter} onChange={(e) => setIndustryFilter(e.target.value)}>
                <option value="ALL">All Industries</option>
                {uniqueIndustries.map((ind) => <option key={ind} value={ind}>{ind}</option>)}
              </select>

              <select className="select-box" value={dateFilter} onChange={(e) => setDateFilter(e.target.value as 'ALL' | 'SUBMITTED' | 'NOT_SUBMITTED')}>
                <option value="ALL">All Dates</option>
                <option value="SUBMITTED">Submitted Only</option>
                <option value="NOT_SUBMITTED">Prepared / Not Yet Submitted</option>
              </select>

              <select className="select-box" value={salaryRangeFilter} onChange={(e) => setSalaryRangeFilter(e.target.value as 'ALL' | 'HIGH' | 'MID' | 'LOW')}>
                <option value="ALL">All Salary Ranges</option>
                <option value="HIGH">&ge; $3,200/mo (Meets/Beats DRC)</option>
                <option value="MID">$1,500 – $3,199/mo</option>
                <option value="LOW">&lt; $1,500/mo</option>
              </select>
            </div>
          </div>

          {/* COMPLETE APPLICATION HISTORY TABLE */}
          <div className="table-card">
            <div className="table-scroll">
              <table className="data-table compact-table">
                <thead>
                  <tr>
                    <th style={{ width: '22%' }}>Company</th>
                    <th style={{ width: '20%' }}>Position</th>
                    <th style={{ width: '15%' }}>Country</th>
                    <th style={{ width: '17%' }}>Salary</th>
                    <th style={{ width: '11%' }}>Applied on</th>
                    <th style={{ width: '15%' }}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRecords.map((rec) => (
                    <tr key={rec.appId} onClick={() => openDetailRecord(rec)}>
                      <td>
                        <div style={{ fontWeight: 700, color: '#0f172a' }}>{rec.company}</div>
                        <div style={{ fontSize: 11.5, color: '#64748b' }}>
                          <code>{rec.appId}</code> • {rec.industry}
                        </div>
                      </td>
                      <td>
                        <div style={{ fontWeight: 600 }}>{rec.designation}</div>
                        <div style={{ fontSize: 11.5, color: '#475569' }}>
                          CV: <code>{rec.resumeVersion.split(' ')[0]}</code>
                        </div>
                      </td>
                      <td>
                        <span className={`badge ${rec.market === 'Africa' ? 'badge-market-africa' : 'badge-market-india'}`}>
                          {rec.market}
                        </span>
                        <div style={{ fontWeight: 600, marginTop: 3 }}>{rec.country}</div>
                        <div style={{ fontSize: 11.5, color: '#64748b' }}>{rec.location}</div>
                      </td>
                      <td>
                        <strong>{formatNormalizedPay(rec.totalMonthlyUSD)}</strong>
                        <div style={{ fontSize: 11.5, color: '#475569' }}>
                          {rec.advertisedSalaryOriginal}
                        </div>
                        <span className={`badge ${rec.salaryDisclosed ? 'badge-A' : 'badge-C'}`} style={{ marginTop: 3 }}>
                          {rec.salaryDisclosed ? 'Disclosed' : 'Est. Benchmark'}
                        </span>
                      </td>
                      <td>
                        <div style={{ fontWeight: 600 }}>
                          {rec.submissionDate || 'Not Submitted Yet'}
                        </div>
                        {rec.referenceNumber && (
                          <div style={{ fontSize: 11.5, color: '#047857' }}>Ref: {rec.referenceNumber}</div>
                        )}
                      </td>
                      <td>
                        <span className={`badge ${getStatusChipStyle(rec.status)}`}>{rec.status}</span>
                        <div style={{ fontSize: 11, marginTop: 4, color: rec.submissionVerified ? '#047857' : '#64748b' }}>
                          {rec.submissionVerified ? (
                            <><CheckCircle2 size={11} style={{ verticalAlign: 'text-bottom' }} /> Evidence Verified</>
                          ) : (
                            'Click to view record & timeline →'
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* SECTION 6: INDIA VS AFRICA APPLICATION ANALYTICS */}
      {subView === 'analytics' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div className="notice-banner" style={{ marginBottom: 0 }}>
            <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <strong>Compensation &amp; Rate Transparency:</strong> Disclosed salaries ({analytics.disclosedCount} roles)
              and estimated market benchmarks ({analytics.estimatedCount} roles) are strictly separated below and never
              mixed with confirmed offers. FX Reference: <strong>1 USD = ₹{EXCHANGE_RATES_DEC_2026.ratesPerUSD.INR}</strong>{' '}
              ({EXCHANGE_RATES_DEC_2026.asOfDate}).
            </div>
          </div>

          <div className="grid-3">
            <div className="card">
              <div style={{ fontSize: 12, color: '#64748b', fontWeight: 700 }}>INDIA VS. AFRICA SUBMISSIONS</div>
              <div style={{ fontSize: 22, fontWeight: 800, marginTop: 6 }}>
                {analytics.indiaSubmitted} India / {analytics.africaSubmitted} Africa
              </div>
              <div style={{ fontSize: 12.5, color: '#475569', marginTop: 4 }}>
                Prepared pipeline: {analytics.indiaTotal} India ({analytics.indiaSubmitted} submitted) •{' '}
                {analytics.africaTotal} Africa ({analytics.africaSubmitted} submitted)
              </div>
            </div>

            <div className="card">
              <div style={{ fontSize: 12, color: '#64748b', fontWeight: 700 }}>CONVERSION &amp; OUTCOME RATES</div>
              <div style={{ fontSize: 14, marginTop: 8, display: 'grid', gap: 4 }}>
                <div>Interview Conversion Rate: <strong>{analytics.interviewRate}%</strong> ({stats.interviewsScheduled}/{analytics.submittedCount} submitted)</div>
                <div>Rejection Rate: <strong>{analytics.rejectionRate}%</strong> ({stats.rejected}/{analytics.submittedCount} submitted)</div>
                <div>Offer Rate: <strong>{analytics.offerRate}%</strong> ({stats.offersReceived}/{analytics.submittedCount} submitted)</div>
              </div>
            </div>

            <div className="card">
              <div style={{ fontSize: 12, color: '#64748b', fontWeight: 700 }}>AVERAGE COMPENSATION (SEPARATED)</div>
              <div style={{ fontSize: 13.5, marginTop: 8, display: 'grid', gap: 5 }}>
                <div>
                  <strong>Disclosed Salaries ({analytics.disclosedCount} roles):</strong>{' '}
                  ${analytics.avgDisclosedUSD.toLocaleString()}/mo (₹
                  {Math.round(analytics.avgDisclosedUSD * EXCHANGE_RATES_DEC_2026.ratesPerUSD.INR).toLocaleString()}/mo)
                </div>
                <div>
                  <strong>Estimated Benchmarks ({analytics.estimatedCount} roles):</strong>{' '}
                  ${analytics.avgEstimatedUSD.toLocaleString()}/mo (₹
                  {Math.round(analytics.avgEstimatedUSD * EXCHANGE_RATES_DEC_2026.ratesPerUSD.INR).toLocaleString()}/mo)
                </div>
              </div>
            </div>
          </div>

          <div className="grid-3">
            <div className="card">
              <h3 className="section-title">By Individual Country</h3>
              <table className="data-table" style={{ marginTop: 8 }}>
                <thead>
                  <tr><th>Country</th><th>Prepared</th><th>Submitted</th></tr>
                </thead>
                <tbody>
                  {analytics.byCountry.map(([c, v]) => (
                    <tr key={c} style={{ cursor: 'default' }}>
                      <td><strong>{c}</strong></td>
                      <td>{v.total}</td>
                      <td>{v.submitted}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="card">
              <h3 className="section-title">By Industry</h3>
              <table className="data-table" style={{ marginTop: 8 }}>
                <thead>
                  <tr><th>Industry</th><th>Prepared</th><th>Submitted</th></tr>
                </thead>
                <tbody>
                  {analytics.byIndustry.map(([ind, v]) => (
                    <tr key={ind} style={{ cursor: 'default' }}>
                      <td>{ind}</td>
                      <td>{v.total}</td>
                      <td>{v.submitted}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="card">
              <h3 className="section-title">By Designation</h3>
              <table className="data-table" style={{ marginTop: 8 }}>
                <thead>
                  <tr><th>Designation</th><th>Prepared</th><th>Submitted</th></tr>
                </thead>
                <tbody>
                  {analytics.byDesignation.map(([d, v]) => (
                    <tr key={d} style={{ cursor: 'default' }}>
                      <td>{d}</td>
                      <td>{v.total}</td>
                      <td>{v.submitted}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* LOG NEW CUSTOM APPLICATION MODAL */}
      {showAddModal && (
        <div className="modal-backdrop" onClick={() => setShowAddModal(false)}>
          <div className="drawer-panel" style={{ width: 'min(540px, 100vw)' }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ fontSize: 19, fontWeight: 800 }}>Log New Vacancy / External Application</h2>
              <button className="btn" onClick={() => setShowAddModal(false)}><X size={16} /></button>
            </div>
            <p style={{ margin: 0, fontSize: 13, color: '#475569' }}>
              Add any new company opening found outside the pre-loaded list. Duplicate Company + Position records are
              automatically prevented.
            </p>
            {customError && (
              <div className="notice-banner" style={{ marginBottom: 0, background: '#ffe4e6', borderColor: '#fecdd3', color: '#9f1239' }}>
                {customError}
              </div>
            )}
            <div style={{ display: 'grid', gap: 10, fontSize: 13 }}>
              <input className="input-box" placeholder="Company Name *" value={customForm.company} onChange={(e) => setCustomForm((p) => ({ ...p, company: e.target.value }))} />
              <input className="input-box" placeholder="Exact Job Designation *" value={customForm.designation} onChange={(e) => setCustomForm((p) => ({ ...p, designation: e.target.value }))} />
              <div className="search-controls">
                <select className="select-box" value={customForm.market} onChange={(e) => setCustomForm((p) => ({ ...p, market: e.target.value as 'India' | 'Africa' }))}>
                  <option value="Africa">Africa Market</option>
                  <option value="India">India Market</option>
                </select>
                <input className="input-box" placeholder="Country (e.g. DRC, Zambia, India)" value={customForm.country} onChange={(e) => setCustomForm((p) => ({ ...p, country: e.target.value }))} />
              </div>
              <div className="search-controls">
                <input className="input-box" placeholder="City / Site Location" value={customForm.location} onChange={(e) => setCustomForm((p) => ({ ...p, location: e.target.value }))} />
                <input className="input-box" placeholder="Industry (e.g. Mining / EPC)" value={customForm.industry} onChange={(e) => setCustomForm((p) => ({ ...p, industry: e.target.value }))} />
              </div>
              <div className="search-controls">
                <input className="input-box" placeholder="Advertised Salary (e.g. ₹22 LPA or $4,500/mo)" value={customForm.advertisedSalaryOriginal} onChange={(e) => setCustomForm((p) => ({ ...p, advertisedSalaryOriginal: e.target.value }))} />
                <input type="number" className="input-box" placeholder="Normalized USD/mo" value={customForm.totalMonthlyUSD} onChange={(e) => setCustomForm((p) => ({ ...p, totalMonthlyUSD: Number(e.target.value) || 0 }))} />
              </div>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <input type="checkbox" checked={customForm.salaryDisclosed} onChange={(e) => setCustomForm((p) => ({ ...p, salaryDisclosed: e.target.checked }))} />
                <span>Salary was explicitly disclosed in posting</span>
              </label>
              <input className="input-box" placeholder="Official Application URL" value={customForm.officialApplicationUrl} onChange={(e) => setCustomForm((p) => ({ ...p, officialApplicationUrl: e.target.value }))} />
              <div className="search-controls">
                <input className="input-box" placeholder="Deadline (e.g. Dec 31, 2026)" value={customForm.applicationDeadline} onChange={(e) => setCustomForm((p) => ({ ...p, applicationDeadline: e.target.value }))} />
                <select className="select-box" value={customForm.status} onChange={(e) => setCustomForm((p) => ({ ...p, status: e.target.value as DetailedApplicationStatus }))}>
                  {APPLICATION_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <input className="input-box" placeholder="Confirmation / Reference Number (if submitted)" value={customForm.referenceNumber} onChange={(e) => setCustomForm((p) => ({ ...p, referenceNumber: e.target.value }))} />
              <textarea className="input-box" rows={3} placeholder="Notes & Remarks..." value={customForm.notesAndRemarks} onChange={(e) => setCustomForm((p) => ({ ...p, notesAndRemarks: e.target.value }))} />
              <button
                className="btn btn-primary"
                onClick={() => {
                  const res = createCustomApplicationRecord(records, customForm);
                  if (res.error) {
                    setCustomError(res.error);
                    return;
                  }
                  if (res.record) {
                    onAddCustomRecord(res.record);
                    setShowAddModal(false);
                    setSelectedAppId(res.record.appId);
                  }
                }}
              >
                Save Application Record
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
