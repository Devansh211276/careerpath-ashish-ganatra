import {
  COMPANIES,
  JOB_OPPORTUNITIES,
  type JobOpportunity,
} from '../data/careerData';
import type {
  ApplicationRecord,
  DetailedApplicationStatus,
  TimelineEvent,
  TimelineEventType,
} from '../types/applications';

export const MY_APPLICATIONS_STORAGE_KEY = 'careerpath_my_applications_v2';
const LEGACY_STORAGE_KEY = 'careerpath_ashish_ganatra_v1';

const SUBMITTED_ONWARD_STATUSES: ReadonlySet<DetailedApplicationStatus> = new Set([
  'Submitted — Awaiting Confirmation',
  'Submitted — Verified',
  'Application Acknowledged',
  'Under Review',
  'Interview Scheduled',
  'Interview Completed',
  'Additional Information Requested',
  'Offer Received',
  'Rejected',
  'Withdrawn',
]);

export function isSubmittedOrBeyond(status: DetailedApplicationStatus): boolean {
  return SUBMITTED_ONWARD_STATUSES.has(status);
}

function nowTimestamp(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function deriveCompanyWebsite(job: JobOpportunity): string {
  try {
    const u = new URL(job.postingUrl);
    return `${u.protocol}//${u.hostname}`;
  } catch {
    return 'https://www.naukri.com';
  }
}

function deriveApplicationMethod(job: JobOpportunity): string {
  if (job.hrEmail) return `Direct Corporate HR Email (${job.hrEmail}) / Official Portal`;
  if (job.postingUrl.includes('myworkdayjobs.com')) return 'Workday ATS Candidate Portal';
  if (job.postingUrl.includes('kamoacopper.com')) return 'Kamoa Copper Candidate Portal';
  if (job.postingUrl.includes('dangote.com') || job.postingUrl.includes('pilship.com'))
    return 'SAP SuccessFactors Portal';
  if (job.postingUrl.includes('naukri.com')) return 'Naukri.com Verified Job Portal';
  if (job.postingUrl.includes('greatzambiajobs.com') || job.postingUrl.includes('greattanzaniajobs.com'))
    return 'Regional Job Board / Corporate Form';
  return job.officialChannel;
}

function extractDeadline(job: JobOpportunity): string {
  const m = job.experienceRequired.match(/(?:Deadline|Expires)[:\s]+([^)]+)/i);
  return m ? m[1].trim() : 'Rolling / Until Filled';
}

function mapLegacyStatus(oldStatus?: string): DetailedApplicationStatus {
  if (oldStatus === 'Approved — Ready to Submit') return 'Awaiting Approval';
  if (oldStatus === 'Submitted') return 'Submitted — Awaiting Confirmation';
  if (oldStatus === 'Interview Stage') return 'Interview Scheduled';
  if (oldStatus === 'Archived') return 'Withdrawn';
  return 'Awaiting Approval';
}

