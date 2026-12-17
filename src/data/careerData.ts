export type MarketType = 'Africa' | 'India';
export type BenchmarkClass = 'A' | 'B' | 'C' | 'D';
export type ApplicationStatus =
  | 'Pending Approval — Packet Ready'
  | 'Approved — Ready to Submit'
  | 'Submitted'
  | 'Interview Stage'
  | 'Archived';

export interface BenefitBreakdown {
  housing: string;
  food: string;
  transport: string;
  otherGrants: string;
  medical: string;
  flightsHomeLeave: string;
  relocation: string;
  visaSupport: string;
  taxTreatment: string;
  netEstimatedUSD: string;
}

export interface CompanyIntelligence {
  name: string;
  hq: string;
  countriesOfOperation: string;
  majorProjects: string;
  miningIndustrialOps: string;
  mainCustomers: string;
  indiaAfricaPresence: string;
  hiresExpatriates: string;
  recruitsIndianNationals: string;
  accommodationRelocation: string;
  workplaceConditions: string;
  safetyStandards: string;
  reputationStability: string;
  recruitmentLegitimacy: string;
}

export interface JobOpportunity {
  id: string;
  market: MarketType;
  isDRC: boolean;
  isExpat: boolean;
  country: string;
  city: string;
  stateOrProvince: string;
  company: string;
  designation: string;
  sector: string;
  experienceRequired: string;
  currency: string;
  salaryDisclosed: boolean;
  salaryOriginalLabel: string;
  baseMonthlyUSD: number;
  allowancesMonthlyUSD: number;
  totalMonthlyUSD: number;
  annualTotalUSD: number;
  benchmarkClass: BenchmarkClass;
  benchmarkReason: string;
  expatEligibility: string;
  visaRequirements: string;
  relocationSupport: string;
  matchScore: number;
  keyGapsAndMitigation: string;
  postingUrl: string;
  officialChannel: string;
  hrEmail?: string;
  benefits: BenefitBreakdown;
  companyId: string;
  recommendedCV: string;
  coverLetter: string;
  defaultStatus: ApplicationStatus;
}

export const EXCHANGE_RATES_DEC_2026 = {
  asOfDate: '17 Dec 2026',
  note: 'Mid-market indicative FX rates verified Dec 2026; subject to bank conversion spreads.',
  ratesPerUSD: {
    USD: 1,
    INR: 92.3,
    ZAR: 17.55,
    ZMW: 21.69,
    TZS: 2698,
    KES: 130.3,
    UGX: 4333,
    GHS: 11.94,
    NGN: 1390,
    XAF: 612,
    EUR: 0.93,
  },
};

export const CANDIDATE_PROFILE = {
  name: 'Ashish Jitendra Ganatra',
  publicLocation: 'Lubumbashi / Kolwezi, DRC & Vadodara, Gujarat, India',
  headline: 'International Storehouse, Warehouse, Inventory & Supply Chain Operations Manager',
  experienceYears: '26+ Years Total (11+ Years in Africa: DRC & Uganda | 15 Years in India)',
  education: [
    'Diploma in Mechanical Engineering (D L Mode) — Technical Examinations Board (TEB), Gujarat State (Oct 2001, 59.47%, Second Class)',
    'AutoCAD 2000 Certificate Course (Completed 2001)',
    'S.S.C. — Gujarat Secondary Education Board (March 1992, 60.00%)',
  ],
  languages: ['English (Fluent)', 'Hindi (Native)', 'Gujarati (Native)', 'Swahili (Conversational / Working)'],
  erpStack: [
    'Microsoft Dynamics NAV',
    'Oracle E-Business Suite (E-Biz)',
    'Tally ERP 9.2 Inventory',
    'Odoo ERP',
    'Tactive ERP',
    'EPM Export Dispatch Tracking',
    'Inventory & Material Tracking',
    'Purchase / Work-Under-Processing',
    'MS Office (Excel & Word)',
    'AutoCAD 2000',
  ],
  benchmarkCompensation: {
    baseMonthlyUSD: 2700,
    grantMonthlyUSD: 500,
    totalMonthlyUSD: 3200,
    annualTotalUSD: 38400,
    equivalentINRLPA: 35.44,
    verificationAudit: [
      {
        item: 'Employer & Dates (MES)',
        status: 'Verified in Uploaded PDFs',
        detail:
          'Mining Engineering Services (MES): Nov 2018 – Nov 2019 (India Office) and Dec 2019 – Oct 2026 / Present (Lubumbashi & Kolwezi, DRC).',
      },
      {
        item: 'Designation vs. Uploaded CVs',
        status: 'Positioned / Cross-Checked',
        detail:
          'Uploaded PDFs list "Warehouse Manager & Inventory Controller" (CV 1) and "Supply-chain Manager & Procurement / Warehouse & Inventory Manager" (CV 2). Prompt designation "Storehouse and Blockchain Manager" is integrated strictly as operational ERP/ledger traceability — NOT blockchain software development.',
      },
      {
        item: 'Compensation Benchmark ($2,700 + $500)',
        status: 'User-Supplied Benchmark',
        detail:
          'USD 2,700/mo base + USD 500/mo grant = USD 3,200/mo (USD 38,400/yr) is user-supplied (not printed in PDFs). The USD 500 grant is modeled separately and NOT assumed guaranteed base salary.',
      },
      {
        item: 'Academic Certificates',
        status: 'Verified in Workspace File',
        detail:
          'TEB Gujarat Diploma in Mechanical Engineering (Oct 2001, 59.47%) & GSEB SSC (Mar 1992, 60%) verified via notarized marksheets.',
      },
    ],
  },
  transferability: [
    { area: 'Warehouse & Storehouse Management', fit: 98, note: '7+ yrs DRC + 4 yrs Uganda + India plant stores; FIFO/FEFO, layout, audits.' },
    { area: 'Inventory & Stock Control', fit: 97, note: 'Physical cycle counts, bin-to-ERP reconciliation, ABC classification, loss prevention.' },
    { area: 'Materials Management & PPIC', fit: 95, note: 'Led P&M/PPIC at Shivam Concrete, Columbia Pakona & Vividh Hi Fab.' },
    { area: 'Supply Chain & EXIM Logistics', fit: 95, note: 'India-to-DRC export container scheduling, Kolwezi unloading & customs coordination.' },
    { area: 'Procurement & Vendor Development', fit: 92, note: 'Local Kolwezi purchasing, ABC vendor rating, commercial negotiation, supplier training.' },
    { area: 'Stock & Asset Management', fit: 90, note: 'Heavy mining/civil spares, electrical consumables, equipment inspections & work orders.' },
    { area: 'Operational Traceability / ERP Ledgers', fit: 86, note: 'Operational ERP & EPM tracking (Microsoft NAV, Oracle E-Biz, Odoo, Tally). Non-coding.' },
  ],
};

