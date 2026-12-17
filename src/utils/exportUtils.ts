import { EXCHANGE_RATES_DEC_2026 } from '../data/careerData';
import type { ApplicationRecord } from '../types/applications';

function escapeCsvCell(val: string | number | boolean): string {
  const s = String(val ?? '');
  if (/[",\n\r]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

function escapeHtml(val: string): string {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function exportApplicationsCSV(records: ApplicationRecord[]) {
  const headers = [
    'Application ID',
    'Company',
    'Position',
    'Location',
    'Country',
    'Market',
    'Advertised Salary (Original)',
    'Estimated/Disclosed Total (USD/mo)',
    'Estimated/Disclosed Total (INR/mo @ 92.30)',
    'Salary Disclosed?',
    'Submission Date',
    'Application Status',
    'Reference Number',
    'Submission Verified?',
    'Resume Version',
    'Next Follow-Up Date',
    'Official URL',
  ];

  const rows = records.map((r) => [
    r.appId,
    r.company,
    r.designation,
    r.location,
    r.country,
    r.market,
    r.advertisedSalaryOriginal,
    r.totalMonthlyUSD,
    Math.round(r.totalMonthlyUSD * EXCHANGE_RATES_DEC_2026.ratesPerUSD.INR),
    r.salaryDisclosed ? 'Disclosed' : 'Estimated Benchmark (Unverified)',
    r.submissionDate || 'Not Yet Submitted',
    r.status,
    r.referenceNumber || 'N/A',
    r.submissionVerified ? 'Verified' : 'Unverified / Pending',
    r.resumeVersion,
    r.nextFollowUpDate || 'Not Set',
    r.officialApplicationUrl,
  ]);

  const csvContent =
    '\uFEFF' +
    [headers.map(escapeCsvCell).join(','), ...rows.map((row) => row.map(escapeCsvCell).join(','))].join(
      '\r\n'
    );

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Ashish_Ganatra_My_Applications_${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export function exportApplicationsExcel(records: ApplicationRecord[]) {
  const rowsHtml = records
    .map(
      (r) => `
      <tr>
        <td>${escapeHtml(r.appId)}</td>
        <td>${escapeHtml(r.company)}</td>
        <td>${escapeHtml(r.designation)}</td>
        <td>${escapeHtml(r.location)}</td>
        <td>${escapeHtml(r.country)}</td>
        <td>${escapeHtml(r.advertisedSalaryOriginal)}</td>
        <td>$${r.totalMonthlyUSD.toLocaleString()}/mo</td>
        <td>${escapeHtml(r.submissionDate || 'Not Yet Submitted')}</td>
        <td>${escapeHtml(r.status)}</td>
        <td>${escapeHtml(r.referenceNumber || 'N/A')}</td>
        <td>${escapeHtml(r.resumeVersion)}</td>
        <td>${escapeHtml(r.nextFollowUpDate || '')}</td>
      </tr>`
    )
    .join('');

  const workbookHtml = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
<head><meta charset="utf-8" /></head>
<body>
  <table border="1">
    <thead>
      <tr style="background:#0f172a;color:#ffffff;font-weight:bold;">
        <th>Application ID</th>
        <th>Company</th>
        <th>Position</th>
        <th>Location</th>
        <th>Country</th>
        <th>Advertised Salary</th>
        <th>Normalized USD/mo</th>
        <th>Submission Date</th>
        <th>Application Status</th>
        <th>Reference Number</th>
        <th>Resume Version</th>
        <th>Next Follow-Up</th>
      </tr>
    </thead>
    <tbody>${rowsHtml}</tbody>
  </table>
</body>
</html>`;

  const blob = new Blob(['\uFEFF' + workbookHtml], {
    type: 'application/vnd.ms-excel;charset=utf-8;',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Ashish_Ganatra_My_Applications_${new Date().toISOString().slice(0, 10)}.xls`;
  a.click();
  URL.revokeObjectURL(url);
}

export function exportApplicationsPDF(records: ApplicationRecord[]) {
  const win = window.open('', '_blank', 'width=1120,height=840');
  if (!win) return;

  const rowsHtml = records
    .map(
      (r) => `
      <tr>
        <td>${escapeHtml(r.appId)}</td>
        <td><strong>${escapeHtml(r.company)}</strong></td>
        <td>${escapeHtml(r.designation)}</td>
        <td>${escapeHtml(r.location)}, ${escapeHtml(r.country)}</td>
        <td>${escapeHtml(r.advertisedSalaryOriginal)}<br/><small>$${r.totalMonthlyUSD.toLocaleString()}/mo</small></td>
        <td>${escapeHtml(r.submissionDate || 'Not Submitted')}</td>
        <td>${escapeHtml(r.status)}</td>
        <td>${escapeHtml(r.referenceNumber || '—')}</td>
      </tr>`
    )
    .join('');

  win.document.write(`<!doctype html>
<html>
<head>
  <title>My Applications Report — Ashish Jitendra Ganatra</title>
  <style>
    @page { size: A4 landscape; margin: 12mm; }
    body { font-family: 'Segoe UI', Arial, sans-serif; color: #0f172a; margin: 16px; font-size: 9.5pt; }
    h1 { font-size: 16pt; margin: 0 0 4px 0; }
    .meta { font-size: 9pt; color: #475569; margin-bottom: 12px; }
    .toolbar { margin-bottom: 12px; padding-bottom: 8px; border-bottom: 1px solid #cbd5e1; display: flex; justify-content: space-between; align-items: center; }
    table { width: 100%; border-collapse: collapse; }
    th, td { border: 1px solid #cbd5e1; padding: 6px 8px; text-align: left; vertical-align: top; }
    th { background: #0f172a; color: #ffffff; font-size: 8.5pt; text-transform: uppercase; }
    tr:nth-child(even) { background: #f8fafc; }
    @media print { .toolbar { display: none; } body { margin: 0; } }
  </style>
</head>
<body>
  <div class="toolbar">
    <span><strong>Application History Report (${records.length} Records)</strong> — Print or Save as PDF</span>
    <button onclick="window.print()">Print / Save as PDF</button>
  </div>
  <h1>CareerPath International — My Applications History</h1>
  <div class="meta">Candidate: Ashish Jitendra Ganatra | Generated: ${new Date().toLocaleString()} | FX Baseline: 1 USD = ₹${EXCHANGE_RATES_DEC_2026.ratesPerUSD.INR} (${EXCHANGE_RATES_DEC_2026.asOfDate})</div>
  <table>
    <thead>
      <tr>
        <th>App ID</th>
        <th>Company</th>
        <th>Position</th>
        <th>Location &amp; Country</th>
        <th>Salary / Benchmark</th>
        <th>Submitted On</th>
        <th>Current Status</th>
        <th>Ref No.</th>
      </tr>
    </thead>
    <tbody>${rowsHtml}</tbody>
  </table>
</body>
</html>`);
  win.document.close();
}