export function buildInitialApplicationRecord(
  job: JobOpportunity,
  index: number,
  legacyPatch?: { status?: string; referenceId?: string; notes?: string; updatedAt?: string }
): ApplicationRecord {
  const comp = COMPANIES[job.companyId];
  const appId = `APP-2026-${String(index + 1).padStart(3, '0')}`;
  const mappedStatus = mapLegacyStatus(legacyPatch?.status);
  const discoveredDate = '2026-12-17 11:15';

  const initialTimeline: TimelineEvent[] = [
    {
      id: `${appId}-evt-1`,
      type: 'Job discovered',
      timestamp: discoveredDate,
      title: 'Vacancy Verified & Indexed',
      details: `Identified ${job.designation} at ${job.company} (${job.city}, ${job.country}) via ${job.officialChannel}.`,
      verified: true,
    },
    {
      id: `${appId}-evt-2`,
      type: 'Job shortlisted',
      timestamp: '2026-12-17 11:30',
      title: 'Shortlisted for Candidate Profile',
      details: `Match Score ${job.matchScore}% • Benchmark Class ${job.benchmarkClass} ($${job.totalMonthlyUSD.toLocaleString()}/mo).`,
      verified: true,
    },
    {
      id: `${appId}-evt-3`,
      type: 'Resume customized',
      timestamp: '2026-12-17 12:00',
      title: 'ATS Resume & Skill Bridge Prepared',
      details: `Customized ${job.recommendedCV} with role-matched skills from verified MES, Uganda & India records.`,
      verified: true,
    },
    {
      id: `${appId}-evt-4`,
      type: 'Application prepared',
      timestamp: '2026-12-17 12:15',
      title: 'Application Packet Ready (Awaiting Approval)',
      details: 'Tailored cover letter, supporting certificates checklist, and official channel verified. Not yet submitted.',
      verified: true,
    },
  ];

  const ref = legacyPatch?.referenceId?.trim() || '';
  const isLegacySubmitted = mappedStatus === 'Submitted — Awaiting Confirmation' || mappedStatus === 'Interview Scheduled';

  return {
    appId,
    jobId: job.id,
    company: job.company,
    companyWebsite: deriveCompanyWebsite(job),
    country: job.country,
    market: job.market,
    industry: job.sector,
    companyOverview: comp
      ? `${comp.majorProjects}. ${comp.miningIndustrialOps} HQ: ${comp.hq}.`
      : `${job.sector} employer operating in ${job.city}, ${job.country}.`,
    location: `${job.city}, ${job.stateOrProvince}`,
    designation: job.designation,
    originalJobPostingUrl: job.postingUrl,
    jobDescription: `${job.sector} • Experience: ${job.experienceRequired}. Eligibility: ${job.expatEligibility}. Key Scope: ${job.keyGapsAndMitigation}`,
    advertisedSalaryOriginal: job.salaryOriginalLabel,
    salaryDisclosed: job.salaryDisclosed,
    baseMonthlyUSD: job.baseMonthlyUSD,
    allowancesMonthlyUSD: job.allowancesMonthlyUSD,
    totalMonthlyUSD: job.totalMonthlyUSD,
    allowancesDetail: `Housing: ${job.benefits.housing} | Food: ${job.benefits.food} | Transport: ${job.benefits.transport} | Other: ${job.benefits.otherGrants}`,
    employmentType: job.isExpat ? 'Full-Time / Expatriate Contract' : 'Full-Time Regular',
    applicationDeadline: extractDeadline(job),

    submissionDate: isLegacySubmitted ? legacyPatch?.updatedAt || '2026-12-17' : '',
    applicationMethod: deriveApplicationMethod(job),
    officialApplicationUrl: job.postingUrl,
    referenceNumber: ref,
    confirmationEvidence: ref ? `Legacy portal reference recorded: ${ref}` : '',
    submissionVerified: false,

    resumeVersion: `${job.recommendedCV.replace('.md', '.pdf')} (v2.0 – 17 Dec 2026)`,
    cvVersion: 'Supply-chain Manager & Procurement + Warehouse Manager Merged ATS v2.0',
    coverLetterSubmitted: job.coverLetter,
    supportingDocuments: [
      'Diploma in Mechanical Engineering (TEB Gujarat, Oct 2001 – 59.47%, Notarized)',
      'AutoCAD 2000 Certificate Course (2001)',
      'S.S.C. Certificate (Gujarat Board, Mar 1992 – 60.00%)',
      'Mining Engineering Services (MES) Experience Summary (2018–2026)',
    ],
    documentVersionHistory: [
      {
        version: 'v1.0',
        fileName: job.recommendedCV,
        updatedAt: '2026-12-17 11:40',
        notes: 'Initial role-matched CV generated from 3 uploaded PDFs.',
      },
      {
        version: 'v2.0',
        fileName: job.recommendedCV.replace('.md', '.pdf'),
        updatedAt: '2026-12-17 12:00',
        notes: 'Integrated remaining skills (Inventory & Material Tracking, WIP, DTH/Diesel/Electrical spares, Cost Control, TPI, ISO, HSE).',
      },
    ],
    questionnaireAnswers: [
      { question: 'Total Industrial & Supply Chain Experience', answer: '26+ Years (Oct 2000 – Present)' },
      { question: 'DRC / Africa Mining & Civil Stores Experience', answer: '7 Years DRC (MES, Lubumbashi/Kolwezi) + 4 Years Uganda (Agricol Boutique)' },
      { question: 'ERP & Inventory Systems', answer: 'Microsoft Dynamics NAV, Oracle E-Business Suite, Tally ERP 9.2, Odoo, Tactive' },
      { question: 'Languages Known', answer: 'English (Fluent), Hindi (Native), Gujarati (Native), Swahili (Conversational)' },
      { question: 'Compensation Benchmark (Previous DRC)', answer: '$2,700/mo Base + $500/mo Grant ($3,200/mo total); negotiable for Indian stability roles' },
    ],

    lastCommunicationDate: '',
    recruiterContact: job.hrEmail || 'Official Corporate Portal (No direct email published)',
    responseReceived: false,
    interviewDate: '',
    interviewDetails: '',
    nextFollowUpDate: '',
    notesAndRemarks: legacyPatch?.notes || '',

    status: mappedStatus,
    statusHistory: [
      {
        fromStatus: 'None',
        toStatus: mappedStatus,
        changedAt: discoveredDate,
        note: 'Initialized verified CareerPath vacancy record awaiting candidate submission approval.',
        verified: true,
      },
    ],
    timeline: initialTimeline,
    discoveredAt: discoveredDate,
    lastUpdatedAt: discoveredDate,
  };
}