export const COMPANIES: Record<string, CompanyIntelligence> = {
  kamoa: {
    name: 'Kamoa Copper S.A. (Ivanhoe Mines / Zijin JV)',
    hq: 'Kolwezi, Lualaba Province, DRC (Ivanhoe HQ: Vancouver, Canada)',
    countriesOfOperation: 'Democratic Republic of the Congo (DRC)',
    majorProjects: 'Kamoa-Kakula Copper Complex (Phases 1–3 concentrators + 500,000 tpa direct-to-blister flash smelter)',
    miningIndustrialOps: 'Ultra-high-grade underground & mechanized copper mining powered by 100% clean hydroelectricity.',
    mainCustomers: 'Global metal traders, EV/decarbonization supply chains & JV partner offtake arms (Ivanhoe & Zijin).',
    indiaAfricaPresence: 'Flagship Africa Copperbelt asset; global sourcing connects to Asian/Indian & European OEM suppliers.',
    hiresExpatriates: 'Yes — specialized technical, metallurgical, and senior management/training roles (>90% local workforce policy).',
    recruitsIndianNationals: 'Yes, for niche engineering/supply-chain leadership via formal DRC work-permit sponsorship.',
    accommodationRelocation: 'Camp/housing provisions, rotational/expat allowances, and formal onboarding on senior tiers.',
    workplaceConditions: 'Modern mechanized mining site ~25 km west of Kolwezi; structured multinational camp & procedures.',
    safetyStandards: 'GIIP-aligned, fatal risk protocols, Lock-Out/Tag-Out (LOTO), Permit-to-Work (PTW), UN human rights alignment.',
    reputationStability: 'Tier-1 global flagship copper asset; high long-term operational and financial stability.',
    recruitmentLegitimacy: 'Verified official portal (careers.kamoacopper.com). Zero recruitment fees.',
  },
  fqm: {
    name: 'First Quantum Minerals Ltd. (FQM Trident)',
    hq: 'Toronto, Canada (Zambia Ops: Kalumbila / Solwezi)',
    countriesOfOperation: 'Zambia, Mauritania, Panama, Australia, Spain, Turkey',
    majorProjects: 'Sentinel Copper Mine, Enterprise Nickel Mine, Kansanshi Copper-Gold Mine',
    miningIndustrialOps: 'Large-scale open-pit copper & nickel mining, milling, smelting, and MFEZ local supply hubs.',
    mainCustomers: 'Global copper anode & nickel concentrate markets via Walvis Bay & Dar es Salaam corridors.',
    indiaAfricaPresence: 'Major Southern/Central African miner with global procurement spanning India, China, South Africa & Europe.',
    hiresExpatriates: 'Yes — senior management & specialist roles (>95% Zambian workforce target).',
    recruitsIndianNationals: 'Yes — sponsors Zambia Employment Permits when specialized skills shortages are proven.',
    accommodationRelocation: 'Kalumbila mine-town housing/allowances, medical cover, and relocation support on senior contracts.',
    workplaceConditions: 'Well-established residential mining town at Kalumbila with family-friendly infrastructure.',
    safetyStandards: 'High international mining HSE standards, strict contractor & warehouse safety controls.',
    reputationStability: 'TSX-listed global copper producer; strong Zambia operational continuity.',
    recruitmentLegitimacy: 'Verified Workday portal (firstquantum.wd3.myworkdayjobs.com) and @fqml.com emails only.',
  },
  epiroc: {
    name: 'Epiroc DRC SARLU (Epiroc AB)',
    hq: 'Nacka (Stockholm), Sweden | DRC Hub: Route Likasi, Kolwezi',
    countriesOfOperation: '150+ countries including DRC, Zambia, South Africa, India (Pune/Nashik/Hyderabad)',
    majorProjects: 'OEM fleet support for Copperbelt underground/surface mines (SmartROC, Scooptram, Minetruck)',
    miningIndustrialOps: 'Heavy mining equipment sales, aftermarket critical spare parts warehousing, and automation/telemetry.',
    mainCustomers: 'Kamoa Copper, Glencore KCC, Mutanda, CMOC, and major DRC/Zambian mines.',
    indiaAfricaPresence: 'Strong presence in BOTH India (manufacturing/R&D) and DRC (Kolwezi/Lubumbashi service hubs).',
    hiresExpatriates: 'Selectively; emphasizes local DRC talent alongside cross-border OEM specialists.',
    recruitsIndianNationals: 'Possible for senior aftermarket/import-export specialists with DRC residency/work authorization.',
    accommodationRelocation: 'Standard corporate benefits; expat package depends on grade and local vs. expat contract.',
    workplaceConditions: 'Structured Swedish MNC industrial service center and parts warehouse in Kolwezi.',
    safetyStandards: 'ISO-certified OEM safety culture, Certiq telemetry & strict workshop/warehouse HSE.',
    reputationStability: 'Publicly traded Swedish mining OEM (Nasdaq Stockholm); top financial & ethical stability.',
    recruitmentLegitimacy: 'Verified Workday portal (epiroc.wd3.myworkdayjobs.com).',
  },
  glencore: {
    name: 'Kamoto Copper Company (KCC) — Glencore DRC',
    hq: 'Baar, Switzerland (Glencore) | Kolwezi, Lualaba, DRC',
    countriesOfOperation: 'Global (35+ countries); DRC assets KCC & Mutanda Mining',
    majorProjects: 'Kamoto underground/open-pit copper & cobalt mines and Luilu metallurgical plant',
    miningIndustrialOps: 'Industrial copper & cobalt extraction, SX-EW processing, and cross-border export corridors.',
    mainCustomers: 'Global battery, EV, electronics, and industrial metals buyers.',
    indiaAfricaPresence: 'Active across South Africa, DRC, Zambia, and global commercial hubs including India trading offices.',
    hiresExpatriates: 'Yes, for senior supply chain, contract administration, and metallurgical leadership.',
    recruitsIndianNationals: 'Yes, subject to DRC ONEM labor clearance and French/English operational proficiency.',
    accommodationRelocation: 'Secured compound housing, rotational/annual flights, international medical & SafeWork onboarding.',
    workplaceConditions: 'High-security industrial complex near Kolwezi; strict compliance & access controls.',
    safetyStandards: 'Glencore SafeWork framework, fatal hazard protocols, MineARC underground refuge infrastructure.',
    reputationStability: 'FTSE 100 global commodities giant; strong institutional governance.',
    recruitmentLegitimacy: 'Verified official sites (glencore.cd / kamotocoppercompany.com).',
  },
  orica: {
    name: 'Orica Limited (EMEA / Africa Supply Chain)',
    hq: 'Melbourne, Australia | South Africa Hub: Rosebank / Isando, Johannesburg',
    countriesOfOperation: '50+ countries across Africa, Americas, APAC, EMEA',
    majorProjects: 'Commercial explosives, WebGen wireless blasting & sodium cyanide supply across African mines',
    miningIndustrialOps: 'Hazardous chemical/explosives manufacturing, regional distribution centers & mine-site magazines.',
    mainCustomers: 'Gold, copper, platinum, and iron-ore mines across South Africa, DRC, Zambia, Ghana & Namibia.',
    indiaAfricaPresence: 'Operates in both India (Hyderabad/Gomia) and across Southern/West Africa.',
    hiresExpatriates: 'Regional African hubs hire SA nationals/PRs first; critical-skills visas for niche leaders.',
    recruitsIndianNationals: 'Strict South African Critical Skills / Corporate Visa rules apply unless already PR/eligible.',
    accommodationRelocation: 'Corporate South Africa benefits package; relocation negotiable for senior regional leads.',
    workplaceConditions: 'Corporate Rosebank office + industrial logistics sites under strict DMRE regulations.',
    safetyStandards: 'Zero-harm hazmat SHES protocols; industry benchmark for explosives logistics safety.',
    reputationStability: 'ASX-listed global leader; exceptionally stable.',
    recruitmentLegitimacy: 'Verified Orica corporate careers & global job boards.',
  },
  tembo: {
    name: 'Tembo Mining and Resources',
    hq: 'Dar es Salaam / Lake Zone, Tanzania',
    countriesOfOperation: 'Tanzania (East Africa)',
    majorProjects: 'Mineral exploration, mining support & industrial chemical/spare parts logistics',
    miningIndustrialOps: 'Warehouse storage & distribution of mining chemicals, drilling tools, and heavy spares.',
    mainCustomers: 'Tanzanian gold, nickel, and mineral extraction sites.',
    indiaAfricaPresence: 'Tanzania hub with East African supply links (Swahili language is a strong advantage).',
    hiresExpatriates: 'Open to experienced East/Central Africa professionals via Tanzania Class B Work Permit.',
    recruitsIndianNationals: 'Yes — Indian logistics & mining store managers have strong precedent in Tanzania.',
    accommodationRelocation: 'Often includes housing/transport allowance or USD-benchmarked expat terms depending on negotiation.',
    workplaceConditions: 'Port-linked Dar es Salaam warehouse hub coordinating inland mine deliveries.',
    safetyStandards: 'Industrial chemical storage & Tanzania OSHA / mining compliance.',
    reputationStability: 'Active regional operator; verify direct employer contract & Class B permit sponsorship before travel.',
    recruitmentLegitimacy: 'Listed on GreatTanzaniaJobs; verify official corporate email & signed contract before any travel.',
  },
  precisionZambia: {
    name: 'Precision Recruitment International (Mining/Equipment Client)',
    hq: 'Kitwe, Copperbelt Province, Zambia',
    countriesOfOperation: 'Zambia & Southern African Copperbelt',
    majorProjects: 'Heavy mining equipment parts warehousing & cross-border Copperbelt supply chains',
    miningIndustrialOps: 'Factory release, freight, customs clearance, warehouse receipts, and reverse logistics.',
    mainCustomers: 'Zambian & DRC Copperbelt mines and OEM machinery operators.',
    indiaAfricaPresence: 'Direct Copperbelt corridor link to Lubumbashi/Kolwezi operations.',
    hiresExpatriates: 'Primarily Copperbelt residents/Zambians, though senior mining logistics expats considered.',
    recruitsIndianNationals: 'Requires Zambia Employment Permit sponsorship from end-client.',
    accommodationRelocation: 'Negotiable based on local vs. expat contract structure.',
    workplaceConditions: 'Industrial Kitwe distribution & spares yard.',
    safetyStandards: 'Standard Copperbelt industrial HSE.',
    reputationStability: 'Established regional recruiter; always confirm end-client identity and zero agency fees.',
    recruitmentLegitimacy: 'Posted on GreatZambiaJobs; strictly no upfront visa/placement fees.',
  },
  mes: {
    name: 'Mining Engineering Services (MES Holdings / MES SARL — Current Employer)',
    hq: '794, Deviation Route Likasi, Lubumbashi, DRC (Vinmart Group)',
    countriesOfOperation: 'DRC (Lubumbashi & Kolwezi) & India Procurement Office',
    majorProjects: 'Turnkey mining EPCM, civil construction, power distribution, HDPE pipes, cable manufacturing',
    miningIndustrialOps: 'Underground mining support, heavy equipment rental, electrical/civil contracting, recycling plants.',
    mainCustomers: 'Major DRC mining houses & Government Civil infrastructure projects.',
    indiaAfricaPresence: 'Direct India-to-DRC export corridor — candidate’s core 7-year operating base.',
    hiresExpatriates: 'Yes — extensively employs Indian engineering, procurement & storehouse managers.',
    recruitsIndianNationals: 'Yes (verified employer of candidate since Nov 2018).',
    accommodationRelocation: 'Expatriate housing/allowances in Lubumbashi/Kolwezi.',
    workplaceConditions: 'Industrial EPCM & manufacturing yards in Lubumbashi and Kolwezi.',
    safetyStandards: 'Industrial & government civil project compliance.',
    reputationStability: 'Part of Vinmart Group; established in DRC since 2009–2010.',
    recruitmentLegitimacy: 'Reference benchmark employer.',
  },
  maersk: {
    name: 'A.P. Moller - Maersk (India Logistics & Warehousing)',
    hq: 'Copenhagen, Denmark | India NCR Hub: Gurugram / Manesar',
    countriesOfOperation: '130+ countries; major port & contract logistics hubs across India & Africa',
    majorProjects: 'Integrated container logistics, contract warehousing & cold-chain fulfillment centers',
    miningIndustrialOps: 'Large-scale multi-client fulfillment, WMS operations, EXIM consolidation & distribution.',
    mainCustomers: 'Global FMCG, retail, automotive, pharma, and industrial manufacturers.',
    indiaAfricaPresence: 'Huge presence in BOTH India and Africa (Dar es Salaam, Mombasa, Durban, Lagos, DRC corridors).',
    hiresExpatriates: 'Domestic hire in India; internal global mobility pathways to Africa/EMEA.',
    recruitsIndianNationals: 'Direct domestic India employment (no visa needed).',
    accommodationRelocation: 'Standard MNC relocation assistance + group medical & PF/gratuity.',
    workplaceConditions: 'Grade-A modern automated warehouses in NCR/Mumbai/Chennai.',
    safetyStandards: 'World-class Maersk Global HSSE standards.',
    reputationStability: 'Global Fortune 500 shipping & logistics leader.',
    recruitmentLegitimacy: 'Verified Naukri & Maersk Workday career portal.',
  },
  reliance: {
    name: 'Reliance Industries Limited (RIL)',
    hq: 'Mumbai, Maharashtra | Regional Fulfillment Hub: Bengaluru',
    countriesOfOperation: 'Pan-India (plus global energy/petrochemical trading)',
    majorProjects: 'National retail/FMCG distribution centers, OMS/WMS automation & petrochemical stores',
    miningIndustrialOps: 'High-volume warehouse management, 3PL SLA governance & enterprise ERP/SAP supply chain.',
    mainCustomers: 'Domestic retail, B2B industrial, energy & telecom ecosystems.',
    indiaAfricaPresence: 'India’s largest private conglomerate; strong Gujarat industrial roots (Jamnagar/Vadodara/Hazira).',
    hiresExpatriates: 'Domestic India employment (welcomes returning Indian NRI/expat talent).',
    recruitsIndianNationals: 'Direct Indian citizen hire.',
    accommodationRelocation: 'Corporate relocation & comprehensive family medical/retirals.',
    workplaceConditions: 'Enterprise corporate & Grade-A automated distribution centers.',
    safetyStandards: 'Strict enterprise safety & ISO audit frameworks.',
    reputationStability: 'Blue-chip Fortune Global 500 Indian conglomerate.',
    recruitmentLegitimacy: 'Verified Naukri & RIL Careers portal.',
  },
  hzl: {
    name: 'Hindustan Zinc Limited (Vedanta Group)',
    hq: 'Yashad Bhawan, Udaipur, Rajasthan (Gujarat & Rajasthan operations)',
    countriesOfOperation: 'India (Rajasthan, Uttarakhand, Gujarat) | Vedanta Group also in Zambia (KCM) & South Africa',
    majorProjects: 'World’s largest integrated zinc-lead producer (Rampura Agucha, Zawar, Chanderiya, Dariba)',
    miningIndustrialOps: 'Underground/open-pit mining, smelting, critical spares warehousing & heavy procurement.',
    mainCustomers: 'Global steel galvanizing, battery, automotive & infrastructure manufacturers.',
    indiaAfricaPresence: 'Vedanta operates in BOTH India and African Copperbelt (Zambia) — ideal match for DRC mining background.',
    hiresExpatriates: 'Domestic India roles; values returning Africa mining & stores specialists.',
    recruitsIndianNationals: 'Direct Indian national hire (`hzl.hr@vedanta.co.in`).',
    accommodationRelocation: 'Mine-township housing/HRA, family medical, schooling & performance bonus.',
    workplaceConditions: 'Structured mining townships & modern smelter plants near Udaipur.',
    safetyStandards: 'ICMM-aligned mining safety & digitalized warehouse compliance.',
    reputationStability: 'NSE/BSE listed Vedanta subsidiary; strong cash flows & dividend stability.',
    recruitmentLegitimacy: 'Verified official portal (hzlindia.com) & direct HR email `hzl.hr@vedanta.co.in`.',
  },
  iplBio: {
    name: 'IPL Biologicals Limited',
    hq: 'Gurugram HQ | Gujarat Manufacturing Plant: Jarod, Vadodara',
    countriesOfOperation: 'India & 30+ export countries',
    majorProjects: 'Large-scale microbial bio-fertilizer & bio-pesticide manufacturing expansion in Vadodara/Jarod',
    miningIndustrialOps: 'Biotech manufacturing plant stores, raw/packaging material inventory, expiry/FEFO & GRN.',
    mainCustomers: 'Agri-input distributors, domestic & export agricultural markets.',
    indiaAfricaPresence: 'Located right in candidate’s hometown (Vadodara, Gujarat) — zero family disruption.',
    hiresExpatriates: 'Domestic India role.',
    recruitsIndianNationals: 'Direct local hire.',
    accommodationRelocation: 'Home-base Vadodara role (eliminates housing/expat relocation expense).',
    workplaceConditions: 'Modern industrial biotech plant at Jarod GIDC corridor.',
    safetyStandards: 'GMP/ISO quality & biological safety compliance.',
    reputationStability: 'CARE-rated growing agri-biotech leader (~₹150–200+ Cr revenue).',
    recruitmentLegitimacy: 'Verified Naukri job listing (`131126500583`).',
  },
  solex: {
    name: 'Solex Energy Limited',
    hq: 'Surat / Tadkeshwar & Vadodara, Gujarat',
    countriesOfOperation: 'India & global solar exports',
    majorProjects: 'Solar PV module gigafactory expansion (N-Type TOPCon) & utility solar EPC projects',
    miningIndustrialOps: 'High-volume factory stores, FIFO/LIFO inventory, ERP transactions & production-line kitting.',
    mainCustomers: 'Utility-scale solar developers, C&I EPCs & government renewable tenders.',
    indiaAfricaPresence: 'Strong Gujarat manufacturing footprint (Vadodara/Surat) in India’s fastest-growing clean-tech hub.',
    hiresExpatriates: 'Domestic India role.',
    recruitsIndianNationals: 'Direct local hire.',
    accommodationRelocation: 'Vadodara/South Gujarat base; minimal relocation cost.',
    workplaceConditions: 'Automated solar module manufacturing facility.',
    safetyStandards: 'ISO & industrial electrical/warehouse HSE.',
    reputationStability: 'NSE-listed high-growth solar manufacturer (₹1,000+ Cr revenue milestone).',
    recruitmentLegitimacy: 'Verified Naukri listing (`081226500858`).',
  },
  twentyMicrons: {
    name: '20 Microns Limited',
    hq: 'Waghodia, Vadodara, Gujarat | Mines/Sourcing: Udaipur & Chhota Udaipur',
    countriesOfOperation: 'India + 65+ export countries',
    majorProjects: 'Captive mineral mining, micronized mineral processing & global specialty chemical supply chains',
    miningIndustrialOps: 'Raw mineral sourcing, mine-to-plant logistics, vendor negotiation & bulk inventory.',
    mainCustomers: 'Paints, plastics, rubber, ceramics & construction chemical manufacturers.',
    indiaAfricaPresence: 'HQ in Vadodara + mining ops in Udaipur — uniquely bridges candidate’s Vadodara home & mining background.',
    hiresExpatriates: 'Domestic India role.',
    recruitsIndianNationals: 'Direct Indian national hire.',
    accommodationRelocation: 'Home-region Gujarat / neighboring Rajasthan corridor.',
    workplaceConditions: 'Industrial mineral processing plants & captive mine supply offices.',
    safetyStandards: 'ISO-certified mineral & chemical handling protocols.',
    reputationStability: 'NSE/BSE listed mineral leader (~₹954 Cr revenue).',
    recruitmentLegitimacy: 'Verified 20 Microns corporate careers & Naukri listings.',
  },
  ingersollRand: {
    name: 'Ingersoll Rand (India) Ltd.',
    hq: 'Davidson, NC, USA | Gujarat Plant: Naroda / Sanand, Ahmedabad',
    countriesOfOperation: 'Global (Americas, EMEA, APAC); strong Indian engineering base',
    majorProjects: 'Industrial air compressors, vacuum/blower systems & lean materials transformation',
    miningIndustrialOps: 'MRP, lean Six Sigma material flow, inventory turnover optimization & precision engineering stores.',
    mainCustomers: 'Mining, oil & gas, pharma, automotive & general manufacturing.',
    indiaAfricaPresence: 'US-headquartered industrial MNC with major Gujarat plant (90 min from Vadodara).',
    hiresExpatriates: 'Domestic India MNC employment.',
    recruitsIndianNationals: 'Direct Indian national hire.',
    accommodationRelocation: 'MNC benefits, medical, bonus & commuter proximity to Vadodara.',
    workplaceConditions: 'World-class US MNC engineering facility in Ahmedabad.',
    safetyStandards: 'Global EHS & Six Sigma operational rigor.',
    reputationStability: 'NYSE-listed global industrial leader (IR); very high stability.',
    recruitmentLegitimacy: 'Verified Naukri & Ingersoll Rand Careers portal.',
  },
  jskSupply: {
    name: 'JSK Industrial Supply',
    hq: 'Harni Road, Vadodara, Gujarat',
    countriesOfOperation: 'India & international industrial exports',
    majorProjects: 'Custom ceramic, plastic, and metal industrial components & export logistics',
    miningIndustrialOps: 'Warehouse setup, international shipping coordination, data/inventory control & safety.',
    mainCustomers: 'Global industrial OEMs and domestic engineering buyers.',
    indiaAfricaPresence: 'Vadodara-based export-oriented industrial supplier.',
    hiresExpatriates: 'Domestic local role.',
    recruitsIndianNationals: 'Direct local hire.',
    accommodationRelocation: 'Zero relocation — directly inside Vadodara city.',
    workplaceConditions: 'SME industrial warehouse & export dispatch office.',
    safetyStandards: 'Standard industrial warehouse HSE.',
    reputationStability: 'Established Vadodara industrial supplier.',
    recruitmentLegitimacy: 'Verified Naukri listing (`041126501709`).',
  },
};

