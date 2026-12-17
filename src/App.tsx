import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  Briefcase,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  Download,
  ExternalLink,
  FileCheck2,
  FileText,
  Globe2,
  Mail,
  MapPin,
  Plane,
  Printer,
  Search,
  ShieldCheck,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';
import {
  type ApplicationStatus,
  type BenchmarkClass,
  CANDIDATE_PROFILE,
  COMPANIES,
  COUNTRY_VISA_MATRIX,
  EXCHANGE_RATES_DEC_2026,
  INDIA_VS_AFRICA_COMPARISON,
  JOB_OPPORTUNITIES,
  type JobOpportunity,
} from './data/careerData';
import {
  buildTailoredResumeText,
  getSkillBridgeForJob,
  type LocalContactInfo,
} from './utils/resumeBuilder';
import { MyApplicationsModule } from './components/MyApplicationsModule';
import type { ApplicationRecord, DetailedApplicationStatus } from './types/applications';
import {
  computeDashboardStats,
  loadApplicationsFromStorage,
  MY_APPLICATIONS_STORAGE_KEY,
  transitionApplicationStatus,
} from './utils/applicationStore';

type MainTab =
  | 'my-applications'
  | 'opportunities'
  | 'salary'
  | 'visa'
  | 'companies'
  | 'applications'
  | 'audit';

type MarketQuickFilter = 'ALL' | 'CORE_SECTOR' | 'INDIA' | 'AFRICA' | 'DRC' | 'EXPAT';

interface SavedApplicationState {
  status: ApplicationStatus;
  referenceId: string;
  notes: string;
  updatedAt: string;
}

const STORAGE_KEY = 'careerpath_ashish_ganatra_v1';
const CONTACT_KEY = 'careerpath_ashish_contact_v1';

