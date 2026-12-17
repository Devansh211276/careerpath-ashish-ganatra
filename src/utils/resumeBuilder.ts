import { CANDIDATE_PROFILE, type JobOpportunity } from '../data/careerData';

export interface LocalContactInfo {
  phone: string;
  email: string;
}

const ROLE_SKILL_BRIDGES: Record<string, { headline: string; bridgeSkills: string[]; focusSummary: string }> = {
  'drc-kamoa-wh-supt': {
    headline: 'Superintendent – Mining Warehouse, Storehouse & Inventory Control (DRC Copperbelt)',
    bridgeSkills: [
      'Critical Mining Spares & Electrical Consumables',
      'Kamoa/Kolwezi Local Procurement & Container Unloading',
      'Cross-ERP Readiness (Oracle E-Biz / MS NAV -> SAP MM/EWM)',
      'Physical Cycle Counts & Zero-Discrepancy Audits',
      'GIIP / HSE / LOTO Warehouse Security & Safety SOPs',
      'EPM Digital Supply Chain & Ledger Traceability',
    ],
    focusSummary:
      '7+ years on the ground in Kolwezi & Lubumbashi directing mining engineering and civil project warehouses, import container unloading, critical spares, and ERP-reconciled storehouse accountability.',
  },
  'zambia-fqm-scm': {
    headline: 'Supply Chain & Procurement Manager — Copperbelt Mining & Cross-Border Logistics',
    bridgeSkills: [
      'Strategic Sourcing & Commercial Negotiation',
      'SADC / Zambia-DRC Corridor & Customs Logistics',
      'ABC Vendor Classification & Supplier Evaluation',
      'Heavy Machinery, DTH Drilling & Diesel Engine Spares',
      'Cross-ERP Fluency (Oracle E-Biz / MS NAV / Odoo)',
      'Cost Analysis, Cost Control & KPI Reporting',
    ],
    focusSummary:
      '26+ years spanning Copperbelt mining supply chains (Lubumbashi/Kolwezi), multi-branch East Africa machinery imports, and Indian heavy engineering PPIC/procurement leadership.',
  },
  'drc-glencore-kcc': {
    headline: 'Warehouse, Inventory & Supply Chain Contracts Manager (Kolwezi Copper/Cobalt)',
    bridgeSkills: [
      'Kolwezi Branch Procurement & Site Store Distribution',
      'Contract & PO-Based Dispatch Governance',
      'Hazardous / Electrical & Mechanical Consumables Control',
      'SafeWork-Aligned Warehouse Safety & Security Protocols',
      'Operational Ledger Traceability & Stock Audits',
      'English & Swahili Cross-Functional Team Leadership',
    ],
    focusSummary:
      'Experienced Kolwezi/Lubumbashi storehouse and supply chain manager overseeing import containers, physical-to-ERP stock reconciliations, and strict safety/security compliance.',
  },
  'drc-epiroc-kolwezi': {
    headline: 'Import & Export Logistics / Heavy Mining Equipment Spares Manager (Kolwezi)',
    bridgeSkills: [
      'DTH Drilling Equipment, Diesel Engines & Electric Motors',
      'India-to-DRC Export Container & Customs Coordination',
      'Kolwezi Import Container Unloading & Site Receipt',
      'Aftermarket Critical Spares Inventory Tracking',
      'Purchase / Work-Under-Processing Control',
      'Oracle E-Biz, MS Dynamics NAV & Tally ERP 9.2',
    ],
    focusSummary:
      'Direct hands-on experience managing Kolwezi import container clearing, India-to-DRC export scheduling (EPM), and heavy drilling/diesel machinery spare parts inventories.',
  },
  'tz-tembo-wh': {
    headline: 'Mining & Industrial Warehouse Manager (Chemicals, Tools & Spares — Tanzania)',
    bridgeSkills: [
      'Swahili & English Bilingual Warehouse Leadership',
      'Port-to-Site Logistics & Container Unloading',
      'FIFO/FEFO Chemical, Tool & Heavy Spares Control',
      'Stock Audits, Layout Optimization & Loss Prevention',
      'ISO Documentation & Workplace HSE Compliance',
      'Cross-ERP Inventory Control (MS NAV / Oracle / Tally)',
    ],
    focusSummary:
      '11+ years combined Africa warehouse leadership across DRC and East Africa with conversational Swahili, strict FIFO/FEFO chemical & spares governance, and port-corridor dispatch expertise.',
  },
  'zm-precision-kitwe': {
    headline: 'Warehouse & Cross-Border Copperbelt Logistics Manager (Kitwe / Zambia)',
    bridgeSkills: [
      'Copperbelt Cross-Border Reverse Logistics & Customs',
      'Factory Release, Freight & Warehouse Receipt Tracking',
      'Heavy Mining Equipment & Spare Parts Inventory',
      'Physical-to-ERP Reconciliation & KPI Reporting',
      'Vendor Evaluation & Commercial Negotiation',
      'HSE & Equipment Inspection Work Orders',
    ],
    focusSummary:
      '7 years directing DRC Copperbelt warehouse receipt, container unloading, and cross-border dispatch adjacent to Zambia, paired with 4 years East Africa branch & spares logistics.',
  },
  'za-orica-wh': {
    headline: 'Regional Warehouse & Distribution Operations Manager (Africa Supply Chain)',
    bridgeSkills: [
      'Multi-Country Africa Distribution Network Leadership',
      'High-Compliance Security & Safety (SHES/HSE) SOPs',
      'Cross-Border Import/Export & Container Planning',
      'Inventory Integrity, Cycle Counts & Audit Controls',
      'Multi-Branch Accountability (5 Regional Branches)',
      'Strategic Carrier & Vendor Management',
    ],
    focusSummary:
      '11+ years leading multi-country African warehousing and cross-border import distribution across DRC, Uganda, and South Sudan alongside 15 years in Indian industrial PPIC.',
  },
  'ug-kampala-mfg': {
    headline: 'Warehouse & Distribution Manager — Manufacturing & Heavy Imports (Kampala, Uganda)',
    bridgeSkills: [
      '4 Years Prior Kampala HQ & Multi-Branch Leadership',
      'Lister Petter Diesel, Machinery & FMCG SKU Control',
      'UK / China / India Import Container Planning',
      'Tally ERP 9.2 Inventory & Microsoft Dynamics NAV',
      'English & Swahili Team Management',
      'FIFO/FEFO Compliance & Fabrication Workshop Support',
    ],
    focusSummary:
      'Proven Kampala Branch & Warehouse Manager (Agricol Boutique Ltd., 2005–2009) returning with 7 additional years of senior DRC mining & civil supply chain leadership.',
  },
  'in-ril-blr': {
    headline: 'Enterprise Warehouse Manager — Fulfillment, OMS/WMS & 3PL Operations',
    bridgeSkills: [
      'High-Volume Multi-Site Fulfillment & Dispatch',
      'Cross-ERP & WMS/OMS Governance (Oracle/NAV -> SAP)',
      '3PL Coordination, SLA & KPI Reporting',
      'FIFO/FEFO, ABC Analysis & Shrinkage Control',
      'SOP Enforcement & Workforce Productivity',
      'Vendor Evaluation & Cost Optimization',
    ],
    focusSummary:
      '26+ years scaling warehouse layouts, physical-to-ERP stock reconciliations, and high-accountability distribution operations across India and Africa.',
  },
  'in-maersk-ggn': {
    headline: 'Warehouse & Contract Logistics Manager — Container & EXIM Operations',
    bridgeSkills: [
      'End-to-End Export/Import Container Staging & Unloading',
      'EPM Dispatch Tracking & PO-Based Material Flow',
      'Multi-Client Warehouse Safety (HSSE) & Labor SOPs',
      'Cycle Counts, Inventory Accuracy & MIS/KPI Reporting',
      'Cross-Border India–Africa Trade Corridor Experience',
      'Oracle E-Biz, MS Dynamics NAV, Odoo & Tally ERP',
    ],
    focusSummary:
      'Deep expertise coordinating India-to-Africa export container dispatches, warehouse receiving/inspection, and zero-discrepancy ERP inventory operations.',
  },
  'in-dmart-south': {
    headline: 'Regional Warehouse & Distribution Center Manager (FMCG & Retail)',
    bridgeSkills: [
      'Food & Non-Food FIFO/FEFO Warehouse Standards',
      'High-Throughput Inbound/Outbound Dispatch',
      'Daily SKU Accountability Across Multi-Branch Hubs',
      'Layout Optimization, Equipment Inspection & Safety',
      'Team Leadership & Manpower Scheduling',
      'ERP Stock Reconciliation & Shrinkage Prevention',
    ],
    focusSummary:
      'Managed high-turnover Food & Non-Food FIFO warehouses at Group Jambo SARL and 5-branch FMCG retail/wholesale hubs at Agricol Boutique Ltd.',
  },
  'in-hzl-udaipur': {
    headline: 'Materials & Stores Manager — Mining, Smelting & Heavy Engineering Operations',
    bridgeSkills: [
      'Underground/Surface Mining Spares & Consumables Stores',
      'Mechanical Engineering Diploma & Heavy Fabrication PPIC',
      'Electrical Consumables, DTH Drilling & Diesel Spares',
      'Third-Party Inspection (TPI), Calibration & ISO Docs',
      'Strategic Sourcing, ABC Vendor Rating & Cost Control',
      'Cross-ERP Readiness (Oracle E-Biz / MS NAV -> SAP MM)',
    ],
    focusSummary:
      'Unique combination of 7 years DRC mining storehouse management and 15 years Indian heavy engineering PPIC (nuclear/defence/concrete equipment), based near Vadodara/Udaipur.',
  },
  'in-20microns-udaipur': {
    headline: 'Senior Manager – Sourcing, Purchase & Mineral Supply Chain',
    bridgeSkills: [
      'Mining & Mineral Sector Procurement & Sourcing',
      'ABC Vendor Classification & Vendor Training',
      'Commercial Negotiation, Market Intelligence & Cost Control',
      'Bulk Raw Material & Spare Parts Inventory Planning',
      'Gujarat (Vadodara) & Rajasthan (Udaipur) Corridor Familiarity',
      'Export/Import Logistics & ERP Work-Order Processing',
    ],
    focusSummary:
      'Vadodara-based Mechanical Engineer with 26 years in strategic buying, vendor database governance, and mining supply chain management across India and the DRC.',
  },
  'in-ipl-vadodara': {
    headline: 'Plant Store Manager — GRN, FEFO Inventory & Manufacturing Stores (Vadodara)',
    bridgeSkills: [
      'Vadodara Local Base (Zero Relocation / Immediate Stability)',
      'GRN Compliance, Binning & Raw/Packing Material Control',
      'FEFO/FIFO Expiry & Batch Traceability Standards',
      'ISO Documentation, Calibration & QC Coordination',
      'Cross-ERP Fluency (Oracle E-Biz / Tally / Odoo -> SAP)',
      'Purchase/Work-Under-Processing & Cycle Count Audits',
    ],
    focusSummary:
      '26 years managing plant stores, QC inspection coordination, ISO documentation, and FIFO/FEFO inventory integrity, backed by Vadodara engineering roots.',
  },
  'in-solex-vadodara': {
    headline: 'Manager – Stores & Factory Inventory Operations (Vadodara / Gujarat)',
    bridgeSkills: [
      'Electrical Consumables, Mechanical & Production Stores',
      'Material Receipt, Inspection, Preservation & Issuance',
      'FIFO/LIFO Inventory Governance & Stock Auditing',
      'Cross-Functional Production, Quality & Purchase Sync',
      'ERP Transactions (Oracle E-Biz / MS NAV / Odoo / Tally)',
      'Vadodara Industrial Corridor Permanent Resident',
    ],
    focusSummary:
      'Extensive experience handling electrical consumables, production kitting, and ISO-compliant engineering stores in Vadodara and international EPCM operations.',
  },
  'in-ir-ahmedabad': {
    headline: 'Material Project Manager — Lean MRP, Compressors & Heavy Machinery (Gujarat)',
    bridgeSkills: [
      'Diploma Mechanical Engineering + Heavy Machinery Spares',
      'PPIC, MRP & Purchase/Work-Under-Processing Control',
      'Diesel Engines, Electric Motors & Industrial Equipment',
      'Inventory Turnover Optimization & Dead-Stock Reduction',
      'ISO 9001, Calibration Records & TPI Coordination',
      'ABC Vendor Development & Strategic Cost Control',
    ],
    focusSummary:
      '15 years in Gujarat heavy engineering PPIC/materials management (pressure vessels, concrete machinery) plus 11 years leading international machinery & mining supply chains.',
  },
};