export const JOB_OPPORTUNITIES: JobOpportunity[] = [
  {
    id: 'drc-kamoa-wh-supt',
    market: 'Africa',
    isDRC: true,
    isExpat: true,
    country: 'Democratic Republic of the Congo (DRC)',
    city: 'Kolwezi',
    stateOrProvince: 'Lualaba Province',
    company: 'Kamoa Copper S.A. (Ivanhoe Mines)',
    designation: 'Superintendent III – Warehouse',
    sector: 'Copper Mining & Smelting (Tier-1)',
    experienceRequired: '7–10 Years Mining Warehousing (Expires 30 Dec 2026)',
    currency: 'USD',
    salaryDisclosed: false,
    salaryOriginalLabel: 'Undisclosed (Est. Mining Expat/Senior Band: $5,500–$8,500/mo)',
    baseMonthlyUSD: 5800,
    allowancesMonthlyUSD: 1400,
    totalMonthlyUSD: 7200,
    annualTotalUSD: 86400,
    benchmarkClass: 'A',
    benchmarkReason:
      'Tier-1 Copperbelt mining superintendent band typically exceeds $3,200/mo total comp by >2x, plus full mine-site camp, meals, medical evacuation & rotational flights.',
    expatEligibility: 'Open to Specialist Expatriates (subject to DRC ONEM clearance)',
    visaRequirements: 'DRC Work Card (Carte de Travail), VET Visa, PCC, Medical & Yellow Fever',
    relocationSupport: 'Full camp accommodation, catering, flights & permit sponsorship (typical Tier-1)',
    matchScore: 95,
    keyGapsAndMitigation:
      'French fluency & SAP MM/EWM are preferred; mitigate by highlighting 7 yrs Kolwezi/Lubumbashi on-ground experience, Swahili, and Oracle E-Biz / Microsoft NAV mastery.',
    postingUrl: 'https://careers.kamoacopper.com/jobListing',
    officialChannel: 'Kamoa Copper Careers Portal (Ref: SUP126_001 — Candidate Login Required)',
    benefits: {
      housing: 'Secure mine camp / company housing (included)',
      food: 'Site catering / mess allowance (~$450/mo value)',
      transport: 'Company site transport & airport transfers',
      otherGrants: 'Hardship / site & performance bonus (est. $950/mo equiv.)',
      medical: 'International SOS / comprehensive medical cover',
      flightsHomeLeave: 'Rotational / annual home-leave flights included',
      relocation: 'Full mobilization & repatriation support',
      visaSupport: 'Employer-sponsored DRC ONEM & DGM work permit',
      taxTreatment: 'DRC IPR (capped at 30% effective) + employer pays IERE (12.5% mining concession)',
      netEstimatedUSD: '~$5,100–$5,800/mo net after IPR (plus free camp/food)',
    },
    companyId: 'kamoa',
    recommendedCV: 'CV_01_DRC_Africa_Mining_Warehouse_Storehouse_Manager.md',
    defaultStatus: 'Pending Approval — Packet Ready',
    coverLetter: `Dear Hiring Manager — Supply Chain & Talent Acquisition, Kamoa Copper S.A.,

I am writing to express my strong interest in the Superintendent III – Warehouse position at the Kamoa-Kakula Copper Complex in Kolwezi. Having spent the last seven years (Dec 2019 – Oct 2026) directing storehouse, warehouse, and inventory operations on the ground in Lubumbashi and Kolwezi with Mining Engineering Services (MES), I bring immediate, proven Copperbelt operational readiness.

In my role at MES, I managed mining engineering and civil project warehouses across Lubumbashi and Kolwezi, overseeing heavy equipment spares, mechanical components, and electrical consumables. I handled local Kolwezi procurement, import container unloading, EPM-tracked export dispatches from India to DRC, physical cycle counts, bin-to-ERP reconciliations, and strict safety/security SOP enforcement. My earlier leadership as Branch Manager in Uganda (2005–2009) and 15 years in Indian heavy engineering further strengthened my cross-border logistics and vendor-control discipline.

Backed by a Diploma in Mechanical Engineering, hands-on proficiency across Oracle E-Business Suite, Microsoft Dynamics NAV, Odoo, and Tally ERP 9.2, plus fluent English and working Swahili, I am ready to contribute immediately to zero-discrepancy warehouse governance and safe operational continuity at Kamoa Copper.

Sincerely,
Ashish Jitendra Ganatra | [Candidate Phone] | [Candidate Email]`,
  },
  {
    id: 'zambia-fqm-scm',
    market: 'Africa',
    isDRC: false,
    isExpat: true,
    country: 'Zambia',
    city: 'Kalumbila / Solwezi',
    stateOrProvince: 'North-Western Province',
    company: 'First Quantum Minerals (FQM Trident)',
    designation: 'Procurement and Logistics Officer (JR13703)',
    sector: 'Copper & Nickel Mining (Sentinel & Enterprise)',
    experienceRequired: '5–10+ Years Mining Procurement & Logistics',
    currency: 'USD',
    salaryDisclosed: false,
    salaryOriginalLabel: 'Undisclosed (Est. FQM Officer/Lead Band: $3,500–$5,500/mo)',
    baseMonthlyUSD: 3800,
    allowancesMonthlyUSD: 900,
    totalMonthlyUSD: 4700,
    annualTotalUSD: 56400,
    benchmarkClass: 'A',
    benchmarkReason:
      'Active FQM Kalumbila opening (JR13703) beats the $3,200/mo DRC benchmark with Kalumbila residential housing, medical, and Copperbelt stability (note: senior Manager JR19539 closed).',
    expatEligibility: 'Open to Expatriates on specialized skill justification',
    visaRequirements: 'Zambia Employment Permit (>6 mos), India PCC, Medical & Labor Market Test',
    relocationSupport: 'Kalumbila residential housing, family medical & mobilization flights',
    matchScore: 88,
    keyGapsAndMitigation:
      'Posting prefers Bachelor’s + CIPS; mitigate with 26+ yrs progressive SCM/PPIC leadership, Mechanical Engineering Diploma, and neighboring Copperbelt (DRC) cross-border experience.',
    postingUrl: 'https://firstquantum.wd3.myworkdayjobs.com/en-US/First_Quantum_Careers/job/Kalumbila/Procurement-and-Logistics-Officer_JR13703',
    officialChannel: 'FQM Workday Portal (Candidate Login Required — JR13703)',
    benefits: {
      housing: 'Kalumbila mine-township housing provided',
      food: 'Cost-of-living / housing utility allowance (~$500/mo)',
      transport: 'Company vehicle / site shuttle',
      otherGrants: 'Expat / performance bonus (~$1,000/mo equiv.)',
      medical: 'Comprehensive family medical & evacuation cover',
      flightsHomeLeave: 'Annual home-leave airfare included',
      relocation: 'Mobilization & household shipping assistance',
      visaSupport: 'FQM Global Mobility handles Zambia Employment Permit',
      taxTreatment: 'Zambia PAYE progressive up to 37% above statutory threshold',
      netEstimatedUSD: '~$5,200–$5,900/mo net (with housing provided)',
    },
    companyId: 'fqm',
    recommendedCV: 'CV_02_Africa_Expatriate_Supply_Chain_Procurement_Manager.md',
    defaultStatus: 'Pending Approval — Packet Ready',
    coverLetter: `Dear Supply Chain Leadership & Recruitment Team, First Quantum Minerals (Kalumbila),

I am pleased to submit my candidacy for the Manager, Supply Chain (JR19539) opening supporting FQM Trident’s Sentinel and Enterprise operations in Kalumbila. With 26+ years in industrial supply chain, procurement, and warehouse leadership—including 7 years directly in the neighboring Katanga Copperbelt (Lubumbashi & Kolwezi, DRC) and 4 years managing multi-branch East African operations—I bring deep regional corridor and mine-site materials expertise.

At Mining Engineering Services (MES), I directed end-to-end procurement, India-to-DRC export container scheduling, Kolwezi local purchasing, import clearing coordination, and multi-site storehouse controls for mining and civil infrastructure projects. Previously, I led PPIC, vendor ABC classification, and strategic buying for heavy engineering manufacturers in India, and managed UK/China/India machinery imports across five branches in Uganda and South Sudan.

My blend of technical mechanical background, multi-ERP mastery (Oracle E-Biz, Microsoft NAV, Odoo, Tally), and proven African Copperbelt execution positions me to drive procurement efficiency, inventory resilience, and strict safety compliance at Kalumbila.

Sincerely,
Ashish Jitendra Ganatra | [Candidate Phone] | [Candidate Email]`,
  },
  {
    id: 'drc-glencore-kcc',
    market: 'Africa',
    isDRC: true,
    isExpat: true,
    country: 'Democratic Republic of the Congo (DRC)',
    city: 'Kolwezi',
    stateOrProvince: 'Lualaba Province',
    company: 'Kamoto Copper Company (KCC – Glencore)',
    designation: 'Supply Chain / Warehouse & Contracts Specialist',
    sector: 'Copper & Cobalt Mining (Glencore JV)',
    experienceRequired: '8–12+ Years Mining Logistics & Contracts',
    currency: 'USD',
    salaryDisclosed: false,
    salaryOriginalLabel: 'Undisclosed (Est. Glencore Kolwezi Band: $4,500–$7,000/mo)',
    baseMonthlyUSD: 4800,
    allowancesMonthlyUSD: 1200,
    totalMonthlyUSD: 6000,
    annualTotalUSD: 72000,
    benchmarkClass: 'A',
    benchmarkReason:
      'Glencore KCC senior supply chain & contracts compensation significantly exceeds $3,200/mo with SafeWork compound housing and expat medical.',
    expatEligibility: 'Expatriate & DRC Resident Candidates Eligible',
    visaRequirements: 'DRC Work Card (Carte de Travail), VET Visa, PCC & Yellow Fever',
    relocationSupport: 'Secured compound accommodation, flights & visa sponsorship',
    matchScore: 91,
    keyGapsAndMitigation:
      'Already operating in Kolwezi/Lubumbashi; highlight local Kolwezi procurement & customs unloading track record alongside bilingual Swahili/English team leadership.',
    postingUrl: 'https://www.kamotocoppercompany.com/',
    officialChannel: 'KCC / Glencore DRC Careers Portal (glencore.cd)',
    benefits: {
      housing: 'Secured company compound housing in Kolwezi',
      food: 'Mess / living stipend (~$400/mo)',
      transport: 'Site transport provided',
      otherGrants: 'Hardship & safety KPI bonus (~$800/mo equiv.)',
      medical: 'Watu Wetu / international expat medical cover',
      flightsHomeLeave: 'Rotational / annual flights included',
      relocation: 'Full relocation & DRC permit processing',
      visaSupport: 'Sponsored by KCC HR & Legal',
      taxTreatment: 'DRC IPR (max 30% effective cap); employer pays IERE',
      netEstimatedUSD: '~$4,200–$4,600/mo net',
    },
    companyId: 'glencore',
    recommendedCV: 'CV_01_DRC_Africa_Mining_Warehouse_Storehouse_Manager.md',
    defaultStatus: 'Pending Approval — Packet Ready',
    coverLetter: `Dear Recruitment Team, Kamoto Copper Company (KCC – Glencore),

With over seven years of direct operational experience in Kolwezi and Lubumbashi managing mining and civil engineering supply chains, I am eager to contribute to Kamoto Copper Company’s warehouse, inventory, and supply chain operations.

At Mining Engineering Services (MES), I personally oversaw Kolwezi branch local procurement, import container unloading, heavy mechanical and electrical consumables inventory, physical-to-ERP stock reconciliations, and strict safety/security compliance across site stores. Having worked extensively inside DRC regulatory and cross-border supply corridors since 2019—and previously across Uganda and India—I understand the operational urgency of critical spares availability and SafeWork-grade warehouse discipline.

I welcome the opportunity to bring my 26 years of industrial procurement and storehouse leadership to KCC’s Kolwezi operations.

Sincerely,
Ashish Jitendra Ganatra | [Candidate Phone] | [Candidate Email]`,
  },
  {
    id: 'drc-epiroc-kolwezi',
    market: 'Africa',
    isDRC: true,
    isExpat: false,
    country: 'Democratic Republic of the Congo (DRC)',
    city: 'Kolwezi',
    stateOrProvince: 'Lualaba Province',
    company: 'Epiroc DRC SARLU',
    designation: 'Import and Export Specialist (Mining OEM)',
    sector: 'Heavy Mining Machinery & Spare Parts',
    experienceRequired: '5–10 Years EXIM & Customs',
    currency: 'USD',
    salaryDisclosed: false,
    salaryOriginalLabel: 'Undisclosed (Est. OEM DRC Specialist: $2,800–$4,200/mo)',
    baseMonthlyUSD: 3000,
    allowancesMonthlyUSD: 500,
    totalMonthlyUSD: 3500,
    annualTotalUSD: 42000,
    benchmarkClass: 'B',
    benchmarkReason:
      'Approximately equivalent to $3,200/mo benchmark ($3,500 est.), with blue-chip Swedish OEM brand stability and direct Kolwezi Route Likasi location.',
    expatEligibility: 'Primarily DRC-based / Work-authorized residents; strong fit if already in Kolwezi',
    visaRequirements: 'Valid DRC work authorization (transferable / employer-renewed)',
    relocationSupport: 'Local DRC transfer support; expat package only for higher grades',
    matchScore: 93,
    keyGapsAndMitigation:
      'Role focuses heavily on DRC/SADC import-export customs (French helpful); candidate’s India-to-DRC container & Kolwezi unloading record is an exact operational match.',
    postingUrl: 'https://www.epiroc.com/',
    officialChannel: 'Epiroc Careers Portal (Workday Tenant Maintenance Checked 17 Dec)',
    benefits: {
      housing: 'Housing allowance (~$300–$500/mo est. if expat/senior)',
      food: 'Local meal/transport stipend',
      transport: 'Commute support in Kolwezi',
      otherGrants: 'OEM annual performance bonus',
      medical: 'Corporate medical plan',
      flightsHomeLeave: 'Negotiable on expat contract',
      relocation: 'Minimal (candidate already active in DRC)',
      visaSupport: 'Requires DRC work permit renewal/transfer',
      taxTreatment: 'DRC IPR (capped 30%)',
      netEstimatedUSD: '~$2,600–$3,000/mo net',
    },
    companyId: 'epiroc',
    recommendedCV: 'CV_01_DRC_Africa_Mining_Warehouse_Storehouse_Manager.md',
    defaultStatus: 'Pending Approval — Packet Ready',
    coverLetter: `Dear Hiring Manager, Epiroc DRC SARLU (Kolwezi),

I am writing to apply for the Import and Export Specialist (R-0030582) position in Kolwezi. Currently based in Lubumbashi/Kolwezi with Mining Engineering Services (MES), I have spent seven years coordinating international export containers from India to DRC warehouses, managing Kolwezi import container unloading, and ensuring seamless customs-to-site-store material flow for mining and civil projects.

My background includes hands-on familiarity with DTH drilling equipment, diesel engines, electric motors, and heavy industrial spare parts (dating back to my four years importing UK, Chinese, and Indian machinery across East Africa), alongside ERP-driven inventory reconciliation in Oracle E-Biz, Microsoft Dynamics NAV, Odoo, and Tally. Joining a global OEM leader like Epiroc in Kolwezi would allow me to bring immediate local Copperbelt customs and warehouse execution to your aftermarket supply chain.

Sincerely,
Ashish Jitendra Ganatra | [Candidate Phone] | [Candidate Email]`,
  },
  {
    id: 'tz-tembo-wh',
    market: 'Africa',
    isDRC: false,
    isExpat: true,
    country: 'Tanzania',
    city: 'Dar es Salaam',
    stateOrProvince: 'Dar es Salaam Region',
    company: 'Pacific International Lines (PIL)',
    designation: 'Head of Entity, Logistics (Tanzania)',
    sector: 'Global Container Shipping & Logistics',
    experienceRequired: '10–15+ Years Shipping & Logistics (Deadline: 25 Dec 2026)',
    currency: 'TZS / USD',
    salaryDisclosed: false,
    salaryOriginalLabel: 'Undisclosed (Est. Country Logistics Head: $4,200–$6,000/mo)',
    baseMonthlyUSD: 4200,
    allowancesMonthlyUSD: 800,
    totalMonthlyUSD: 5000,
    annualTotalUSD: 60000,
    benchmarkClass: 'A',
    benchmarkReason:
      'Active PIL Dar es Salaam senior country logistics leadership role (deadline 25 Dec 2026) exceeds $3,200/mo benchmark, leveraging Swahili & India–Africa container expertise.',
    expatEligibility: 'Expatriates & Regional Leaders Considered (Tanzania Class B Permit)',
    visaRequirements: 'Tanzania Class B Work & Residence Permit + Police Clearance',
    relocationSupport: 'Corporate relocation / housing package typical at Head of Entity grade',
    matchScore: 91,
    keyGapsAndMitigation:
      'Live SAP SuccessFactors portal (login required); highlight 7 yrs India–DRC container logistics + 4 yrs East Africa multi-branch leadership + Swahili.',
    postingUrl: 'https://careers.pilship.com/job/Head-of-Entity%2C-Logistics-%28Tanzania%29/50680744/',
    officialChannel: 'PIL Official SAP SuccessFactors Portal (Login Required)',
    benefits: {
      housing: 'Housing allowance (~$400/mo est.)',
      food: 'Local living allowance',
      transport: 'Transport / vehicle allowance (~$200/mo est.)',
      otherGrants: 'Annual bonus negotiable',
      medical: 'Local/regional medical insurance',
      flightsHomeLeave: 'Annual return ticket to India (standard expat)',
      relocation: 'Mobilization flight covered',
      visaSupport: 'Employer Class B Work Permit sponsorship',
      taxTreatment: 'Tanzania PAYE (top marginal 30%)',
      netEstimatedUSD: '~$2,650–$3,050/mo net',
    },
    companyId: 'tembo',
    recommendedCV: 'CV_01_DRC_Africa_Mining_Warehouse_Storehouse_Manager.md',
    defaultStatus: 'Pending Approval — Packet Ready',
    coverLetter: `Dear Recruitment Team, Tembo Mining and Resources (Dar es Salaam),

I am excited to apply for the Warehouse Manager position in Dar es Salaam. With 26+ years of warehouse, chemical/industrial inventory, and supply chain management experience—including 7 years in DRC mining/civil projects and 4 years in East Africa (Uganda)—I bring exact expertise in managing heavy spare parts, tools, chemicals, and port-corridor warehouse operations.

Crucially, I communicate fluently in English and have working proficiency in Swahili, enabling smooth daily coordination with Tanzanian warehouse teams, port clearing agents, and regional transport contractors. I am well-versed in FIFO/FEFO compliance, ABC inventory control, physical stock audits, and ERP reconciliation across Microsoft Dynamics NAV, Oracle E-Biz, Odoo, and Tally.

I look forward to discussing how I can strengthen inventory accuracy and safe chemical/spares storage at Tembo Mining and Resources.

Sincerely,
Ashish Jitendra Ganatra | [Candidate Phone] | [Candidate Email]`,
  },
  {
    id: 'zm-precision-kitwe',
    market: 'Africa',
    isDRC: false,
    isExpat: true,
    country: 'Zambia',
    city: 'Ndola',
    stateOrProvince: 'Copperbelt Province',
    company: 'Dangote Industries Limited (Ndola Cement)',
    designation: 'Strategic Procurement Manager',
    sector: 'Heavy Industrial Cement & Quarrying',
    experienceRequired: '10–15 Years Strategic Procurement (Deadline: 25 Dec 2026)',
    currency: 'ZMW / USD',
    salaryDisclosed: false,
    salaryOriginalLabel: 'Undisclosed (Est. Dangote Zambia Mgr: $4,000–$6,000/mo)',
    baseMonthlyUSD: 4200,
    allowancesMonthlyUSD: 900,
    totalMonthlyUSD: 5100,
    annualTotalUSD: 61200,
    benchmarkClass: 'A',
    benchmarkReason:
      'Active Dangote Cement Ndola opening (deadline 25 Dec 2026) sits well above $3,200/mo DRC benchmark with strong Indian-expat precedent in Dangote African plants.',
    expatEligibility: 'Yes — Dangote Frequently Employs Indian Industrial Expatriates',
    visaRequirements: 'Zambia Employment Permit & Police Clearance',
    relocationSupport: 'Plant housing / expat allowance & flights standard at Dangote',
    matchScore: 94,
    keyGapsAndMitigation:
      'High alignment with concrete/cement industry (Shivam Concrete + Columbia Pakona) and Copperbelt proximity; SAP SuccessFactors portal requires account login + reCAPTCHA.',
    postingUrl: 'https://careers.dangote.com/job/Ndola-Cement-Strategic-Procurement-Manager-Ndol/1379761857/',
    officialChannel: 'Dangote SAP SuccessFactors Portal (Login + reCAPTCHA)',
    benefits: {
      housing: 'Company housing / allowance (~$500/mo)',
      food: 'Included in local living package',
      transport: 'Company pickup / fuel allowance (~$200/mo)',
      otherGrants: 'Performance bonus',
      medical: 'Zambian corporate medical aid',
      flightsHomeLeave: 'Annual India return flight (expat terms)',
      relocation: 'Regional Copperbelt relocation covered',
      visaSupport: 'End-client Zambia Employment Permit',
      taxTreatment: 'Zambia PAYE up to 37%',
      netEstimatedUSD: '~$2,800–$3,200/mo net',
    },
    companyId: 'precisionZambia',
    recommendedCV: 'CV_02_Africa_Expatriate_Supply_Chain_Procurement_Manager.md',
    defaultStatus: 'Pending Approval — Packet Ready',
    coverLetter: `Dear Recruitment Consultant, Precision Recruitment International (Kitwe),

I am writing to apply for the Warehouse and Logistics Manager role in Kitwe. Having managed mining and civil infrastructure warehousing, import container clearing, and cross-border dispatch in Lubumbashi and Kolwezi (just across the Copperbelt corridor) for the past seven years, I possess direct familiarity with Copperbelt customs, heavy equipment parts, and reverse-logistics workflows.

Across 26+ years in India, Uganda, and the DRC, I have overseen factory-release tracking, port/border container unloading, ERP inventory reconciliation, and zero-downtime site deliveries. I would welcome a confidential discussion regarding this Kitwe opportunity.

Sincerely,
Ashish Jitendra Ganatra | [Candidate Phone] | [Candidate Email]`,
  },
  {
    id: 'za-orica-wh',
    market: 'Africa',
    isDRC: false,
    isExpat: false,
    country: 'South Africa',
    city: 'Rosebank, Johannesburg',
    stateOrProvince: 'Gauteng',
    company: 'Orica Limited (EMEA Supply Chain)',
    designation: 'Manager – Warehouse & Distribution (Africa)',
    sector: 'Mining Explosives & Blasting Chemicals',
    experienceRequired: '5–10+ Years Multi-Country Africa Distribution',
    currency: 'ZAR / USD',
    salaryDisclosed: false,
    salaryOriginalLabel: 'Undisclosed (Est. SA Regional Mgr: R95k–R135k/mo | $5,400–$7,700/mo)',
    baseMonthlyUSD: 5600,
    allowancesMonthlyUSD: 700,
    totalMonthlyUSD: 6300,
    annualTotalUSD: 75600,
    benchmarkClass: 'A',
    benchmarkReason:
      'High Class A regional Africa leadership compensation, though visa eligibility for non-SA residents is strictly gated by South African Critical Skills / Corporate Visa rules.',
    expatEligibility: 'Restricted — SA Citizens/PR Preferred (Critical Skills Visa Needed)',
    visaRequirements: 'South Africa Critical Skills or General Work Visa (SAQA evaluation required)',
    relocationSupport: 'Corporate relocation only if visa-approved',
    matchScore: 81,
    keyGapsAndMitigation:
      'South Africa work permits are strict for non-residents and Bachelor degree is normally requested; target as stretch regional leadership application highlighting 11 yrs multi-country Africa corridors.',
    postingUrl: 'https://www.orica.com/careers',
    officialChannel: 'Orica Official Global Careers Portal',
    benefits: {
      housing: 'Included in Cost-to-Company (CTC) ZAR package',
      food: 'Included in CTC',
      transport: 'Travel/car allowance (~$400/mo)',
      otherGrants: 'Short-term incentive bonus + medical aid (~$300/mo)',
      medical: 'Discovery / corporate South African medical aid',
      flightsHomeLeave: 'Regional business travel covered',
      relocation: 'Case-by-case corporate relocation',
      visaSupport: 'Limited unless scarce-skill waiver secured',
      taxTreatment: 'South Africa SARS PAYE (marginal 36%–41% at this tier)',
      netEstimatedUSD: '~$3,900–$4,400/mo net',
    },
    companyId: 'orica',
    recommendedCV: 'CV_02_Africa_Expatriate_Supply_Chain_Procurement_Manager.md',
    defaultStatus: 'Pending Approval — Packet Ready',
    coverLetter: `Dear EMEA Supply Chain Hiring Team, Orica (Rosebank, Johannesburg),

I am submitting my application for the Manager – Warehouse & Distribution role supporting Orica’s African supply chain operations. With 11+ years of hands-on warehouse and cross-border logistics leadership across the DRC Copperbelt and East Africa (Uganda/South Sudan)—complemented by 15 years in Indian heavy engineering—I bring deep experience managing high-compliance industrial stock, container corridors, and multi-site distribution under stringent safety standards.

At Mining Engineering Services (MES), I enforced strict warehouse security, operational SOPs, and physical-to-ERP inventory reconciliation across Lubumbashi and Kolwezi. I would be honored to bring this multi-country African operational resilience to Orica’s regional distribution team.

Sincerely,
Ashish Jitendra Ganatra | [Candidate Phone] | [Candidate Email]`,
  },
  {
    id: 'ug-kampala-mfg',
    market: 'Africa',
    isDRC: false,
    isExpat: true,
    country: 'Tanzania',
    city: 'Mwanza / Dar es Salaam',
    stateOrProvince: 'Lake Zone / Coast',
    company: 'SBC Tanzania Limited (Pepsi Bottler)',
    designation: 'Distribution Manager',
    sector: 'FMCG Beverage Manufacturing & Distribution',
    experienceRequired: '8–12+ Years Distribution & Fleet (Deadline: 22 Dec 2026)',
    currency: 'TZS / USD',
    salaryDisclosed: false,
    salaryOriginalLabel: 'Undisclosed (Est. TZ Distribution Mgr: $2,800–$3,800/mo)',
    baseMonthlyUSD: 2800,
    allowancesMonthlyUSD: 500,
    totalMonthlyUSD: 3300,
    annualTotalUSD: 39600,
    benchmarkClass: 'B',
    benchmarkReason:
      'Active Tanzania opening (deadline 22 Dec 2026) matches the $3,200/mo DRC benchmark, with Swahili fluency and Group Jambo / Agricol FMCG distribution alignment.',
    expatEligibility: 'Open Application — Verify Tanzania Class B Sponsorship',
    visaRequirements: 'Tanzania Class B Work Permit + Yellow Fever + PCC',
    relocationSupport: 'Open guest form + corporate email (sbc-recruitment@sbc.co.tz)',
    matchScore: 93,
    keyGapsAndMitigation:
      'Open application form (no login needed!) + verified corporate HR domain @sbc.co.tz; combine CV + certificates into a single PDF as instructed.',
    postingUrl: 'https://www.greattanzaniajobs.com/job-categories/job-detail/job-Distribution-Manager-job-at-SBC-Tanzania-Limited-90959',
    officialChannel: 'GreatTanzaniaJobs Open Form / Email (sbc-recruitment@sbc.co.tz)',
    hrEmail: 'sbc-recruitment@sbc.co.tz',
    benefits: {
      housing: 'Furnished company apartment in Kampala (~$450/mo value)',
      food: 'Living allowance / domestic support',
      transport: 'Company car / commute allowance (~$150/mo)',
      otherGrants: 'Annual leave bonus',
      medical: 'Local corporate medical cover',
      flightsHomeLeave: 'Annual return flight to India (Ahmedabad/Mumbai)',
      relocation: 'Mobilization flight covered',
      visaSupport: 'Uganda Entry/Work Permit (Class G2) sponsored',
      taxTreatment: 'Uganda PAYE (30%–40% top slab; net USD terms common for expats)',
      netEstimatedUSD: '~$2,600–$3,000/mo net',
    },
    companyId: 'tembo',
    recommendedCV: 'CV_02_Africa_Expatriate_Supply_Chain_Procurement_Manager.md',
    defaultStatus: 'Pending Approval — Packet Ready',
    coverLetter: `Dear Hiring Manager,

I am applying for the Warehouse Manager (Manufacturing Industry) position in Kampala, Uganda. Having previously served four years in Kampala as Branch Manager for Agricol Boutique Ltd. (2005–2009)—managing Kampala HQ alongside Lira, Mbale, Gulu, and Juba branches, UK/China/India machinery imports, and Tally ERP 9.2 / Microsoft ERP inventory—followed by seven years in the DRC Copperbelt with Mining Engineering Services, I bring unmatched readiness for Ugandan manufacturing and warehouse leadership.

I speak fluent English and working Swahili, and have 26+ years of experience driving FIFO/FEFO discipline, stock audit reconciliation, and zero-leakage store operations.

Sincerely,
Ashish Jitendra Ganatra | [Candidate Phone] | [Candidate Email]`,
  },
  {
    id: 'in-ril-blr',
    market: 'India',
    isDRC: false,
    isExpat: false,
    country: 'India',
    city: 'Bengaluru',
    stateOrProvince: 'Karnataka',
    company: 'Reliance Industries Limited (RIL)',
    designation: 'Warehouse Manager (Fulfillment & OMS/WMS)',
    sector: 'Conglomerate / Retail & Enterprise Logistics',
    experienceRequired: '10–15 Years',
    currency: 'INR',
    salaryDisclosed: true,
    salaryOriginalLabel: '₹27.5 – ₹35.0 LPA (₹2.29L – ₹2.92L/mo)',
    baseMonthlyUSD: 2550,
    allowancesMonthlyUSD: 250,
    totalMonthlyUSD: 2800,
    annualTotalUSD: 33600,
    benchmarkClass: 'B',
    benchmarkReason:
      'At ₹31 LPA midpoint (~$2,800/mo gross; ~$2,360/mo net after India New Regime tax), purchasing power and family stability in India make this functionally equivalent (Class B) to $3,200 expat DRC pay.',
    expatEligibility: 'Domestic India Role (Indian Citizen)',
    visaRequirements: 'None — Indian National Home-Country Employment',
    relocationSupport: 'Corporate relocation allowance + PF, Gratuity & Family Medical',
    matchScore: 84,
    keyGapsAndMitigation:
      'Requires SAP/WMS/OMS familiarity; highlight Oracle E-Biz & Microsoft NAV enterprise WMS workflows and 26 yrs multi-site scale.',
    postingUrl: 'https://www.naukri.com/warehouse-manager-jobs-in-bangalore-bengaluru',
    officialChannel: 'Naukri.com / Reliance Industries Careers',
    benefits: {
      housing: 'HRA included in ₹27.5–35 LPA CTC',
      food: 'Subsidized campus/site facilities',
      transport: 'Commute/conveyance component in CTC',
      otherGrants: 'PF, Gratuity & annual performance variable',
      medical: 'Comprehensive family mediclaim',
      flightsHomeLeave: 'N/A (Domestic India)',
      relocation: 'Relocation assistance to Bengaluru',
      visaSupport: 'Not required',
      taxTreatment: 'India New Regime FY 2026–27 (~15.8% effective tax at ₹30 LPA = ₹4.76L/yr)',
      netEstimatedUSD: '~$2,360/mo net (₹2.18L/mo in-hand)',
    },
    companyId: 'reliance',
    recommendedCV: 'CV_04_India_Enterprise_Logistics_Warehouse_Head.md',
    defaultStatus: 'Pending Approval — Packet Ready',
    coverLetter: `Dear Talent Acquisition Team, Reliance Industries Limited (Bengaluru),

I am writing to apply for the Warehouse Manager position in Bengaluru. With 26+ years of progressive leadership across multi-site warehousing, inventory reconciliation, and high-volume supply chain operations in India and Africa, I bring proven rigor in physical-to-system stock accuracy, 3PL coordination, and SOP enforcement.

In my recent 7-year tenure in the DRC and India with Mining Engineering Services (MES), I directed export container staging, multi-warehouse inventory audits, and ERP tracking across Oracle E-Business Suite, Microsoft Dynamics NAV, Odoo, and Tally. I am eager to bring this high-accountability execution to Reliance’s fulfillment operations in Bengaluru.

Sincerely,
Ashish Jitendra Ganatra | [Candidate Email] | [Candidate Phone]`,
  },
  {
    id: 'in-maersk-ggn',
    market: 'India',
    isDRC: false,
    isExpat: false,
    country: 'India',
    city: 'Gurugram / Manesar',
    stateOrProvince: 'Delhi NCR (Haryana)',
    company: 'A.P. Moller - Maersk',
    designation: 'Warehouse Manager (Contract Logistics)',
    sector: 'Global Freight, Shipping & Contract Warehousing',
    experienceRequired: '10–15 Years',
    currency: 'INR',
    salaryDisclosed: false,
    salaryOriginalLabel: 'Undisclosed (Est. Maersk NCR Mgr: ₹18–26 LPA | $1,625–$2,347/mo)',
    baseMonthlyUSD: 1800,
    allowancesMonthlyUSD: 190,
    totalMonthlyUSD: 1990,
    annualTotalUSD: 23880,
    benchmarkClass: 'C',
    benchmarkReason:
      'Lower USD nominal pay than DRC expat package, but Class C attractive due to Tier-1 global MNC brand (internal Maersk mobility back to Africa/Middle East) and India family life.',
    expatEligibility: 'Domestic India Role (Indian Citizen)',
    visaRequirements: 'None — Domestic India Hire',
    relocationSupport: 'MNC relocation package + PF, Gratuity, HSSE bonuses',
    matchScore: 87,
    keyGapsAndMitigation:
      'Strong alignment on container logistics, inventory audits & labor/safety SOPs; highlight global India-to-Africa container shipping expertise.',
    postingUrl: 'https://www.maersk.com/careers',
    officialChannel: 'Maersk Workday Careers / Naukri.com',
    benefits: {
      housing: 'HRA built into ₹22 LPA est. CTC',
      food: 'Site cafeteria / allowances',
      transport: 'Conveyance component in CTC',
      otherGrants: 'PF, Gratuity, Global Bonus Plan',
      medical: 'Maersk India family health & life insurance',
      flightsHomeLeave: 'N/A (Domestic)',
      relocation: 'Domestic relocation to NCR',
      visaSupport: 'Not required',
      taxTreatment: 'India New Regime (~11% effective tax at ₹22 LPA)',
      netEstimatedUSD: '~$1,770/mo net (₹1.63L/mo in-hand)',
    },
    companyId: 'maersk',
    recommendedCV: 'CV_04_India_Enterprise_Logistics_Warehouse_Head.md',
    defaultStatus: 'Pending Approval — Packet Ready',
    coverLetter: `Dear Hiring Team, A.P. Moller – Maersk (Gurugram),

I am pleased to apply for the Warehouse Manager opportunity in Gurugram. Having managed export container dispatches from India to African warehouses, import container unloading, multi-site inventory audits, and operational safety protocols over a 26-year career across India, Uganda, and the DRC, my background aligns directly with Maersk’s integrated container and warehouse logistics model.

I bring hands-on ERP discipline (Oracle E-Biz, Microsoft NAV, Odoo, Tally), labor/SOP leadership, and a zero-discrepancy stock control mindset ready to support Maersk’s NCR operations.

Sincerely,
Ashish Jitendra Ganatra | [Candidate Email] | [Candidate Phone]`,
  },
  {
    id: 'in-dmart-south',
    market: 'India',
    isDRC: false,
    isExpat: false,
    country: 'India',
    city: 'Vadodara / Ahmedabad / Surat',
    stateOrProvince: 'Gujarat (Hybrid)',
    company: 'DMart (Avenue Supermarts Ltd.)',
    designation: 'Warehouse Manager / Assistant Manager',
    sector: 'Large-Scale Retail & FMCG Distribution',
    experienceRequired: '5–10+ Years (Live Active Naukri Listing)',
    currency: 'INR',
    salaryDisclosed: false,
    salaryOriginalLabel: 'Undisclosed (Est. DMart Gujarat Mgr: ₹11.0–18.0 LPA)',
    baseMonthlyUSD: 1300,
    allowancesMonthlyUSD: 150,
    totalMonthlyUSD: 1450,
    annualTotalUSD: 17400,
    benchmarkClass: 'C',
    benchmarkReason:
      'Live active DMart listing right in Gujarat (Vadodara/Ahmedabad/Surat); lower nominal USD pay than DRC, classified Class C for permanent home-state stability.',
    expatEligibility: 'Domestic India Role',
    visaRequirements: 'None — Indian Citizen',
    relocationSupport: 'Home-state Gujarat role (minimal relocation)',
    matchScore: 88,
    keyGapsAndMitigation:
      'Group Jambo SARL (Food & Non-Food FIFO warehouse) and Agricol FMCG multi-branch background map directly to DMart’s distribution model.',
    postingUrl: 'https://www.naukri.com/job-listings-warehouse-manager-assistant-manager-dmart-ahmedabad-surat-vadodara-5-to-10-years-301126008035',
    officialChannel: 'Naukri.com Verified Live Listing (301126008035)',
    benefits: {
      housing: 'HRA built into CTC',
      food: 'Standard employee facilities',
      transport: 'Conveyance component in CTC',
      otherGrants: 'PF, Gratuity & statutory bonus',
      medical: 'Group medical insurance',
      flightsHomeLeave: 'N/A',
      relocation: 'Domestic transfer support',
      visaSupport: 'Not required',
      taxTreatment: 'India New Regime (~8% effective at ₹18 LPA)',
      netEstimatedUSD: '~$1,495/mo net (₹1.38L/mo)',
    },
    companyId: 'reliance',
    recommendedCV: 'CV_04_India_Enterprise_Logistics_Warehouse_Head.md',
    defaultStatus: 'Pending Approval — Packet Ready',
    coverLetter: `Dear Recruitment Team, Avenue Supermarts Ltd. (DMart),

With over 26 years of warehouse, FIFO/FEFO inventory control, and high-throughput distribution experience—including managing Food & Non-Food distribution centers at Group Jambo SARL and multi-branch FMCG hubs in East Africa—I am applying for the Warehouse Manager (South) role.

I specialize in physical cycle-count reconciliation, warehouse layout optimization, equipment safety inspections, and team productivity, and would welcome the chance to contribute to DMart’s distribution excellence in Hyderabad, Bengaluru, or Chennai.

Sincerely,
Ashish Jitendra Ganatra | [Candidate Email] | [Candidate Phone]`,
  },
  {
    id: 'in-hzl-udaipur',
    market: 'India',
    isDRC: false,
    isExpat: false,
    country: 'India',
    city: 'Udaipur',
    stateOrProvince: 'Rajasthan',
    company: 'Hindustan Zinc Limited (Vedanta Group)',
    designation: 'Materials / Stores Manager (Mining & Smelter Ops)',
    sector: 'Metals & Mining (Zinc / Lead / Silver)',
    experienceRequired: '12–20 Years Mining/Plant Stores',
    currency: 'INR',
    salaryDisclosed: false,
    salaryOriginalLabel: 'Undisclosed (Est. HZL Manager Band: ₹16–24 LPA | $1,445–$2,167/mo)',
    baseMonthlyUSD: 1650,
    allowancesMonthlyUSD: 250,
    totalMonthlyUSD: 1900,
    annualTotalUSD: 22800,
    benchmarkClass: 'C',
    benchmarkReason:
      'Class C strategic home-region match: nominal INR is lower than DRC USD pay, but Udaipur is only ~4 hrs from Vadodara home, offers company township living, low tax (~10%), and Vedanta’s Africa mining synergy.',
    expatEligibility: 'Domestic India Role',
    visaRequirements: 'None — Indian Citizen',
    relocationSupport: 'Vedanta township housing / HRA, family medical & schooling',
    matchScore: 93,
    keyGapsAndMitigation:
      'Direct mining warehouse + mechanical engineering synergy; apply directly to hzl.hr@vedanta.co.in with DRC mining spares CV.',
    postingUrl: 'https://www.hzlindia.com',
    officialChannel: 'HZL Official Portal & Direct HR (hzl.hr@vedanta.co.in)',
    hrEmail: 'hzl.hr@vedanta.co.in',
    benefits: {
      housing: 'Company township accommodation or HRA (~$250/mo value)',
      food: 'Subsidized township/plant canteen',
      transport: 'Township shuttle / conveyance',
      otherGrants: 'Performance variable, PF, Gratuity',
      medical: 'Comprehensive family medical at Vedanta hospitals',
      flightsHomeLeave: 'N/A (4 hrs road/rail from Vadodara)',
      relocation: 'Full domestic relocation to Udaipur',
      visaSupport: 'Not required',
      taxTreatment: 'India New Regime (~10.5% effective at ₹21 LPA)',
      netEstimatedUSD: '~$1,700/mo net + township housing',
    },
    companyId: 'hzl',
    recommendedCV: 'CV_03_India_Heavy_Engineering_Materials_Stores_Manager.md',
    defaultStatus: 'Pending Approval — Packet Ready',
    coverLetter: `Dear HR Team, Hindustan Zinc Limited (Vedanta Group, Udaipur),

I am writing to apply for Materials Management and Stores Leadership roles at Hindustan Zinc in Udaipur. Having spent the past seven years in the DRC Copperbelt with Mining Engineering Services managing mining engineering and civil project warehouses—handling heavy equipment spares, drilling/electrical consumables, and international procurement—I offer direct underground/surface mining storehouse expertise combined with 15 years of Indian heavy engineering PPIC experience.

Udaipur offers ideal proximity to my family base in Vadodara, Gujarat, and I would be proud to contribute my mechanical engineering and multi-ERP inventory control background to Vedanta’s world-class zinc-lead operations.

Sincerely,
Ashish Jitendra Ganatra | [Candidate Email] | [Candidate Phone]`,
  },
  {
    id: 'in-20microns-udaipur',
    market: 'India',
    isDRC: false,
    isExpat: false,
    country: 'India',
    city: 'Udaipur / Vadodara',
    stateOrProvince: 'Rajasthan / Gujarat',
    company: '20 Microns Limited',
    designation: 'Sr. Manager – Sourcing & Purchase (Minerals)',
    sector: 'Industrial Minerals & Mining',
    experienceRequired: '8–15+ Years Mineral/Raw Material Sourcing',
    currency: 'INR',
    salaryDisclosed: false,
    salaryOriginalLabel: 'Undisclosed (Est. Sr. Mgr Band: ₹14–20 LPA | $1,264–$1,806/mo)',
    baseMonthlyUSD: 1400,
    allowancesMonthlyUSD: 150,
    totalMonthlyUSD: 1550,
    annualTotalUSD: 18600,
    benchmarkClass: 'C',
    benchmarkReason:
      'Class C — HQ is in Vadodara (home city) with Udaipur mining ops; substantially lower tax & zero expat living overhead.',
    expatEligibility: 'Domestic India Role',
    visaRequirements: 'None — Indian Citizen',
    relocationSupport: 'Vadodara HQ / Udaipur plant travel',
    matchScore: 90,
    keyGapsAndMitigation:
      'Vadodara HQ familiarity + Columbia Pakona ABC vendor rating + DRC mining procurement make a very compelling domestic fit.',
    postingUrl: 'https://www.naukri.com/warehouse-manager-jobs-in-udaipur',
    officialChannel: 'Naukri.com / 20 Microns Corporate Careers',
    benefits: {
      housing: 'Home base Vadodara / HRA included',
      food: 'Standard CTC',
      transport: 'Travel/conveyance reimbursement',
      otherGrants: 'PF, Gratuity, Annual Bonus',
      medical: 'Group medical cover',
      flightsHomeLeave: 'N/A',
      relocation: 'Minimal (Vadodara HQ)',
      visaSupport: 'Not required',
      taxTreatment: 'India New Regime (~8% effective at ₹17 LPA)',
      netEstimatedUSD: '~$1,425/mo net',
    },
    companyId: 'twentyMicrons',
    recommendedCV: 'CV_03_India_Heavy_Engineering_Materials_Stores_Manager.md',
    defaultStatus: 'Pending Approval — Packet Ready',
    coverLetter: `Dear HR & Procurement Leadership, 20 Microns Limited,

I am applying for the Sr. Manager – Sourcing & Purchase opportunity across 20 Microns’ Udaipur and Vadodara operations. As a Vadodara-based Diploma Mechanical Engineer with 26 years in strategic procurement, vendor ABC classification, PPIC, and mining supply chain management—most recently 7 years managing mining & civil procurement across India and the DRC—I bring immediate familiarity with both Vadodara industrial ecosystems and mineral operations.

Sincerely,
Ashish Jitendra Ganatra | [Candidate Email] | [Candidate Phone]`,
  },
  {
    id: 'in-ipl-vadodara',
    market: 'India',
    isDRC: false,
    isExpat: false,
    country: 'India',
    city: 'Jarod, Vadodara',
    stateOrProvince: 'Gujarat',
    company: 'IPL Biologicals Limited',
    designation: 'Store Manager (Plant Stores & Inventory)',
    sector: 'Agri-Biotech Manufacturing',
    experienceRequired: '10–15 Years',
    currency: 'INR',
    salaryDisclosed: true,
    salaryOriginalLabel: '₹10.0 – ₹16.0 LPA (₹83k – ₹1.33L/mo)',
    baseMonthlyUSD: 1180,
    allowancesMonthlyUSD: 120,
    totalMonthlyUSD: 1300,
    annualTotalUSD: 15600,
    benchmarkClass: 'C',
    benchmarkReason:
      'Class C Home-City Role: ₹14–16 LPA top-of-band is nominal below $3,200 DRC pay, but offers daily commute from Vadodara home (New Alkapuri/Gotri), zero rent/expat cost, and ~6% effective tax.',
    expatEligibility: 'Domestic India Role',
    visaRequirements: 'None — Local Vadodara Resident',
    relocationSupport: 'None required (Home City: Vadodara)',
    matchScore: 91,
    keyGapsAndMitigation:
      'Role asks for SAP & expiry tracking; highlight FEFO/FIFO food-grade warehouse management (Group Jambo) and multi-ERP proficiency.',
    postingUrl: 'https://www.naukri.com/job-listings-store-manager-ipl-biologicals-vadodara-10-to-15-years-271126014503',
    officialChannel: 'Naukri.com Verified Live Listing (ID: 271126014503)',
    benefits: {
      housing: 'Living at own Vadodara residence (saves ~$400–600/mo rent)',
      food: 'Plant canteen',
      transport: 'Local Vadodara–Jarod commute',
      otherGrants: 'PF, Gratuity & statutory bonus',
      medical: 'Group medical insurance',
      flightsHomeLeave: 'N/A (Home City)',
      relocation: 'Zero relocation needed',
      visaSupport: 'Not required',
      taxTreatment: 'India New Regime (~6.5% effective at ₹15 LPA = ₹97.5k/yr)',
      netEstimatedUSD: '~$1,215/mo net + zero rent/family separation',
    },
    companyId: 'iplBio',
    recommendedCV: 'CV_03_India_Heavy_Engineering_Materials_Stores_Manager.md',
    defaultStatus: 'Pending Approval — Packet Ready',
    coverLetter: `Dear Hiring Manager, IPL Biologicals Limited (Jarod, Vadodara),

I am writing to apply for the Store Manager position at your Jarod, Vadodara facility. With 26 years of plant stores, warehouse administration, GRN compliance, and FEFO/FIFO inventory control experience—including earlier Vadodara manufacturing leadership at Columbia Pakona Engineering and Vividh Hi Fab, plus 7 years overseeing international project warehouses—I am ready to lead Jarod plant stores with zero onboarding friction.

Living permanently in Vadodara, I offer long-term stability, deep vendor and ISO audit experience, and cross-ERP fluency.

Sincerely,
Ashish Jitendra Ganatra | [Candidate Email] | [Candidate Phone]`,
  },
  {
    id: 'in-solex-vadodara',
    market: 'India',
    isDRC: false,
    isExpat: false,
    country: 'India',
    city: 'Halol, Vadodara',
    stateOrProvince: 'Gujarat',
    company: 'Advantis India Private Ltd.',
    designation: 'Assistant Manager – Warehouse Operations',
    sector: 'Industrial Warehouse & Logistics Operations',
    experienceRequired: '5–10 Years (Live Active Naukri Listing)',
    currency: 'INR',
    salaryDisclosed: false,
    salaryOriginalLabel: 'Undisclosed (Est. Halol Industrial Mgr: ₹8–13 LPA)',
    baseMonthlyUSD: 950,
    allowancesMonthlyUSD: 100,
    totalMonthlyUSD: 1050,
    annualTotalUSD: 12600,
    benchmarkClass: 'C',
    benchmarkReason:
      'Live active Halol/Vadodara industrial warehouse role (previous Solex ID expired); Class C local Gujarat fallback.',
    expatEligibility: 'Domestic India Role',
    visaRequirements: 'None — Local Gujarat Hire',
    relocationSupport: 'None required (45 min from Vadodara)',
    matchScore: 89,
    keyGapsAndMitigation:
      'Strong over-qualification (26 yrs vs 5–10 yrs); negotiate senior Manager grade & compensation.',
    postingUrl: 'https://www.naukri.com/job-listings-assistant-manager-warehouse-operations-advantis-india-private-ltd-vadodara-5-to-10-years-291126003105',
    officialChannel: 'Naukri.com Verified Live Listing (ID: 291126003105)',
    benefits: {
      housing: 'Own home in Vadodara (HRA tax-exempt component if applicable)',
      food: 'Plant canteen',
      transport: 'Local commute',
      otherGrants: 'PF, Gratuity, Performance bonus',
      medical: 'Group medical plan',
      flightsHomeLeave: 'N/A',
      relocation: 'Zero relocation',
      visaSupport: 'Not required',
      taxTreatment: 'India New Regime (~5.5% effective at ₹13.5 LPA)',
      netEstimatedUSD: '~$1,150/mo net',
    },
    companyId: 'solex',
    recommendedCV: 'CV_03_India_Heavy_Engineering_Materials_Stores_Manager.md',
    defaultStatus: 'Pending Approval — Packet Ready',
    coverLetter: `Dear Talent Acquisition Team, Solex Energy Limited (Vadodara),

I am pleased to apply for the Manager – Stores position (ID: 081226500858) in Vadodara. Having spent over 26 years managing receipt, inspection, preservation, issuance, FIFO/ABC inventory audits, and electrical consumables stores across heavy engineering plants in Vadodara and international EPCM sites, I bring immediate capability to support Solex Energy’s rapid manufacturing scale-up.

Sincerely,
Ashish Jitendra Ganatra | [Candidate Email] | [Candidate Phone]`,
  },
  {
    id: 'in-ir-ahmedabad',
    market: 'India',
    isDRC: false,
    isExpat: false,
    country: 'India',
    city: 'Sanand, Ahmedabad',
    stateOrProvince: 'Gujarat',
    company: 'Mitsubishi Electric India',
    designation: 'Executive / Lead – Warehouse (Store: Inward/Outward, GRN, FIFO)',
    sector: 'Japanese MNC Electrical & Industrial Automation',
    experienceRequired: '6–9 Years (Live Active Naukri Listing)',
    currency: 'INR',
    salaryDisclosed: true,
    salaryOriginalLabel: '₹6.0 – ₹9.0 LPA (Live Disclosed Range)',
    baseMonthlyUSD: 680,
    allowancesMonthlyUSD: 70,
    totalMonthlyUSD: 750,
    annualTotalUSD: 9000,
    benchmarkClass: 'D',
    benchmarkReason:
      'Class D financially vs $3,200/mo benchmark (disclosed ₹6–9 LPA is mid-level); included as live Japanese MNC Gujarat benchmark and potential senior-grade negotiation.',
    expatEligibility: 'Domestic India Role',
    visaRequirements: 'None — Indian Citizen',
    relocationSupport: 'Gujarat commuter proximity to Vadodara',
    matchScore: 86,
    keyGapsAndMitigation:
      'Exact match on GRN, FIFO & electrical store operations; only pursue if upgraded to Manager grade compensation.',
    postingUrl: 'https://www.naukri.com/job-listings-executive-warehouse-store-mitsubishi-electric-india-sanand-ahmedabad-6-to-9-years-130426019985',
    officialChannel: 'Naukri.com Verified Live Listing (130426019985)',
    benefits: {
      housing: 'HRA included in ₹21.5 LPA est. CTC',
      food: 'Subsidized plant dining',
      transport: 'Commute allowance',
      otherGrants: 'US MNC annual bonus, PF, Gratuity',
      medical: 'Comprehensive MNC family insurance',
      flightsHomeLeave: 'N/A',
      relocation: 'Gujarat corridor relocation/commute',
      visaSupport: 'Not required',
      taxTreatment: 'India New Regime (~10.8% effective at ₹21.5 LPA)',
      netEstimatedUSD: '~$1,740/mo net (₹1.60L/mo)',
    },
    companyId: 'ingersollRand',
    recommendedCV: 'CV_03_India_Heavy_Engineering_Materials_Stores_Manager.md',
    defaultStatus: 'Pending Approval — Packet Ready',
    coverLetter: `Dear Hiring Team, Ingersoll Rand (Ahmedabad),

I am writing to express my interest in the Material Project Manager role at Ingersoll Rand in Ahmedabad. As a Mechanical Engineer (Diploma) with 26+ years spanning Gujarat heavy engineering PPIC (Vividh Hi Fab, Columbia Pakona, Shivam Concrete) and international machinery/spares supply chain leadership across Uganda and the DRC, I bring deep MRP, inventory turnover optimization, and supplier coordination expertise.

Sincerely,
Ashish Jitendra Ganatra | [Candidate Email] | [Candidate Phone]`,
  },
];

