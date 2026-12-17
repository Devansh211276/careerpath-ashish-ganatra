import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  Briefcase,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  ExternalLink,
  FileCheck2,
  Globe2,
  MapPin,
  Plane,
  Search,
  ShieldCheck,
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

type MainTab =
  | 'opportunities'
  | 'salary'
  | 'visa'
  | 'companies'
  | 'applications'
  | 'audit';

type MarketQuickFilter = 'ALL' | 'INDIA' | 'AFRICA' | 'DRC' | 'EXPAT';

interface SavedApplicationState {
  status: ApplicationStatus;
  referenceId: string;
  notes: string;
  updatedAt: string;
}

const STORAGE_KEY = 'careerpath_ashish_ganatra_v1';

export function App() {
  const [activeTab, setActiveTab] = useState<MainTab>('opportunities');
  const [quickFilter, setQuickFilter] = useState<MarketQuickFilter>('ALL');
  const [classFilter, setClassFilter] = useState<'ALL' | BenchmarkClass>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedJob, setSelectedJob] = useState<JobOpportunity | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [appTracker, setAppTracker] = useState<Record<string, SavedApplicationState>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appTracker));
    } catch {
      // Ignore storage quota issues
    }
  }, [appTracker]);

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
  };

  const filteredJobs = useMemo(() => {
    return JOB_OPPORTUNITIES.filter((job) => {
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

  const stats = useMemo(() => {
    const total = JOB_OPPORTUNITIES.length;
    const africa = JOB_OPPORTUNITIES.filter((j) => j.market === 'Africa').length;
    const india = JOB_OPPORTUNITIES.filter((j) => j.market === 'India').length;
    const drc = JOB_OPPORTUNITIES.filter((j) => j.isDRC).length;
    const classAB = JOB_OPPORTUNITIES.filter(
      (j) => j.benchmarkClass === 'A' || j.benchmarkClass === 'B'
    ).length;
    const submitted = JOB_OPPORTUNITIES.filter(
      (j) => getJobStatus(j) === 'Submitted' || getJobStatus(j) === 'Interview Stage'
    ).length;
    return { total, africa, india, drc, classAB, submitted };
  }, [appTracker]);

  const copyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const statusBadgeClass = (status: ApplicationStatus) => {
    if (status === 'Submitted' || status === 'Interview Stage') return 'badge-status-submitted';
    if (status === 'Approved — Ready to Submit') return 'badge-status-approved';
    return 'badge-status-ready';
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
              <div className="label">Previous DRC Compensation Benchmark (MES)</div>
              <div className="value">$3,200 / mo ($38,400 / yr)</div>
              <div className="sub">
                $2,700 Base + $500 Non-Guaranteed Grant • ≈ ₹35.44 LPA @ ₹{EXCHANGE_RATES_DEC_2026.ratesPerUSD.INR}/USD ({EXCHANGE_RATES_DEC_2026.asOfDate})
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
              <div className="kpi-label">Submitted (Awaiting Approval to Apply)</div>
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
            <Briefcase size={16} /> All Jobs & Comparison Matrix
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
            <ClipboardCheck size={16} /> Application Tracking & Cover Letters
          </button>
          <button
            className={`nav-btn ${activeTab === 'audit' ? 'active' : ''}`}
            onClick={() => setActiveTab('audit')}
          >
            <FileCheck2 size={16} /> Document Verification & Positioning
          </button>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <main className="main-content">
        <div className="container">
          <div className="notice-banner">
            <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <strong>Authorization & Accuracy Notice:</strong> Per application governance rules,{' '}
              <strong>no external applications have been auto-submitted without candidate approval</strong>. Every
              opening below is verified with its official portal link, tailored CV variant, and customized cover letter
              ready in <em>Pending Approval — Packet Ready</em> status. Note: Personal phone, DOB, and street address
              are omitted from this public web view for privacy (included in local CV packets).
            </div>
          </div>

          {/* TAB 1: OPPORTUNITIES & COMPARISON MATRIX */}
          {activeTab === 'opportunities' && (
            <>
              <div className="filter-panel">
                <div className="chip-row">
                  <span style={{ fontSize: 12, fontWeight: 700, color: '#475569' }}>QUICK VIEWS:</span>
                  {(
                    [
                      ['ALL', `All Markets (${JOB_OPPORTUNITIES.length})`],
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
                          <tr key={job.id} onClick={() => setSelectedJob(job)}>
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
                                Click to inspect &rarr;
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
                        onClick={() => setSelectedJob(job)}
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
                    Gmail/Yahoo "offer letters".
                  </li>
                  <li>
                    <strong>Never Travel on Tourist Visas to Work:</strong> In the DRC, Zambia, Tanzania, and Uganda,
                    working on a visitor visa is illegal; insist on employer-sponsored <em>Autorisation de Travail</em>{' '}
                    / Employment Permit approval before mobilizing.
                  </li>
                  <li>
                    <strong>Document Preparation Checklist:</strong> Keep Apostilled/Notarized TEB Diploma & SSC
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
                      <strong>Operations & Projects:</strong> {comp.majorProjects} — {comp.miningIndustrialOps}
                    </div>
                    <div>
                      <strong>Customers:</strong> {comp.mainCustomers}
                    </div>
                    <div>
                      <strong>India & Africa Footprint:</strong> {comp.indiaAfricaPresence}
                    </div>
                    <div>
                      <strong>Expat & Indian Hiring:</strong> {comp.hiresExpatriates} |{' '}
                      <em>Indian Nationals:</em> {comp.recruitsIndianNationals}
                    </div>
                    <div>
                      <strong>Housing & Conditions:</strong> {comp.accommodationRelocation} ({comp.workplaceConditions})
                    </div>
                    <div>
                      <strong>Safety & Stability:</strong> {comp.safetyStandards} • {comp.reputationStability}
                    </div>
                    <div style={{ color: '#047857', fontWeight: 600 }}>
                      <strong>Legitimacy Check:</strong> {comp.recruitmentLegitimacy}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 5: APPLICATION TRACKING & PACKETS */}
          {activeTab === 'applications' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="card">
                <h2 className="section-title">Application Approval Queue & Status Tracker</h2>
                <p className="section-sub">
                  Review each verified job packet, approve for submission, open the official career portal, copy the
                  tailored cover letter, and record your confirmation reference ID. Changes save automatically in this
                  browser.
                </p>
              </div>

              {JOB_OPPORTUNITIES.map((job) => {
                const status = getJobStatus(job);
                const saved = appTracker[job.id];
                return (
                  <div className="card" key={job.id}>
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
                        <div style={{ fontSize: 12.5, color: '#64748b' }}>
                          {job.city}, {job.stateOrProvince} • Tailored CV: <code>{job.recommendedCV}</code>
                        </div>
                      </div>

                      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                        <a
                          href={job.postingUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-accent"
                          style={{ textDecoration: 'none' }}
                        >
                          Official Portal <ExternalLink size={14} />
                        </a>
                        <button
                          className="btn"
                          onClick={() => copyText(job.coverLetter, `cl-${job.id}`)}
                        >
                          <Copy size={14} />
                          {copiedId === `cl-${job.id}` ? 'Cover Letter Copied!' : 'Copy Cover Letter'}
                        </button>
                        <button className="btn btn-primary" onClick={() => setSelectedJob(job)}>
                          Full Intelligence Packet
                        </button>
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
                <h2 className="section-title">Document Verification & Positioning Audit</h2>
                <p className="section-sub">
                  Cross-check of uploaded resumes & academic certificates against international positioning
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
                <h2 className="section-title">Skill Transferability & Functional Positioning</h2>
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
                <h2 className="section-title">Verified Credentials & ERP Stack</h2>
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
                    <h4 style={{ fontSize: 14, marginBottom: 8 }}>ERP & Operational Traceability Systems</h4>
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
                      <em>supply-chain & storehouse operations governance</em>, never misrepresented as blockchain
                      software engineering.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* JOB INTELLIGENCE DRAWER */}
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

            <div className="card" style={{ background: '#f8fafc' }}>
              <h4 style={{ fontSize: 13.5, marginBottom: 8 }}>Total Compensation & Benefits Breakdown</h4>
              <div style={{ fontSize: 13, display: 'grid', gap: 6 }}>
                <div>
                  <strong>Posted / Local Range:</strong> {selectedJob.salaryOriginalLabel}
                </div>
                <div>
                  <strong>USD Monthly Estimate:</strong> ${selectedJob.baseMonthlyUSD.toLocaleString()} base + $
                  {selectedJob.allowancesMonthlyUSD.toLocaleString()} allowances ={' '}
                  <strong>
                    ${selectedJob.totalMonthlyUSD.toLocaleString()}/mo (${selectedJob.annualTotalUSD.toLocaleString()}
                    /yr)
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
                  <strong>Relocation & Visa:</strong> {selectedJob.benefits.relocation} |{' '}
                  {selectedJob.benefits.visaSupport}
                </div>
                <div>
                  <strong>Tax Treatment & Net Est.:</strong> {selectedJob.benefits.taxTreatment} &rarr;{' '}
                  <strong>{selectedJob.benefits.netEstimatedUSD}</strong>
                </div>
              </div>
            </div>

            <div className="card">
              <h4 style={{ fontSize: 13.5, marginBottom: 6 }}>Eligibility, Gaps & Strategy</h4>
              <div style={{ fontSize: 13, display: 'grid', gap: 6 }}>
                <div>
                  <strong>Expat Eligibility:</strong> {selectedJob.expatEligibility}
                </div>
                <div>
                  <strong>Visa Requirements:</strong> {selectedJob.visaRequirements}
                </div>
                <div>
                  <strong>Positioning & Mitigation:</strong> {selectedJob.keyGapsAndMitigation}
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
                    <strong>Safety & Stability:</strong> {COMPANIES[selectedJob.companyId].safetyStandards} •{' '}
                    {COMPANIES[selectedJob.companyId].reputationStability}
                  </div>
                  <div style={{ color: '#047857', fontWeight: 600 }}>
                    <CheckCircle2 size={13} style={{ verticalAlign: 'text-bottom', marginRight: 4 }} />
                    {COMPANIES[selectedJob.companyId].recruitmentLegitimacy}
                  </div>
                </div>
              </div>
            )}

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
                  onClick={() => copyText(selectedJob.coverLetter, `drawer-${selectedJob.id}`)}
                >
                  <Copy size={14} />
                  {copiedId === `drawer-${selectedJob.id}` ? 'Copied!' : 'Copy Letter'}
                </button>
              </div>
              <div className="cover-letter-box">{selectedJob.coverLetter}</div>
            </div>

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
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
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
