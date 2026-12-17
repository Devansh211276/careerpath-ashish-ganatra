export const APPLICATION_STATUSES = [
  'Discovered',
  'Shortlisted',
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
  'Rejected',
  'Withdrawn',
  'Expired',
  'Submission Failed',
] as const;

export type DetailedApplicationStatus = (typeof APPLICATION_STATUSES)[number];

export type TimelineEventType =
  | 'Job discovered'
  | 'Job shortlisted'
  | 'Resume customized'
  | 'Application prepared'
  | 'Application approved'
  | 'Application submitted'
  | 'Confirmation received'
  | 'Recruiter contacted'
  | 'Interview scheduled'
  | 'Final decision'
  | 'Status updated'
  | 'Follow-up logged';

export interface TimelineEvent {
  id: string;
  type: TimelineEventType;
  timestamp: string; // ISO or readable YYYY-MM-DD HH:mm
  title: string;
  details: string;
  verified: boolean; // true = system/evidence verified, false = manual/unverified note
}

export interface DocumentVersionEntry {
  version: string;
  fileName: string;
  updatedAt: string;
  notes: string;
}

export interface StatusHistoryEntry {
  fromStatus: DetailedApplicationStatus | 'None';
  toStatus: DetailedApplicationStatus;
  changedAt: string;
  note: string;
  verified: boolean;
}

export interface QuestionnaireEntry {
  question: string;
  answer: string;
}

export interface ApplicationRecord {
  appId: string; // Unique ID e.g., APP-2026-001
  jobId: string; // Unique 1:1 link to JobOpportunity.id (prevents duplicate vacancy records)
  company: string;
  companyWebsite: string;
  country: string;
  market: 'India' | 'Africa';
  industry: string;
  companyOverview: string;
  location: string;
  designation: string;
  originalJobPostingUrl: string;
  jobDescription: string;
  advertisedSalaryOriginal: string;
  salaryDisclosed: boolean;
  baseMonthlyUSD: number;
  allowancesMonthlyUSD: number;
  totalMonthlyUSD: number;
  allowancesDetail: string;
  employmentType: string;
  applicationDeadline: string;

  // Submission info
  submissionDate: string; // '' if not yet submitted
  applicationMethod: string;
  officialApplicationUrl: string;
  referenceNumber: string;
  confirmationEvidence: string; // email text/ref or screenshot description
  confirmationScreenshotDataUrl?: string;
  submissionVerified: boolean;

  // Documents submitted
  resumeVersion: string;
  cvVersion: string;
  coverLetterSubmitted: string;
  supportingDocuments: string[];
  documentVersionHistory: DocumentVersionEntry[];
  questionnaireAnswers: QuestionnaireEntry[];

  // Follow-up info
  lastCommunicationDate: string;
  recruiterContact: string;
  responseReceived: boolean;
  interviewDate: string;
  interviewDetails: string;
  nextFollowUpDate: string;
  notesAndRemarks: string;

  // Status & audit
  status: DetailedApplicationStatus;
  statusHistory: StatusHistoryEntry[];
  timeline: TimelineEvent[];
  discoveredAt: string;
  lastUpdatedAt: string;
}