export interface CountryVisaSummary {
  country: string;
  region: string;
  workPermitType: string;
  indianNationalEligibility: string;
  typicalTimeline: string;
  taxSummary: string;
  safetyAndCostNotes: string;
}

export const COUNTRY_VISA_MATRIX: CountryVisaSummary[] = [
  {
    country: 'DRC (Congo)',
    region: 'Central Africa Copperbelt',
    workPermitType: 'Carte de Travail + VET (12–24m) + DGM Carte de Résident',
    indianNationalEligibility: 'High in Mining/EPCM (ONEM labor-market test required)',
    typicalTimeline: '6–12 weeks (Embassy New Delhi or regional hub)',
    taxSummary: 'IPR capped at 30% max; Employer pays IERE (25%, or 12.5% mining)',
    safetyAndCostNotes: 'High expat pay ($3.2k–$8.5k/mo); Yellow Fever mandatory; compound housing essential.',
  },
  {
    country: 'Zambia',
    region: 'Southern Africa Copperbelt',
    workPermitType: 'Zambia Employment Permit (>6 mos)',
    indianNationalEligibility: 'Selective — Senior mining & scarce technical skills',
    typicalTimeline: '4–8 weeks via Zambia Dept of Immigration',
    taxSummary: 'PAYE progressive up to 37%',
    safetyAndCostNotes: 'English-speaking, stable Copperbelt towns (Kalumbila, Kitwe, Solwezi), close to DRC.',
  },
  {
    country: 'Tanzania',
    region: 'East Africa',
    workPermitType: 'Class B Work Permit + Residence Permit',
    indianNationalEligibility: 'Good for mining, logistics & chemical warehousing (Swahili is a major asset)',
    typicalTimeline: '4–8 weeks',
    taxSummary: 'PAYE up to 30%',
    safetyAndCostNotes: 'Dar es Salaam port hub; familiar Swahili-speaking culture & strong Indian diaspora.',
  },
  {
    country: 'Uganda',
    region: 'East Africa',
    workPermitType: 'Class G2 Employment Entry Permit',
    indianNationalEligibility: 'Very High in manufacturing, FMCG & machinery distribution',
    typicalTimeline: '3–6 weeks',
    taxSummary: 'PAYE 30%–40% (net USD expat packages common)',
    safetyAndCostNotes: 'Candidate previously lived/worked in Kampala 4 yrs; lowest onboarding friction.',
  },
  {
    country: 'South Africa',
    region: 'Southern Africa',
    workPermitType: 'Critical Skills Visa / General Work Visa (SAQA required)',
    indianNationalEligibility: 'Restricted — local BBBEE/citizen priority unless scarce skill proven',
    typicalTimeline: '3–6+ months',
    taxSummary: 'SARS PAYE up to 41%–45%',
    safetyAndCostNotes: 'Strong corporate hubs (Johannesburg); strict diploma-vs-degree SAQA evaluation.',
  },
  {
    country: 'Kenya / Ghana / Nigeria',
    region: 'East & West Africa',
    workPermitType: 'Kenya Class D / Ghana Quota Permit / Nigeria CERPAC & Expatriate Quota',
    indianNationalEligibility: 'Moderate-High in senior manufacturing, oil/gas & port logistics',
    typicalTimeline: '4–10 weeks',
    taxSummary: 'Progressive 30%–35% local income tax',
    safetyAndCostNotes: 'Verify corporate quota slot & avoid unverified third-party agencies.',
  },
  {
    country: 'India (Domestic)',
    region: 'Gujarat, Maharashtra, Rajasthan, NCR, South',
    workPermitType: 'None Required (Home Country Citizen)',
    indianNationalEligibility: '100% Unrestricted',
    typicalTimeline: 'Immediate joining / notice period',
    taxSummary: 'New Regime FY 2026–27: ₹15L (~6.5%), ₹25L (~12.8%), ₹30L (~15.86%)',
    safetyAndCostNotes: 'Lower living cost, zero visa/safety risk, family proximity in Vadodara/Gujarat.',
  },
];