export function App() {
  const [activeTab, setActiveTab] = useState<MainTab>('opportunities');
  const [quickFilter, setQuickFilter] = useState<MarketQuickFilter>('ALL');
  const [classFilter, setClassFilter] = useState<'ALL' | BenchmarkClass>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedJob, setSelectedJob] = useState<JobOpportunity | null>(null);
  const [drawerSection, setDrawerSection] = useState<'overview' | 'resume' | 'cover'>('overview');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [displayCurrency, setDisplayCurrency] = useState<'USD' | 'INR'>('USD');
  const [syncCopied, setSyncCopied] = useState(false);
  const [syncNotice, setSyncNotice] = useState<string | null>(null);

  const [contactInfo, setContactInfo] = useState<LocalContactInfo>(() => {
    try {
      const raw = localStorage.getItem(CONTACT_KEY);
      return raw ? JSON.parse(raw) : { phone: '', email: '' };
    } catch {
      return { phone: '', email: '' };
    }
  });

  const [appTracker, setAppTracker] = useState<Record<string, SavedApplicationState>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const [myApplications, setMyApplications] = useState<ApplicationRecord[]>(() =>
    loadApplicationsFromStorage()
  );

  useEffect(() => {
    try {
      localStorage.setItem(MY_APPLICATIONS_STORAGE_KEY, JSON.stringify(myApplications));
    } catch {
      // Ignore storage quota issues
    }
  }, [myApplications]);

  // Hydrate shared state if opened via #sync=... link
  useEffect(() => {
    try {
      const hash = window.location.hash;
      if (!hash.startsWith('#sync=')) return;
      const encoded = decodeURIComponent(hash.slice(6));
      const jsonStr = decodeURIComponent(escape(atob(encoded)));
      const compact: Array<{
        j: string;
        s: DetailedApplicationStatus;
        r?: string;
        d?: string;
        f?: string;
        n?: string;
        resp?: boolean;
      }> = JSON.parse(jsonStr);
      if (!Array.isArray(compact)) return;
      setMyApplications((prev) =>
        prev.map((rec) => {
          const match = compact.find((c) => c.j === rec.jobId);
          if (!match) return rec;
          let updated = rec;
          if (match.s !== rec.status) {
            updated = transitionApplicationStatus(rec, match.s, {
              referenceNumber: match.r ?? rec.referenceNumber,
              submissionDate: match.d ?? rec.submissionDate,
              note: 'Imported via cross-device CareerPath Sync Link.',
              verified: Boolean(match.r),
            });
          }
          return {
            ...updated,
            referenceNumber: match.r ?? updated.referenceNumber,
            submissionDate: match.d ?? updated.submissionDate,
            nextFollowUpDate: match.f ?? updated.nextFollowUpDate,
            notesAndRemarks: match.n ?? updated.notesAndRemarks,
            responseReceived: match.resp ?? updated.responseReceived,
          };
        })
      );
      setSyncNotice(`Synced ${compact.length} application updates from shared link.`);
      setActiveTab('my-applications');
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    } catch {
      // Ignore malformed sync hashes
    }
  }, []);

  const handleCopySyncLink = () => {
    try {
      const changed = myApplications
        .filter(
          (r) =>
            r.status !== 'Awaiting Approval' ||
            Boolean(r.referenceNumber) ||
            Boolean(r.nextFollowUpDate) ||
            Boolean(r.notesAndRemarks) ||
            r.responseReceived
        )
        .map((r) => ({
          j: r.jobId,
          s: r.status,
          r: r.referenceNumber || undefined,
          d: r.submissionDate || undefined,
          f: r.nextFollowUpDate || undefined,
          n: r.notesAndRemarks || undefined,
          resp: r.responseReceived || undefined,
        }));
      const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(changed))));
      const base = `${window.location.origin}${window.location.pathname}`;
      navigator.clipboard.writeText(`${base}#sync=${encodeURIComponent(encoded)}`);
      setSyncCopied(true);
      setTimeout(() => setSyncCopied(false), 2500);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleAddCustomRecord = (rec: ApplicationRecord) => {
    setMyApplications((prev) => [rec, ...prev]);
  };

  const handleTransitionMyAppStatus = (
    appId: string,
    newStatus: DetailedApplicationStatus,
    options: {
      note?: string;
      referenceNumber?: string;
      confirmationEvidence?: string;
      submissionDate?: string;
      verified?: boolean;
    }
  ) => {
    setMyApplications((prev) =>
      prev.map((rec) => (rec.appId === appId ? transitionApplicationStatus(rec, newStatus, options) : rec))
    );
  };

  const handleUpdateMyAppFields = (
    appId: string,
    patch: Partial<ApplicationRecord>,
    timelineLog?: string
  ) => {
    const d = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    const ts = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;

    setMyApplications((prev) =>
      prev.map((rec) => {
        if (rec.appId !== appId) return rec;
        const nextTimeline = timelineLog
          ? [
              ...rec.timeline,
              {
                id: `${rec.appId}-evt-${rec.timeline.length + 1}`,
                type: 'Follow-up logged' as const,
                timestamp: ts,
                title: 'Manual Communication / Update Logged',
                details: timelineLog,
                verified: false,
              },
            ]
          : rec.timeline;
        return {
          ...rec,
          ...patch,
          timeline: nextTimeline,
          lastUpdatedAt: ts,
        };
      })
    );
  };

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appTracker));
    } catch {
      // Ignore storage quota issues
    }
  }, [appTracker]);

  useEffect(() => {
    try {
      localStorage.setItem(CONTACT_KEY, JSON.stringify(contactInfo));
    } catch {
      // Ignore storage quota issues
    }
  }, [contactInfo]);

  const getJobStatus = (job: JobOpportunity): ApplicationStatus => {
    return appTracker[job.id]?.status || job.defaultStatus;
  };

  const updateJobTracking = (
    jobId: string,
    patch: Partial<SavedApplicationState>,
    fallbackStatus: ApplicationStatus
  ) => {
    setAppTracker((prev) => {
      const current = prev[jobId] || {
        status: fallbackStatus,
        referenceId: '',
        notes: '',
        updatedAt: new Date().toISOString().slice(0, 10),
      };
      return {
        ...prev,
        [jobId]: {
          ...current,
          ...patch,
          updatedAt: new Date().toISOString().slice(0, 10),
        },
      };
    });

    setMyApplications((prev) =>
      prev.map((rec) => {
        if (rec.jobId !== jobId) return rec;
        let updated = rec;
        if (patch.status) {
          const mapped: DetailedApplicationStatus =
            patch.status === 'Submitted'
              ? 'Submitted — Awaiting Confirmation'
              : patch.status === 'Interview Stage'
              ? 'Interview Scheduled'
              : patch.status === 'Archived'
              ? 'Withdrawn'
              : 'Awaiting Approval';
          updated = transitionApplicationStatus(updated, mapped, {
            referenceNumber: patch.referenceId ?? updated.referenceNumber,
          });
        }
        return {
          ...updated,
          referenceNumber: patch.referenceId !== undefined ? patch.referenceId : updated.referenceNumber,
          notesAndRemarks: patch.notes !== undefined ? patch.notes : updated.notesAndRemarks,
        };
      })
    );
  };

  const filteredJobs = useMemo(() => {
    return JOB_OPPORTUNITIES.filter((job) => {
      if (quickFilter === 'CORE_SECTOR') {
        const coreHay = `${job.sector} ${job.designation} ${job.company}`.toLowerCase();
        const isCore = /(mining|construction|civil|electrical|epc|cement|power|solar|energy|copper|zinc|mineral)/.test(
          coreHay
        );
        if (!isCore) return false;
      }
      if (quickFilter === 'INDIA' && job.market !== 'India') return false;
      if (quickFilter === 'AFRICA' && job.market !== 'Africa') return false;
      if (quickFilter === 'DRC' && !job.isDRC) return false;
      if (quickFilter === 'EXPAT' && !job.isExpat) return false;
      if (classFilter !== 'ALL' && job.benchmarkClass !== classFilter) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const hay = `${job.country} ${job.city} ${job.company} ${job.designation} ${job.sector} ${job.stateOrProvince}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [quickFilter, classFilter, searchQuery]);

  const myAppStats = useMemo(() => computeDashboardStats(myApplications), [myApplications]);

  const stats = useMemo(() => {
    const total = JOB_OPPORTUNITIES.length;
    const africa = JOB_OPPORTUNITIES.filter((j) => j.market === 'Africa').length;
    const india = JOB_OPPORTUNITIES.filter((j) => j.market === 'India').length;
    const drc = JOB_OPPORTUNITIES.filter((j) => j.isDRC).length;
    const classAB = JOB_OPPORTUNITIES.filter(
      (j) => j.benchmarkClass === 'A' || j.benchmarkClass === 'B'
    ).length;
    const submitted = myAppStats.submittedSuccess;
    return { total, africa, india, drc, classAB, submitted };
  }, [myAppStats]);

  const copyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const personalizeCoverLetter = (letter: string) => {
    const phone = contactInfo.phone.trim() || '[Candidate Phone]';
    const email = contactInfo.email.trim() || '[Candidate Email]';
    return letter
      .replace(/\[Candidate Phone\]/g, phone)
      .replace(/\[Candidate Email\]/g, email);
  };

  const printTailoredResume = (job: JobOpportunity) => {
    const resumeText = buildTailoredResumeText(job, contactInfo);
    const win = window.open('', '_blank', 'width=860,height=920');
    if (!win) return;
    const escaped = resumeText
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
    win.document.write(`<!doctype html>
<html>
<head>
  <title>CV - Ashish Ganatra - ${job.company} (${job.designation})</title>
  <style>
    @page { size: A4; margin: 14mm; }
    body { font-family: 'Segoe UI', Arial, sans-serif; color: #0f172a; margin: 24px; line-height: 1.45; }
    pre { white-space: pre-wrap; font-family: 'Segoe UI', Arial, sans-serif; font-size: 10.5pt; margin: 0; }
    .print-bar { margin-bottom: 16px; padding-bottom: 10px; border-bottom: 1px solid #cbd5e1; display: flex; justify-content: space-between; }
    @media print { .print-bar { display: none; } body { margin: 0; } }
  </style>
</head>
<body>
  <div class="print-bar">
    <strong>Role-Tailored ATS Resume: ${job.designation} (${job.company})</strong>
    <button onclick="window.print()">Print / Save as PDF</button>
  </div>
  <pre>${escaped}</pre>
</body>
</html>`);
    win.document.close();
  };

  const exportTrackerJson = () => {
    const payload = JSON.stringify({ exportedAt: new Date().toISOString(), appTracker }, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `careerpath_tracker_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importTrackerJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (parsed?.appTracker) {
          setAppTracker(parsed.appTracker);
        }
      } catch {
        // Ignore invalid JSON
      }
    };
    reader.readAsText(file);
  };

  const statusBadgeClass = (status: ApplicationStatus) => {
    if (status === 'Submitted' || status === 'Interview Stage') return 'badge-status-submitted';
    if (status === 'Approved — Ready to Submit') return 'badge-status-approved';
    return 'badge-status-ready';
  };

  const openJobDrawer = (job: JobOpportunity, section: 'overview' | 'resume' | 'cover' = 'overview') => {
    setSelectedJob(job);
    setDrawerSection(section);
  };

  return (
    <div className="app-shell">
      {/* HERO HEADER */}
      <header className="hero-header">
        <div className="container">
          <div className="hero-top">
            <div>
              <div className="brand-eyebrow">
                <Globe2 size={15} />
                CareerPath International • Dual-Market Job & Compensation Intelligence
              </div>
              <h1 className="hero-title">{CANDIDATE_PROFILE.name}</h1>
              <p className="hero-subtitle">
                {CANDIDATE_PROFILE.headline} • {CANDIDATE_PROFILE.experienceYears} •{' '}
                {CANDIDATE_PROFILE.publicLocation}
              </p>
            </div>

            <div className="benchmark-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <div className="label">Previous DRC Benchmark (MES)</div>
                <div style={{ display: 'inline-flex', background: 'rgba(15,23,42,0.55)', borderRadius: 6, padding: 2 }}>
                  {(['USD', 'INR'] as const).map((cur) => (
                    <button
                      key={cur}
                      onClick={() => setDisplayCurrency(cur)}
                      style={{
                        border: 0,
                        borderRadius: 4,
                        padding: '3px 8px',
                        fontSize: 11,
                        fontWeight: 700,
                        cursor: 'pointer',
                        background: displayCurrency === cur ? '#0284c7' : 'transparent',
                        color: '#ffffff',
                      }}
                    >
                      {cur}
                    </button>
                  ))}
                </div>
              </div>
              <div className="value">
                {displayCurrency === 'USD' ? '$3,200 / mo ($38,400 / yr)' : '₹2,95,360 / mo (₹35.44 LPA)'}
              </div>
              <div className="sub">
                $2,700 Base + $500 Non-Guaranteed Grant • FX: 1 USD = ₹{EXCHANGE_RATES_DEC_2026.ratesPerUSD.INR} ({EXCHANGE_RATES_DEC_2026.asOfDate})
              </div>
            </div>
          </div>

          <div className="kpi-grid">
            <div className="kpi-tile">
              <div className="kpi-num">{stats.total}</div>
              <div className="kpi-label">Verified Target Openings</div>
            </div>
            <div className="kpi-tile">
              <div className="kpi-num">
                {stats.africa} Africa / {stats.india} India
              </div>
              <div className="kpi-label">Dual-Market Coverage ({stats.drc} in DRC)</div>
            </div>
            <div className="kpi-tile">
              <div className="kpi-num">{stats.classAB} Roles</div>
              <div className="kpi-label">Class A/B (Matches or Beats $3.2k/mo)</div>
            </div>
            <div className="kpi-tile">
              <div className="kpi-num">
                {stats.submitted} / {stats.total}
              </div>
              <div className="kpi-label">Submitted (Click Any Role for Resume + Apply)</div>
            </div>
          </div>
        </div>
      </header>

      {/* STICKY NAVIGATION */}
      <nav className="nav-bar">
        <div className="nav-tabs">
          <button
            className={`nav-btn ${activeTab === 'opportunities' ? 'active' : ''}`}
            onClick={() => setActiveTab('opportunities')}
          >
            <Briefcase size={16} /> All Jobs &amp; Comparison Matrix
          </button>
          <button
            className={`nav-btn ${activeTab === 'my-applications' ? 'active' : ''}`}
            onClick={() => setActiveTab('my-applications')}
          >
            <ClipboardCheck size={16} /> My Applications ({myAppStats.submittedSuccess}/{myApplications.length})
          </button>
          <button
            className={`nav-btn ${activeTab === 'salary' ? 'active' : ''}`}
            onClick={() => setActiveTab('salary')}
          >
            <BarChart3 size={16} /> Salary Benchmark & India vs. Africa
          </button>
          <button
            className={`nav-btn ${activeTab === 'visa' ? 'active' : ''}`}
            onClick={() => setActiveTab('visa')}
          >
            <Plane size={16} /> Relocation, Visa & Anti-Scam
          </button>
          <button
            className={`nav-btn ${activeTab === 'companies' ? 'active' : ''}`}
            onClick={() => setActiveTab('companies')}
          >
            <Building2 size={16} /> Company Research
          </button>
          <button
            className={`nav-btn ${activeTab === 'applications' ? 'active' : ''}`}
            onClick={() => setActiveTab('applications')}
          >
            <ClipboardCheck size={16} /> Resume Customizer & Apply Queue
          </button>
          <button
            className={`nav-btn ${activeTab === 'audit' ? 'active' : ''}`}
            onClick={() => setActiveTab('audit')}
          >
            <FileCheck2 size={16} /> Document Verification & Skills
          </button>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <main className="main-content">
        <div className="container">
          <div className="notice-banner">
            <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <strong>Ready-to-Apply Workspace:</strong> Every role includes a{' '}
              <strong>Role-Tailored ATS Resume</strong> integrating all verified skills from your father&apos;s
              resumes plus role-specific bridge keywords, alongside a customized cover letter and verified official
              portal link. No external portals have been auto-submitted without login/approval. Personal contact details
              entered below stay strictly inside your local browser (`localStorage`).
            </div>
          </div>

          {syncNotice && (
            <div className="notice-banner" style={{ background: '#ecfdf5', borderColor: '#a7f3d0', color: '#065f46' }}>
              <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} />
              <div>{syncNotice}</div>
            </div>
          )}

          {/* TAB 0: MY APPLICATIONS MODULE */}
          {activeTab === 'my-applications' && (
            <MyApplicationsModule
              records={myApplications}
              displayCurrency={displayCurrency}
              onTransitionStatus={handleTransitionMyAppStatus}
              onUpdateFields={handleUpdateMyAppFields}
              onAddCustomRecord={handleAddCustomRecord}
              onCopySyncLink={handleCopySyncLink}
              syncCopied={syncCopied}
            />
          )}

          {/* TAB 1: OPPORTUNITIES & COMPARISON MATRIX */}
          {activeTab === 'opportunities' && (
            <>
              <div className="filter-panel">
                <div className="chip-row">
                  <span style={{ fontSize: 12, fontWeight: 700, color: '#475569' }}>QUICK VIEWS:</span>
                  {(
                    [
                      ['ALL', `All Markets (${JOB_OPPORTUNITIES.length})`],
                      ['CORE_SECTOR', 'Mining, Construction & Electrical'],
                      ['INDIA', 'India Jobs'],
                      ['AFRICA', 'Africa Jobs'],
                      ['DRC', 'DRC Opportunities'],
                      ['EXPAT', 'International Expatriate Jobs'],
                    ] as [MarketQuickFilter, string][]
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      className={`chip ${quickFilter === key ? 'active' : ''}`}
                      onClick={() => setQuickFilter(key)}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <div className="search-controls">
                  <div style={{ position: 'relative', flex: 1, minWidth: 240 }}>
                    <Search
                      size={15}
                      style={{ position: 'absolute', left: 10, top: 10, color: '#64748b' }}
                    />
                    <input
                      className="input-box"
                      style={{ paddingLeft: 32, width: '100%' }}
                      placeholder="Search by company, city, country, designation, or sector..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>

                  <select
                    className="select-box"
                    value={classFilter}
                    onChange={(e) => setClassFilter(e.target.value as 'ALL' | BenchmarkClass)}
                  >
                    <option value="ALL">All Comp Classes (A–D)</option>
                    <option value="A">Class A — Above $3,200/mo</option>
                    <option value="B">Class B — Approx. Equivalent</option>
                    <option value="C">Class C — Below $3.2k (Strategic India/Growth)</option>
                    <option value="D">Class D — Not Financially Suitable</option>
                  </select>
                </div>
              </div>

              <div className="table-card">
                <div className="table-scroll">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Country</th>
                        <th>Company</th>
                        <th>Designation</th>
                        <th>Base Salary (USD)</th>
                        <th>Allowances (USD)</th>
                        <th>Total Compensation</th>
                        <th>Location</th>
                        <th>Class</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredJobs.map((job) => {
                        const status = getJobStatus(job);
                        return (
                          <tr key={job.id} onClick={() => openJobDrawer(job, 'overview')}>
                            <td>
                              <span
                                className={`badge ${
                                  job.market === 'Africa' ? 'badge-market-africa' : 'badge-market-india'
                                }`}
                              >
                                {job.market}
                              </span>
                              <div style={{ fontWeight: 600, marginTop: 4 }}>{job.country}</div>
                            </td>
                            <td>
                              <div style={{ fontWeight: 700, color: '#0f172a' }}>{job.company}</div>
                              <div style={{ fontSize: 12, color: '#64748b' }}>{job.sector}</div>
                            </td>
                            <td>
                              <div style={{ fontWeight: 600 }}>{job.designation}</div>
                              <div style={{ fontSize: 11.5, color: '#0369a1', marginTop: 2 }}>
                                Match: {job.matchScore}% • {job.isExpat ? 'Expat Eligible' : 'Domestic / Resident'}
                              </div>
                            </td>
                            <td>
                              <strong>${job.baseMonthlyUSD.toLocaleString()}</strong>/mo
                              {!job.salaryDisclosed && (
                                <div style={{ fontSize: 11, color: '#64748b' }}>Est. benchmark</div>
                              )}
                            </td>
                            <td>+${job.allowancesMonthlyUSD.toLocaleString()}/mo</td>
                            <td>
                              <strong>${job.totalMonthlyUSD.toLocaleString()}/mo</strong>
                              <div style={{ fontSize: 11.5, color: '#475569' }}>
                                ${job.annualTotalUSD.toLocaleString()}/yr
                              </div>
                              <div style={{ fontSize: 11, color: '#64748b', maxWidth: 210 }}>
                                {job.salaryOriginalLabel}
                              </div>
                            </td>
                            <td>
                              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                                <MapPin size={13} color="#64748b" />
                                <span>{job.city}</span>
                              </div>
                              <div style={{ fontSize: 11.5, color: '#64748b' }}>{job.stateOrProvince}</div>
                            </td>
                            <td>
                              <span className={`badge badge-${job.benchmarkClass}`}>
                                Class {job.benchmarkClass}
                              </span>
                            </td>
                            <td>
                              <span className={`badge ${statusBadgeClass(status)}`}>{status}</span>
                              <div style={{ fontSize: 11, color: '#0369a1', marginTop: 4, fontWeight: 600 }}>
                                Open Resume &amp; Apply &rarr;
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {/* TAB 2: SALARY BENCHMARK & INDIA VS AFRICA */}
          {activeTab === 'salary' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div className="card">
                <h2 className="section-title">USD Compensation Benchmark vs. Verified Opportunities</h2>
                <p className="section-sub">
                  Benchmark: <strong>$2,700/mo Base + $500/mo Grant = $3,200/mo ($38,400/yr)</strong>. FX reference
                  dated <strong>{EXCHANGE_RATES_DEC_2026.asOfDate}</strong> (1 USD = ₹92.30 INR | 17.55 ZAR | 21.69
                  ZMW | 2,698 TZS | 4,333 UGX).
                </p>

                <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 14, fontSize: 12 }}>
                  <span>
                    <strong style={{ color: '#0284c7' }}>■</strong> Base Monthly USD
                  </span>
                  <span>
                    <strong style={{ color: '#10b981' }}>■</strong> Allowances / Camp / HRA Value
                  </span>
                  <span style={{ color: '#b45309', fontWeight: 600 }}>
                    Benchmark Target: $3,200/mo (vertical reference)
                  </span>
                </div>

                {JOB_OPPORTUNITIES.slice()
                  .sort((a, b) => b.totalMonthlyUSD - a.totalMonthlyUSD)
                  .map((job) => {
                    const maxVal = 9000;
                    const basePct = Math.min(100, (job.baseMonthlyUSD / maxVal) * 100);
                    const allowPct = Math.min(100 - basePct, (job.allowancesMonthlyUSD / maxVal) * 100);
                    const benchPct = (3200 / maxVal) * 100;
                    return (
                      <div
                        className="bar-row"
                        key={job.id}
                        style={{ cursor: 'pointer' }}
                        onClick={() => openJobDrawer(job, 'overview')}
                      >
                        <div>
                          <div style={{ fontWeight: 700 }}>{job.company}</div>
                          <div style={{ fontSize: 11.5, color: '#64748b' }}>
                            {job.city}, {job.country}
                          </div>
                        </div>
                        <div className="bar-track">
                          <span className="bar-fill-base" style={{ width: `${basePct}%` }} />
                          <span className="bar-fill-allow" style={{ width: `${allowPct}%` }} />
                          <div
                            title="Previous DRC Total Benchmark: $3,200/mo"
                            style={{
                              position: 'absolute',
                              left: `${benchPct}%`,
                              top: 0,
                              bottom: 0,
                              width: 2,
                              background: '#b45309',
                            }}
                          />
                        </div>
                        <div style={{ textAlign: 'right', fontWeight: 700 }}>
                          ${job.totalMonthlyUSD.toLocaleString()}/mo{' '}
                          <span className={`badge badge-${job.benchmarkClass}`}>{job.benchmarkClass}</span>
                        </div>
                      </div>
                    );
                  })}
              </div>

              <div className="card">
                <h2 className="section-title">India Employment vs. African Expatriate Comparison</h2>
                <p className="section-sub">
                  Why Class C Indian roles (e.g., ₹15–30 LPA) remain strategically attractive despite lower USD nominal
                  conversion: lower effective New Regime tax, zero family separation, and home-city Gujarat savings.
                </p>
                <div className="table-scroll">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Comparison Dimension</th>
                        <th>Market A: India Domestic Roles</th>
                        <th>Market B: African Expatriate Roles</th>
                      </tr>
                    </thead>
                    <tbody>
                      {INDIA_VS_AFRICA_COMPARISON.map((row) => (
                        <tr key={row.dimension} style={{ cursor: 'default' }}>
                          <td style={{ fontWeight: 700 }}>{row.dimension}</td>
                          <td>{row.india}</td>
                          <td>{row.africa}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: RELOCATION, VISA & ANTI-SCAM */}
          {activeTab === 'visa' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div className="card">
                <h2 className="section-title">Country Work-Permit, Tax & Expatriate Eligibility Matrix</h2>
                <p className="section-sub">
                  Verified immigration rules for Indian nationals across target African hubs vs. domestic India roles.
                </p>
                <div className="table-scroll">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Country</th>
                        <th>Work Permit / Visa</th>
                        <th>Indian National Eligibility</th>
                        <th>Timeline</th>
                        <th>Tax Treatment</th>
                        <th>Living & Safety Notes</th>
                      </tr>
                    </thead>
                    <tbody>
                      {COUNTRY_VISA_MATRIX.map((c) => (
                        <tr key={c.country} style={{ cursor: 'default' }}>
                          <td>
                            <strong>{c.country}</strong>
                            <div style={{ fontSize: 11.5, color: '#64748b' }}>{c.region}</div>
                          </td>
                          <td>{c.workPermitType}</td>
                          <td>{c.indianNationalEligibility}</td>
                          <td>{c.typicalTimeline}</td>
                          <td>{c.taxSummary}</td>
                          <td>{c.safetyAndCostNotes}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="card">
                <h2 className="section-title">
                  <ShieldCheck size={18} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
                  International Recruitment Legitimacy & Anti-Fraud Checklist
                </h2>
                <ul style={{ margin: '10px 0 0', paddingLeft: 20, fontSize: 13.5, lineHeight: 1.7 }}>
                  <li>
                    <strong>Zero Upfront Fees Rule:</strong> Legitimate mining houses (Kamoa Copper, First Quantum
                    Minerals, Glencore/KCC, Epiroc, Orica, HZL/Vedanta) <em>never</em> charge visa processing,
                    medical, or placement fees to candidates.
                  </li>
                  <li>
                    <strong>Verify Official Corporate Email Domains:</strong> Ensure interview invites come from
                    verified corporate domains (e.g., <code>@fqml.com</code>, <code>@kamoacopper.com</code>,{' '}
                    <code>@glencore.cd</code>, <code>@epiroc.com</code>, <code>@vedanta.co.in</code>) — reject
                    Gmail/Yahoo &quot;offer letters&quot;.
                  </li>
                  <li>
                    <strong>Never Travel on Tourist Visas to Work:</strong> In the DRC, Zambia, Tanzania, and Uganda,
                    working on a visitor visa is illegal; insist on employer-sponsored <em>Autorisation de Travail</em>{' '}
                    / Employment Permit approval before mobilizing.
                  </li>
                  <li>
                    <strong>Document Preparation Checklist:</strong> Keep Apostilled/Notarized TEB Diploma &amp; SSC
                    certificates, Indian Police Clearance Certificate (PCC), Yellow Fever Certificate, and signed MES
                    experience letters ready.
                  </li>
                </ul>
              </div>
            </div>
          )}

          {/* TAB 4: COMPANY RESEARCH */}
          {activeTab === 'companies' && (
            <div className="grid-2">
              {Object.entries(COMPANIES).map(([key, comp]) => (
                <div className="card" key={key}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
                    <h3 style={{ fontSize: 16, fontWeight: 700, color: '#0f172a' }}>{comp.name}</h3>
                  </div>
                  <div style={{ fontSize: 12, color: '#0369a1', fontWeight: 600, marginTop: 4 }}>{comp.hq}</div>
                  <div style={{ fontSize: 12.5, marginTop: 10, display: 'grid', gap: 6 }}>
                    <div>
                      <strong>Operations &amp; Projects:</strong> {comp.majorProjects} — {comp.miningIndustrialOps}
                    </div>
                    <div>
                      <strong>Customers:</strong> {comp.mainCustomers}
                    </div>
                    <div>
                      <strong>India &amp; Africa Footprint:</strong> {comp.indiaAfricaPresence}
                    </div>
                    <div>
                      <strong>Expat &amp; Indian Hiring:</strong> {comp.hiresExpatriates} |{' '}
                      <em>Indian Nationals:</em> {comp.recruitsIndianNationals}
                    </div>
                    <div>
                      <strong>Housing &amp; Conditions:</strong> {comp.accommodationRelocation} (
                      {comp.workplaceConditions})
                    </div>
                    <div>
                      <strong>Safety &amp; Stability:</strong> {comp.safetyStandards} • {comp.reputationStability}
                    </div>
                    <div style={{ color: '#047857', fontWeight: 600 }}>
                      <strong>Legitimacy Check:</strong> {comp.recruitmentLegitimacy}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 5: RESUME CUSTOMIZER & APPLICATION QUEUE */}
          {activeTab === 'applications' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="card">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: 12,
                    alignItems: 'center',
                  }}
                >
                  <div>
                    <h2 className="section-title">
                      <Sparkles size={18} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
                      Role-Tailored ATS Resume Customizer &amp; Apply Queue
                    </h2>
                    <p className="section-sub" style={{ marginBottom: 0 }}>
                      Enter contact details locally (stored only in your browser) to auto-fill every tailored CV &amp;
                      cover letter before printing to PDF or submitting.
                    </p>
                  </div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <button className="btn" onClick={exportTrackerJson}>
                      <Download size={14} /> Export Tracker JSON
                    </button>
                    <label className="btn" style={{ cursor: 'pointer' }}>
                      <Upload size={14} /> Import Tracker JSON
                      <input type="file" accept=".json" onChange={importTrackerJson} style={{ display: 'none' }} />
                    </label>
                  </div>
                </div>

                <div className="search-controls" style={{ marginTop: 12 }}>
                  <input
                    className="input-box"
                    style={{ maxWidth: 260 }}
                    placeholder="Local Contact Phone (e.g. +243 ...)"
                    value={contactInfo.phone}
                    onChange={(e) => setContactInfo((p) => ({ ...p, phone: e.target.value }))}
                  />
                  <input
                    className="input-box"
                    style={{ maxWidth: 280 }}
                    placeholder="Local Contact Email (e.g. ashly611@...)"
                    value={contactInfo.email}
                    onChange={(e) => setContactInfo((p) => ({ ...p, email: e.target.value }))}
                  />
                </div>
              </div>

              {JOB_OPPORTUNITIES.map((job) => {
                const status = getJobStatus(job);
                const saved = appTracker[job.id];
                const bridge = getSkillBridgeForJob(job);
                return (
                  <div className="card" key={job.id}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        flexWrap: 'wrap',
                        gap: 12,
                        alignItems: 'flex-start',
                      }}
                    >
                      <div style={{ maxWidth: 680 }}>
                        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                          <span
                            className={`badge ${
                              job.market === 'Africa' ? 'badge-market-africa' : 'badge-market-india'
                            }`}
                          >
                            {job.country}
                          </span>
                          <span className={`badge badge-${job.benchmarkClass}`}>
                            Class {job.benchmarkClass} (${job.totalMonthlyUSD.toLocaleString()}/mo)
                          </span>
                          <span className={`badge ${statusBadgeClass(status)}`}>{status}</span>
                        </div>
                        <h3 style={{ fontSize: 16, fontWeight: 700, marginTop: 6 }}>
                          {job.designation} — {job.company}
                        </h3>
                        <div style={{ fontSize: 12.5, color: '#64748b', marginBottom: 8 }}>
                          {job.city}, {job.stateOrProvince} • Tailored Base CV: <code>{job.recommendedCV}</code>
                        </div>
                        <div className="chip-row">
                          <span style={{ fontSize: 11.5, fontWeight: 700, color: '#047857' }}>
                            Integrated Role Skills:
                          </span>
                          {bridge.bridgeSkills.map((sk) => (
                            <span key={sk} className="badge badge-A" style={{ fontWeight: 600 }}>
                              {sk}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                        <button className="btn btn-primary" onClick={() => openJobDrawer(job, 'resume')}>
                          <FileText size={14} /> Tailored ATS Resume
                        </button>
                        <button className="btn" onClick={() => printTailoredResume(job)}>
                          <Printer size={14} /> Save/Print CV PDF
                        </button>
                        <button
                          className="btn"
                          onClick={() => copyText(personalizeCoverLetter(job.coverLetter), `cl-${job.id}`)}
                        >
                          <Copy size={14} />
                          {copiedId === `cl-${job.id}` ? 'Cover Letter Copied!' : 'Copy Cover Letter'}
                        </button>
                        <a
                          href={job.postingUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-accent"
                          style={{ textDecoration: 'none' }}
                        >
                          Apply on Portal <ExternalLink size={14} />
                        </a>
                        {job.hrEmail && (
                          <a
                            href={`mailto:${job.hrEmail}?subject=${encodeURIComponent(
                              `Application for ${job.designation} — Ashish Jitendra Ganatra (26+ Yrs Mining/Engineering Stores & SCM)`
                            )}&body=${encodeURIComponent(personalizeCoverLetter(job.coverLetter))}`}
                            className="btn"
                            style={{ textDecoration: 'none' }}
                          >
                            <Mail size={14} /> Email HR
                          </a>
                        )}
                      </div>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        gap: 10,
                        flexWrap: 'wrap',
                        marginTop: 12,
                        paddingTop: 12,
                        borderTop: '1px solid #e2e8f0',
                        alignItems: 'center',
                      }}
                    >
                      <select
                        className="select-box"
                        value={status}
                        onChange={(e) =>
                          updateJobTracking(
                            job.id,
                            { status: e.target.value as ApplicationStatus },
                            job.defaultStatus
                          )
                        }
                      >
                        <option value="Pending Approval — Packet Ready">Pending Approval — Packet Ready</option>
                        <option value="Approved — Ready to Submit">Approved — Ready to Submit</option>
                        <option value="Submitted">Submitted</option>
                        <option value="Interview Stage">Interview Stage</option>
                        <option value="Archived">Archived</option>
                      </select>

                      <input
                        className="input-box"
                        style={{ maxWidth: 260, minWidth: 180 }}
                        placeholder="Application Ref / Confirmation ID..."
                        value={saved?.referenceId || ''}
                        onChange={(e) =>
                          updateJobTracking(job.id, { referenceId: e.target.value }, job.defaultStatus)
                        }
                      />

                      <input
                        className="input-box"
                        placeholder="Interview notes / HR contact / follow-up date..."
                        value={saved?.notes || ''}
                        onChange={(e) =>
                          updateJobTracking(job.id, { notes: e.target.value }, job.defaultStatus)
                        }
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* TAB 6: DOCUMENT AUDIT & POSITIONING */}
          {activeTab === 'audit' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div className="card">
                <h2 className="section-title">Document Verification &amp; Positioning Audit</h2>
                <p className="section-sub">
                  Cross-check of uploaded resumes &amp; academic certificates against international positioning
                  requirements.
                </p>
                <div className="grid-2">
                  {CANDIDATE_PROFILE.benchmarkCompensation.verificationAudit.map((v) => (
                    <div
                      key={v.item}
                      style={{
                        border: '1px solid #e2e8f0',
                        borderRadius: 10,
                        padding: 14,
                        background: '#f8fafc',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                        <strong>{v.item}</strong>
                        <span className="badge badge-B">{v.status}</span>
                      </div>
                      <p style={{ fontSize: 13, color: '#334155', margin: '8px 0 0' }}>{v.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card">
                <h2 className="section-title">Skill Transferability &amp; Functional Positioning</h2>
                <p className="section-sub">
                  Mapping 26+ years of DRC, Uganda, and India experience across target senior designations.
                </p>
                {CANDIDATE_PROFILE.transferability.map((t) => (
                  <div key={t.area} style={{ marginBottom: 12 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5 }}>
                      <strong>{t.area}</strong>
                      <span style={{ fontWeight: 700, color: '#047857' }}>{t.fit}% Fit</span>
                    </div>
                    <div className="bar-track" style={{ height: 10, margin: '4px 0' }}>
                      <div
                        style={{
                          width: `${t.fit}%`,
                          height: '100%',
                          background: 'linear-gradient(90deg, #0369a1, #059669)',
                        }}
                      />
                    </div>
                    <div style={{ fontSize: 12.5, color: '#475569' }}>{t.note}</div>
                  </div>
                ))}
              </div>

              <div className="card">
                <h2 className="section-title">Verified Credentials &amp; ERP Stack</h2>
                <div className="grid-2" style={{ marginTop: 10 }}>
                  <div>
                    <h4 style={{ fontSize: 14, marginBottom: 8 }}>Academic Qualifications (Verified)</h4>
                    <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, lineHeight: 1.7 }}>
                      {CANDIDATE_PROFILE.education.map((e) => (
                        <li key={e}>{e}</li>
                      ))}
                    </ul>
                    <h4 style={{ fontSize: 14, margin: '14px 0 6px' }}>Languages</h4>
                    <div className="chip-row">
                      {CANDIDATE_PROFILE.languages.map((l) => (
                        <span key={l} className="badge badge-B">
                          {l}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 style={{ fontSize: 14, marginBottom: 8 }}>ERP &amp; Operational Traceability Systems</h4>
                    <div className="chip-row">
                      {CANDIDATE_PROFILE.erpStack.map((tool) => (
                        <span key={tool} className="badge badge-status-ready">
                          {tool}
                        </span>
                      ))}
                    </div>
                    <p style={{ fontSize: 12.5, color: '#475569', marginTop: 12 }}>
                      <strong>Important Distinction:</strong> Experience with operational digital traceability and
                      EPM/ERP ledger reconciliation is positioned strictly as{' '}
                      <em>supply-chain &amp; storehouse operations governance</em>, never misrepresented as blockchain
                      software engineering.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* JOB INTELLIGENCE & RESUME DRAWER */}
      {selectedJob && (
        <div className="modal-backdrop" onClick={() => setSelectedJob(null)}>
          <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
              <div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
                  <span
                    className={`badge ${
                      selectedJob.market === 'Africa' ? 'badge-market-africa' : 'badge-market-india'
                    }`}
                  >
                    {selectedJob.country}
                  </span>
                  <span className={`badge badge-${selectedJob.benchmarkClass}`}>
                    Class {selectedJob.benchmarkClass}
                  </span>
                  <span className="badge badge-status-ready">{getJobStatus(selectedJob)}</span>
                </div>
                <h2 style={{ fontSize: 20, fontWeight: 800 }}>{selectedJob.designation}</h2>
                <div style={{ fontSize: 14, color: '#0369a1', fontWeight: 600 }}>
                  {selectedJob.company} • {selectedJob.city}, {selectedJob.stateOrProvince}
                </div>
              </div>
              <button className="btn" onClick={() => setSelectedJob(null)} aria-label="Close panel">
                <X size={16} />
              </button>
            </div>

            {/* Drawer Inner Tabs */}
            <div className="chip-row" style={{ borderBottom: '1px solid #e2e8f0', paddingBottom: 10 }}>
              <button
                className={`chip ${drawerSection === 'overview' ? 'active' : ''}`}
                onClick={() => setDrawerSection('overview')}
              >
                Compensation &amp; Company
              </button>
              <button
                className={`chip ${drawerSection === 'resume' ? 'active' : ''}`}
                onClick={() => setDrawerSection('resume')}
              >
                Tailored ATS Resume ({getSkillBridgeForJob(selectedJob).bridgeSkills.length} Skills Integrated)
              </button>
              <button
                className={`chip ${drawerSection === 'cover' ? 'active' : ''}`}
                onClick={() => setDrawerSection('cover')}
              >
                Tailored Cover Letter
              </button>
            </div>

            {drawerSection === 'overview' && (
              <>
                <div className="card" style={{ background: '#f8fafc' }}>
                  <h4 style={{ fontSize: 13.5, marginBottom: 8 }}>Total Compensation &amp; Benefits Breakdown</h4>
                  <div style={{ fontSize: 13, display: 'grid', gap: 6 }}>
                    <div>
                      <strong>Posted / Local Range:</strong> {selectedJob.salaryOriginalLabel}
                    </div>
                    <div>
                      <strong>USD Monthly Estimate:</strong> ${selectedJob.baseMonthlyUSD.toLocaleString()} base + $
                      {selectedJob.allowancesMonthlyUSD.toLocaleString()} allowances ={' '}
                      <strong>
                        ${selectedJob.totalMonthlyUSD.toLocaleString()}/mo ($
                        {selectedJob.annualTotalUSD.toLocaleString()}/yr)
                      </strong>
                    </div>
                    <div>
                      <strong>Benchmark Rationale:</strong> {selectedJob.benchmarkReason}
                    </div>
                    <hr style={{ border: 0, borderTop: '1px solid #e2e8f0', margin: '4px 0' }} />
                    <div>
                      <strong>Housing:</strong> {selectedJob.benefits.housing}
                    </div>
                    <div>
                      <strong>Food / Mess:</strong> {selectedJob.benefits.food}
                    </div>
                    <div>
                      <strong>Transport:</strong> {selectedJob.benefits.transport}
                    </div>
                    <div>
                      <strong>Other Grants / Bonus:</strong> {selectedJob.benefits.otherGrants}
                    </div>
                    <div>
                      <strong>Medical:</strong> {selectedJob.benefits.medical}
                    </div>
                    <div>
                      <strong>Flights / Home Leave:</strong> {selectedJob.benefits.flightsHomeLeave}
                    </div>
                    <div>
                      <strong>Relocation &amp; Visa:</strong> {selectedJob.benefits.relocation} |{' '}
                      {selectedJob.benefits.visaSupport}
                    </div>
                    <div>
                      <strong>Tax Treatment &amp; Net Est.:</strong> {selectedJob.benefits.taxTreatment} &rarr;{' '}
                      <strong>{selectedJob.benefits.netEstimatedUSD}</strong>
                    </div>
                  </div>
                </div>

                <div className="card">
                  <h4 style={{ fontSize: 13.5, marginBottom: 6 }}>Eligibility, Gaps &amp; Strategy</h4>
                  <div style={{ fontSize: 13, display: 'grid', gap: 6 }}>
                    <div>
                      <strong>Expat Eligibility:</strong> {selectedJob.expatEligibility}
                    </div>
                    <div>
                      <strong>Visa Requirements:</strong> {selectedJob.visaRequirements}
                    </div>
                    <div>
                      <strong>Positioning &amp; Mitigation:</strong> {selectedJob.keyGapsAndMitigation}
                    </div>
                  </div>
                </div>

                {COMPANIES[selectedJob.companyId] && (
                  <div className="card">
                    <h4 style={{ fontSize: 13.5, marginBottom: 6 }}>
                      Company Intelligence: {COMPANIES[selectedJob.companyId].name}
                    </h4>
                    <div style={{ fontSize: 12.5, display: 'grid', gap: 5, color: '#334155' }}>
                      <div>
                        <strong>HQ:</strong> {COMPANIES[selectedJob.companyId].hq}
                      </div>
                      <div>
                        <strong>Major Projects:</strong> {COMPANIES[selectedJob.companyId].majorProjects}
                      </div>
                      <div>
                        <strong>Customers:</strong> {COMPANIES[selectedJob.companyId].mainCustomers}
                      </div>
                      <div>
                        <strong>Indian National Hiring:</strong>{' '}
                        {COMPANIES[selectedJob.companyId].recruitsIndianNationals}
                      </div>
                      <div>
                        <strong>Safety &amp; Stability:</strong> {COMPANIES[selectedJob.companyId].safetyStandards} •{' '}
                        {COMPANIES[selectedJob.companyId].reputationStability}
                      </div>
                      <div style={{ color: '#047857', fontWeight: 600 }}>
                        <CheckCircle2 size={13} style={{ verticalAlign: 'text-bottom', marginRight: 4 }} />
                        {COMPANIES[selectedJob.companyId].recruitmentLegitimacy}
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}

            {drawerSection === 'resume' && (
              <div>
                <div className="card" style={{ marginBottom: 12, background: '#f0fdf4', borderColor: '#bbf7d0' }}>
                  <strong style={{ fontSize: 13, color: '#065f46' }}>
                    Role-Matched Skills Integrated Into This Resume:
                  </strong>
                  <div className="chip-row" style={{ marginTop: 8 }}>
                    {getSkillBridgeForJob(selectedJob).bridgeSkills.map((sk) => (
                      <span key={sk} className="badge badge-A">
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
                  <button
                    className="btn btn-primary"
                    onClick={() =>
                      copyText(buildTailoredResumeText(selectedJob, contactInfo), `res-${selectedJob.id}`)
                    }
                  >
                    <Copy size={14} />
                    {copiedId === `res-${selectedJob.id}` ? 'Tailored Resume Copied!' : 'Copy Tailored Resume'}
                  </button>
                  <button className="btn" onClick={() => printTailoredResume(selectedJob)}>
                    <Printer size={14} /> Print / Save as PDF
                  </button>
                </div>

                <div className="cover-letter-box" style={{ fontSize: 12.2 }}>
                  {buildTailoredResumeText(selectedJob, contactInfo)}
                </div>
              </div>
            )}

            {drawerSection === 'cover' && (
              <div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 8,
                  }}
                >
                  <h4 style={{ fontSize: 14 }}>
                    Tailored Cover Letter (Pair with <code>{selectedJob.recommendedCV}</code>)
                  </h4>
                  <button
                    className="btn"
                    onClick={() =>
                      copyText(personalizeCoverLetter(selectedJob.coverLetter), `drawer-${selectedJob.id}`)
                    }
                  >
                    <Copy size={14} />
                    {copiedId === `drawer-${selectedJob.id}` ? 'Copied!' : 'Copy Letter'}
                  </button>
                </div>
                <div className="cover-letter-box">{personalizeCoverLetter(selectedJob.coverLetter)}</div>
              </div>
            )}

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', paddingBottom: 12 }}>
              <a
                href={selectedJob.postingUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-accent"
                style={{ textDecoration: 'none' }}
              >
                Open Official Channel ({selectedJob.officialChannel}) <ExternalLink size={14} />
              </a>
              {selectedJob.hrEmail && (
                <a
                  href={`mailto:${selectedJob.hrEmail}?subject=${encodeURIComponent(
                    `Application for ${selectedJob.designation} — Ashish Jitendra Ganatra`
                  )}&body=${encodeURIComponent(personalizeCoverLetter(selectedJob.coverLetter))}`}
                  className="btn"
                  style={{ textDecoration: 'none' }}
                >
                  <Mail size={14} /> Email {selectedJob.hrEmail}
                </a>
              )}
              <button
                className="btn btn-primary"
                onClick={() =>
                  updateJobTracking(
                    selectedJob.id,
                    { status: 'Approved — Ready to Submit' },
                    selectedJob.defaultStatus
                  )
                }
              >
                Mark Approved by Candidate
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="footer">
        <div
          className="container"
          style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}
        >
          <span>
            CareerPath International Portal • Prepared for Ashish Jitendra Ganatra • FX Baseline:{' '}
            {EXCHANGE_RATES_DEC_2026.asOfDate}
          </span>
          <span>
            Local Application Status persisted in browser • Submit only via verified official employer channels
          </span>
        </div>
      </footer>
    </div>
  );
}

export default App;