export function loadApplicationsFromStorage(): ApplicationRecord[] {
  let saved: ApplicationRecord[] = [];
  try {
    const raw = localStorage.getItem(MY_APPLICATIONS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) saved = parsed;
    }
  } catch {
    saved = [];
  }

  let legacyMap: Record<string, { status?: string; referenceId?: string; notes?: string; updatedAt?: string }> = {};
  try {
    const legacyRaw = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (legacyRaw) legacyMap = JSON.parse(legacyRaw);
  } catch {
    legacyMap = {};
  }

  const byJobId = new Map<string, ApplicationRecord>();
  for (const rec of saved) {
    if (rec && rec.jobId && !byJobId.has(rec.jobId)) {
      byJobId.set(rec.jobId, rec);
    }
  }

  // Merge all verified JOB_OPPORTUNITIES without duplicating vacancies or overwriting saved history
  const merged: ApplicationRecord[] = [];
  JOB_OPPORTUNITIES.forEach((job, idx) => {
    const existing = byJobId.get(job.id);
    if (existing) {
      // Refresh live verified URL & metadata if unchanged, preserving all user status/history/notes
      merged.push({
        ...existing,
        officialApplicationUrl: job.postingUrl,
        originalJobPostingUrl: job.postingUrl,
        advertisedSalaryOriginal: job.salaryOriginalLabel,
        salaryDisclosed: job.salaryDisclosed,
      });
      byJobId.delete(job.id);
    } else {
      merged.push(buildInitialApplicationRecord(job, idx, legacyMap[job.id]));
    }
  });

  // Preserve any custom/submitted records added outside current JOB_OPPORTUNITIES so nothing submitted is ever lost
  for (const leftover of byJobId.values()) {
    merged.push(leftover);
  }

  return merged;
}