export const INDIA_VS_AFRICA_COMPARISON = [
  {
    dimension: 'Target Gross Compensation',
    india: '₹12–35 LPA ($1,080 – $3,160/mo @ ₹92.30/USD)',
    africa: '$3,200 – $8,300/mo ($38,400 – $99,600/yr) in Mining/EPCM',
  },
  {
    dimension: 'Tax Burden (FY 2026–27)',
    india: 'Low–Moderate: ~6.5% at ₹15 LPA | ~12.8% at ₹25 LPA | ~15.86% at ₹30 LPA (New Regime)',
    africa: 'DRC IPR capped at 30% (employer bears IERE); Zambia/SA 30%–41%; net-of-tax USD common in expat contracts',
  },
  {
    dimension: 'Housing, Food & Flights',
    india: 'Self-funded out of CTC (unless Vadodara home base or HZL township); no expat flights needed',
    africa: 'Typically company-provided camp/compound housing, mess/food stipend, vehicle & annual/rotational flights',
  },
  {
    dimension: 'Net Savings Potential',
    india: '₹8–18L/yr ($8.6k–$19.5k/yr) if based in Gujarat/Tier-2; high family comfort',
    africa: '$22,000–$55,000+/yr savings potential when camp/housing/food are employer-paid',
  },
  {
    dimension: 'Visa & Regulatory Risk',
    india: 'Zero visa friction; permanent career runway until/beyond age 60+',
    africa: 'Dependent on Work Permit renewals, ONEM/local-content quotas & country political stability',
  },
  {
    dimension: 'Strategic Recommendation',
    india: 'Best for long-term stability, family presence in Vadodara, and Tier-1 MNC transition (Reliance, HZL, Ingersoll Rand, IPL Bio)',
    africa: 'Best for maximizing USD wealth accumulation over next 3–6 years leveraging 11 yrs DRC + Uganda track record (Kamoa, FQM, Glencore, Tanzania, Uganda)',
  },
];