export function getSkillBridgeForJob(job: JobOpportunity) {
  return (
    ROLE_SKILL_BRIDGES[job.id] || {
      headline: `${job.designation} — ${job.sector}`,
      bridgeSkills: CANDIDATE_PROFILE.erpStack.slice(0, 6),
      focusSummary:
        '26+ years of international warehouse, storehouse, materials, procurement, and supply chain leadership across DRC, Uganda, and India.',
    }
  );
}

export function buildTailoredResumeText(
  job: JobOpportunity,
  contact: LocalContactInfo
): string {
  const bridge = getSkillBridgeForJob(job);
  const phone = contact.phone.trim() || '[Candidate Phone: +243 ...]';
  const email = contact.email.trim() || '[Candidate Email: ...]';

  return `ASHISH JITENDRA GANATRA
${bridge.headline}
Target Role: ${job.designation} | ${job.company} (${job.city}, ${job.country})
Base: Lubumbashi, DRC & Vadodara, Gujarat, India | Phone: ${phone} | Email: ${email}
Languages: ${CANDIDATE_PROFILE.languages.join(' | ')}

========================================================================
EXECUTIVE SUMMARY
========================================================================
${bridge.focusSummary}
Experienced across end-to-end storehouse administration, strategic sourcing, vendor evaluation, purchase/work-under-processing control, import/export container dispatch, and operational ERP ledger traceability (Microsoft Dynamics NAV, Oracle E-Business Suite, Odoo, Tactive, Tally ERP 9.2).

========================================================================
KEY ROLE-MATCHED COMPETENCIES (INTEGRATED FROM CAREER RECORD)
========================================================================
• ${bridge.bridgeSkills.join('\n• ')}
• Inventory & Material Tracking | Physical Cycle Counts | FIFO/FEFO | ABC Analysis
• Commercial Negotiation | Cost Analysis & Cost Control | KPI Reporting | ISO & HSE Compliance

========================================================================
PROFESSIONAL EXPERIENCE
========================================================================
MINING ENGINEERING SERVICES (MES) — Lubumbashi & Kolwezi, DRC | India Office
Supply-Chain Manager & Procurement / Warehouse & Inventory Manager
(India Office: Nov 2018 – Nov 2019 | Lubumbashi & Kolwezi, DRC: Dec 2019 – Oct 2026 / Present)
• Manage mining engineering and civil construction project storehouses covering heavy equipment, DTH/mechanical spares, and electrical consumables.
• Coordinate EPM export container updates from India Warehouse to Congo DRC Warehouse and manage purchase-order-based material dispatch to remote site stores.
• Handle Kolwezi branch local procurement, import container unloading, receipt inspection, and site distribution.
• Reconcile physical counts against ERP/data storage systems; enforce warehouse layout planning, equipment inspections, KPI reporting, and operational/personnel SOPs.

GROUP JAMBO SARL — DRC | Warehouse Manager & Inventory Controller (May 2017 – Jul 2018)
• Managed Food & Non-Food warehousing per FIFO standards, security protocols, cycle-count reconciliation, layout redesigns, and equipment maintenance work orders.

SHIVAM CONCRETE TECHNOLOGY & CONSULTANCY PVT. LTD. — India
Asst. Manager – P&M, Purchase Planning (PPIC) & Logistics (Jul 2014 – Mar 2017)
• Directed project purchasing, corrective-action reporting, incoming/in-process/final QC coordination, calibration records, ISO documentation, and third-party inspection (TPI).

COLUMBIA PAKONA ENGINEERING PVT. LTD. — Vadodara, India
Sr. Engineer – Purchase (PPIC) (Apr 2012 – Jun 2014)
• Managed concrete-block machinery procurement, ABC vendor classification, vendor training, ERP work-order processing, strategic buying, and workplace HSE.

VIVIDH HI FAB PVT. LTD. — Vadodara, India | Planning Sr. Engineer (Production) (Dec 2009 – Mar 2012)
• Planned production and QA/ISO/TPI documentation for heat exchangers & pressure vessels serving Nuclear, Space, Defence, Railway, Dairy, Food & Pharma clients.

AGRICOL BOUTIQUE LTD. — Kampala, Uganda (East Africa) | Branch Manager (Oct 2005 – Nov 2009)
• Directed Kampala HQ and Lira, Mbale, Gulu, and Juba branches; planned UK/China/India machinery & spares container imports (Lister Petter diesel, DTH drilling, electric motors, FMCG) using Microsoft ERP & Tally ERP 9.2.

JAY BHARAT YOGANAND INDUSTRIES — India | Sr. Engineer Production & QC (Oct 2000 – Sep 2005)
• Managed production, quality control, Swiss Surer machinery maintenance, manpower, and plant PPIC/logistics setup.

========================================================================
ACADEMIC & TECHNICAL CREDENTIALS
========================================================================
• Diploma in Mechanical Engineering (D L Mode) — TEB Gujarat (Oct 2001, 59.47%, Second Class)
• AutoCAD 2000 Certificate Course (2001) | S.S.C. — Gujarat Board (Mar 1992, 60.00%)
• Systems: ${CANDIDATE_PROFILE.erpStack.join(', ')}`;
}