export function transitionApplicationStatus(
  record: ApplicationRecord,
  newStatus: DetailedApplicationStatus,
  options: {
    note?: string;
    referenceNumber?: string;
    confirmationEvidence?: string;
    submissionDate?: string;
    verified?: boolean;
  }
): ApplicationRecord {
  const ts = nowTimestamp();
  const hasEvidence = Boolean(
    (options.referenceNumber ?? record.referenceNumber).trim() ||
      (options.confirmationEvidence ?? record.confirmationEvidence).trim() ||
      record.confirmationScreenshotDataUrl
  );

  // Guard: Never mark Submitted — Verified without confirmation evidence
  const effectiveVerified =
    newStatus === 'Submitted — Verified' ? hasEvidence && Boolean(options.verified ?? true) : Boolean(options.verified);

  const eventTypeMap: Partial<Record<DetailedApplicationStatus, TimelineEventType>> = {
    'Shortlisted': 'Job shortlisted',
    'Application Prepared': 'Application prepared',
    'Awaiting Approval': 'Application approved',
    'Submitted — Awaiting Confirmation': 'Application submitted',
    'Submitted — Verified': 'Confirmation received',
    'Application Acknowledged': 'Confirmation received',
    'Interview Scheduled': 'Interview scheduled',
    'Offer Received': 'Final decision',
    'Rejected': 'Final decision',
    'Withdrawn': 'Final decision',
  };

  const nextSubmissionDate =
    options.submissionDate !== undefined
      ? options.submissionDate
      : isSubmittedOrBeyond(newStatus) && !record.submissionDate
      ? ts.slice(0, 10)
      : record.submissionDate;

  const newHistoryEntry = {
    fromStatus: record.status,
    toStatus: newStatus,
    changedAt: ts,
    note:
      options.note?.trim() ||
      `Status updated from "${record.status}" to "${newStatus}".`,
    verified: effectiveVerified,
  };

  const newTimelineEvent: TimelineEvent = {
    id: `${record.appId}-evt-${record.timeline.length + 1}`,
    type: eventTypeMap[newStatus] || 'Status updated',
    timestamp: ts,
    title: `Status: ${newStatus}`,
    details:
      options.note?.trim() ||
      (newStatus === 'Submitted — Verified' && !hasEvidence
        ? 'Marked Submitted — Verified manually (Warning: add confirmation ref/screenshot to verify).'
        : `Transitioned to ${newStatus}.`),
    verified: effectiveVerified,
  };

  return {
    ...record,
    status: newStatus,
    submissionDate: nextSubmissionDate,
    referenceNumber: options.referenceNumber !== undefined ? options.referenceNumber : record.referenceNumber,
    confirmationEvidence:
      options.confirmationEvidence !== undefined
        ? options.confirmationEvidence
        : record.confirmationEvidence,
    submissionVerified:
      newStatus === 'Submitted — Verified'
        ? hasEvidence
        : record.submissionVerified || (isSubmittedOrBeyond(newStatus) && hasEvidence),
    statusHistory: [...record.statusHistory, newHistoryEntry],
    timeline: [...record.timeline, newTimelineEvent],
    lastUpdatedAt: ts,
  };
}

export function computeDashboardStats(records: ApplicationRecord[]) {
  const count = (fn: (r: ApplicationRecord) => boolean) => records.filter(fn).length;

  return {
    totalDiscovered: records.length,
    totalShortlisted: count((r) => r.status !== 'Discovered' && r.status !== 'Expired'),
    totalPrepared: count((r) =>
      [
        'Application Prepared',
        'Awaiting Approval',
        'Submitted — Awaiting Confirmation',
        'Submitted — Verified',
        'Application Acknowledged',
        'Under Review',
        'Interview Scheduled',
        'Interview Completed',
        'Additional Information Requested',
        'Offer Received',
      ].includes(r.status)
    ),
    awaitingApproval: count((r) => r.status === 'Awaiting Approval'),
    submittedSuccess: count((r) =>
      [
        'Submitted — Awaiting Confirmation',
        'Submitted — Verified',
        'Application Acknowledged',
        'Under Review',
        'Interview Scheduled',
        'Interview Completed',
        'Additional Information Requested',
        'Offer Received',
      ].includes(r.status)
    ),
    acknowledged: count((r) => r.status === 'Application Acknowledged'),
    underReview: count((r) => r.status === 'Under Review' || r.status === 'Additional Information Requested'),
    interviewsScheduled: count(
      (r) => r.status === 'Interview Scheduled' || r.status === 'Interview Completed' || Boolean(r.interviewDate)
    ),
    rejected: count((r) => r.status === 'Rejected'),
    offersReceived: count((r) => r.status === 'Offer Received'),
    withdrawn: count((r) => r.status === 'Withdrawn'),
  };
}

export function createCustomApplicationRecord(
  existingRecords: ApplicationRecord[],
  input: {
    company: string;
    designation: string;
    country: string;
    market: 'India' | 'Africa';
    location: string;
    industry: string;
    advertisedSalaryOriginal: string;
    totalMonthlyUSD: number;
    salaryDisclosed: boolean;
    officialApplicationUrl: string;
    applicationDeadline: string;
    status: DetailedApplicationStatus;
    referenceNumber: string;
    notesAndRemarks: string;
  }
): { record?: ApplicationRecord; error?: string } {
  const normComp = input.company.trim().toLowerCase();
  const normDesig = input.designation.trim().toLowerCase();
  if (!normComp || !normDesig) {
    return { error: 'Company and Position are required.' };
  }
  const dup = existingRecords.find(
    (r) => r.company.toLowerCase() === normComp && r.designation.toLowerCase() === normDesig
  );
  if (dup) {
    return { error: `Duplicate vacancy prevented: ${dup.appId} already tracks ${dup.company} — ${dup.designation}.` };
  }

  const nextNum =
    existingRecords.reduce((max, r) => {
      const m = r.appId.match(/APP-2026-(\d+)/);
      return m ? Math.max(max, Number(m[1])) : max;
    }, existingRecords.length) + 1;
  const appId = `APP-2026-${String(nextNum).padStart(3, '0')}`;
  const ts = nowTimestamp();
  const isSub = isSubmittedOrBeyond(input.status);

  const record: ApplicationRecord = {
    appId,
    jobId: `custom-${Date.now()}`,
    company: input.company.trim(),
    companyWebsite: input.officialApplicationUrl.trim() || 'https://www.linkedin.com/jobs',
    country: input.country.trim() || (input.market === 'India' ? 'India' : 'DRC'),
    market: input.market,
    industry: input.industry.trim() || 'Industrial & Supply Chain',
    companyOverview: 'Custom vacancy added directly by candidate/family.',
    location: input.location.trim() || input.country.trim(),
    designation: input.designation.trim(),
    originalJobPostingUrl: input.officialApplicationUrl.trim() || '#',
    jobDescription: input.notesAndRemarks.trim() || 'Custom tracked opening.',
    advertisedSalaryOriginal: input.advertisedSalaryOriginal.trim() || 'Undisclosed',
    salaryDisclosed: input.salaryDisclosed,
    baseMonthlyUSD: Math.round(input.totalMonthlyUSD * 0.85),
    allowancesMonthlyUSD: Math.round(input.totalMonthlyUSD * 0.15),
    totalMonthlyUSD: input.totalMonthlyUSD || 0,
    allowancesDetail: 'Added via custom vacancy logger',
    employmentType: input.market === 'Africa' ? 'Expatriate / Regional Contract' : 'Full-Time Regular',
    applicationDeadline: input.applicationDeadline.trim() || 'Open',

    submissionDate: isSub ? ts.slice(0, 10) : '',
    applicationMethod: 'Manual Portal / Direct Submission',
    officialApplicationUrl: input.officialApplicationUrl.trim() || '#',
    referenceNumber: input.referenceNumber.trim(),
    confirmationEvidence: input.referenceNumber.trim() ? `Recorded Ref: ${input.referenceNumber.trim()}` : '',
    submissionVerified: Boolean(input.referenceNumber.trim() && isSub),

    resumeVersion: 'Custom Role-Tailored CV (v2.0)',
    cvVersion: 'Supply-chain Manager & Procurement + Warehouse Manager Merged ATS v2.0',
    coverLetterSubmitted: `Application for ${input.designation.trim()} at ${input.company.trim()} — Ashish Jitendra Ganatra (26+ Yrs India & Africa Supply Chain / Warehouse Leadership).`,
    supportingDocuments: [
      'Diploma in Mechanical Engineering (TEB Gujarat, Oct 2001 – 59.47%)',
      'MES DRC Experience Summary (2018–2026)',
    ],
    documentVersionHistory: [
      {
        version: 'v2.0',
        fileName: 'Merged_ATS_Resume_v2.pdf',
        updatedAt: ts,
        notes: 'Logged custom application.',
      },
    ],
    questionnaireAnswers: [],

    lastCommunicationDate: '',
    recruiterContact: '',
    responseReceived: false,
    interviewDate: '',
    interviewDetails: '',
    nextFollowUpDate: '',
    notesAndRemarks: input.notesAndRemarks.trim(),

    status: input.status,
    statusHistory: [
      {
        fromStatus: 'None',
        toStatus: input.status,
        changedAt: ts,
        note: 'Custom application record added.',
        verified: false,
      },
    ],
    timeline: [
      {
        id: `${appId}-evt-1`,
        type: 'Job discovered',
        timestamp: ts,
        title: `Logged Custom Opening (${input.status})`,
        details: `${input.designation.trim()} at ${input.company.trim()} (${input.country.trim()}).`,
        verified: false,
      },
    ],
    discoveredAt: ts,
    lastUpdatedAt: ts,
  };

  return { record };
}
