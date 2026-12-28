export type WorkMode = "Remote" | "Hybrid" | "On-site";

export type JobType = "Full-time" | "Contract" | "Part-time" | "Internship";

export type JobLevel =
  | "Fresher"
  | "Junior"
  | "Mid-level"
  | "Senior"
  | "Staff"
  | "Lead"
  | "Founding";

export interface Job {
  id?: string;
  slug: string;
  title: string;
  company: string;
  location: string;
  country?: string;
  workMode: WorkMode;
  type: JobType;
  level: JobLevel;
  salary?: string;
  description: string;
  requirements: string[];
  applyUrl: string;
  applyLinks?: Array<{ label: string; url: string }>;
  postedAt: string; // ISO date string: YYYY-MM-DD
  expiresAt?: string; // Optional ISO date string: YYYY-MM-DD
  isPremium?: boolean;
  hrContact?: string;
  eligibleBatches?: string[];
  telegramBroadcasted?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

/**
 * Add a new job by appending one object to this array.
 * Pages, sitemap, JSON-LD, and Open Graph images update automatically at build time.
 */
export const jobs: Job[] = [
  {
    slug: "accenture-order-to-cash-operations-new-associate-bengaluru",
    title: "Order to Cash Operations New Associate",
    company: "Accenture",
    location: "Bengaluru, India",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    isPremium: true,
    eligibleBatches: ["0–1 year (Freshers)", "B.Com"],
    description:
      "Accenture is hiring B.Com freshers (0–1 year experience) for the Order to Cash Operations New Associate role in Bengaluru, handling billing, collections, and cash application workflows.",
    requirements: [
      "Experience: 0–1 year (Freshers)",
      "Qualification: B.Com graduates",
      "Skills: Accounting basics, Excel, attention to detail",
      "Location: Bengaluru, India",
    ],
    applyUrl:
      "https://accenture.wd103.myworkdayjobs.com/AccentureCareers/job/Bengaluru/Order-to-Cash-Operations-New-Associate_AIOC-S01681309-1",
    postedAt: "2026-12-28",
  },
  {
    slug: "accenture-customer-service-new-associate-pune",
    title: "Customer Service New Associate",
    company: "Accenture",
    location: "Pune, India",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    isPremium: true,
    eligibleBatches: ["0–1 year (Freshers)", "Any Graduate"],
    description:
      "Accenture is hiring freshers (0–1 year experience, any graduate) for the Customer Service New Associate role in Pune supporting retirement services and record keeping.",
    requirements: [
      "Experience: 0–1 year (Freshers)",
      "Qualification: Any Graduate",
      "Skills: Spoken English, customer handling, typing",
      "Location: Pune, India",
    ],
    applyUrl:
      "https://accenture.wd103.myworkdayjobs.com/AccentureCareers/job/Pune/Customer-Service-New-Associate_AIOC-S01681261-1",
    postedAt: "2026-12-28",
  },
  {
    slug: "sanofi-scientific-sales-executive-new-delhi",
    title: "Scientific Sales Executive",
    company: "Sanofi",
    location: "New Delhi, India",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    isPremium: true,
    eligibleBatches: ["Freshers"],
    description:
      "Sanofi is hiring a Scientific Sales Executive in New Delhi to explain medicines to doctors and healthcare staff. Both freshers and candidates with prior pharma sales experience can apply.",
    requirements: [
      "Experience: Freshers accepted or prior pharma sales experience",
      "Skills: Communication, sales basics, MS Excel",
      "Location: New Delhi, India",
    ],
    applyUrl:
      "https://jobs.sanofi.com/en/job/new-delhi/scientific-sales-executive/2649/48151239808",
    postedAt: "2026-12-28",
  },
  {
    slug: "ulook-associate-founders-office-bengaluru",
    title: "Associate – Founder's Office",
    company: "ULOOK",
    location: "Bengaluru, India",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    isPremium: true,
    eligibleBatches: ["0–3 years (Freshers)", "Business / Commerce / Engineering"],
    description:
      "ULOOK is hiring an Associate – Founder's Office in Bengaluru for research, planning, and cross-functional follow-ups at a satellite technology company.",
    requirements: [
      "Experience: 0–3 years (Freshers can apply)",
      "Qualification: Bachelor's degree in business, commerce, or engineering",
      "Skills: Research, spreadsheets, writing",
      "Location: Bengaluru, India",
    ],
    applyUrl: "https://ulook.keka.com/careers/jobdetails/1284",
    postedAt: "2026-12-28",
  },
  {
    slug: "pwc-acceleration-center-associate-audit-assurance-kolkata",
    title: "Associate – Audit & Assurance (Specialised Services)",
    company: "PwC Acceleration Center",
    location: "Kolkata, India",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    isPremium: true,
    eligibleBatches: ["0–2 years (Freshers)", "Accounting / CA Inter"],
    description:
      "PwC Acceleration Center is hiring freshers (0–2 years) for Associate – Audit & Assurance (Specialised Services) in Kolkata.",
    requirements: [
      "Experience: 0–2 years (Freshers can apply)",
      "Qualification: Bachelor's degree in accounting/similar, or CA Inter",
      "Skills: Accounting basics, Excel, attention to detail",
      "Location: Kolkata, India",
    ],
    applyUrl: "https://www.linkedin.com/jobs/view/4463066098",
    postedAt: "2026-12-28",
  },
  {
    slug: "accenture-order-to-cash-operations-new-associate-gurugram",
    title: "Order to Cash Operations New Associate",
    company: "Accenture",
    location: "Gurugram, India",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    isPremium: true,
    eligibleBatches: ["0–1 year (Freshers)", "B.Com"],
    description:
      "Accenture is hiring B.Com freshers (0–1 year) for Order to Cash Operations New Associate in Gurugram focused on account reconciliation.",
    requirements: [
      "Experience: 0–1 year (Freshers)",
      "Qualification: B.Com graduates",
      "Skills: Accounting basics, Excel, attention to detail",
      "Location: Gurugram, India",
    ],
    applyUrl: "https://www.linkedin.com/jobs/view/4505513588",
    postedAt: "2026-12-28",
  },
  {
    slug: "abb-accounting-reporting-analyst-payables-bengaluru",
    title: "Accounting & Reporting Analyst – Payables",
    company: "ABB",
    location: "Bengaluru, India",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    isPremium: true,
    eligibleBatches: ["0–2 years (Freshers)"],
    description:
      "ABB is hiring an Accounting & Reporting Analyst – Payables (0–2 years, freshers can apply) in Bengaluru handling accounts payable, journal entries, and SAP.",
    requirements: [
      "Experience: 0–2 years (Freshers can apply)",
      "Skills: SAP basics, accounts payable, Excel",
      "Location: Bengaluru, India",
    ],
    applyUrl: "https://www.linkedin.com/jobs/view/4479886442",
    postedAt: "2026-12-28",
  },
  {
    slug: "ecolab-fixed-asset-analyst-i-pune",
    title: "Fixed Asset Analyst I",
    company: "Ecolab",
    location: "Pune, India",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    isPremium: true,
    eligibleBatches: ["Entry level", "Accounting / Finance"],
    description:
      "Ecolab is hiring an entry-level Fixed Asset Analyst I in Pune (2 years preferred, not required) for candidates with a Bachelor's degree in accounting or finance.",
    requirements: [
      "Experience: Entry level (2 years preferred, not required)",
      "Qualification: Bachelor's degree in accounting or finance",
      "Skills: Accounting basics, Excel, attention to detail",
      "Location: Pune, India",
    ],
    applyUrl: "https://www.linkedin.com/jobs/view/4456744438",
    postedAt: "2026-12-28",
  },
  {
    slug: "ey-associate-analyst-indirect-tax-gurugram",
    title: "Associate Analyst – Indirect Tax",
    company: "EY",
    location: "Gurugram, India",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    isPremium: true,
    eligibleBatches: ["0–1 year", "Qualified CA"],
    description:
      "EY is hiring Qualified Chartered Accountants (0–1 year) as Associate Analyst – Indirect Tax in Gurugram working on GST compliance and tax research.",
    requirements: [
      "Experience: 0–1 year (Qualified CA only)",
      "Skills: GST, tax research, Excel",
      "Location: Gurugram, India",
    ],
    applyUrl: "https://www.linkedin.com/jobs/view/4443690646",
    postedAt: "2026-12-28",
  },
  {
    slug: "ey-analyst-global-tax-compliance-reporting-gurugram",
    title: "Analyst – Global Tax Compliance & Reporting",
    company: "EY",
    location: "Gurugram, India",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    isPremium: true,
    eligibleBatches: ["0–4 years", "Qualified CA"],
    description:
      "EY is hiring Qualified Chartered Accountants (0–4 years) for Analyst – Global Tax Compliance & Reporting in Gurugram.",
    requirements: [
      "Experience: 0–4 years (Qualified CA only)",
      "Skills: Income tax, litigation basics, Excel",
      "Location: Gurugram, India",
    ],
    applyUrl: "https://www.linkedin.com/jobs/view/4455605636",
    postedAt: "2026-12-28",
  },
  {
    slug: "ambit-collective-internal-audit-entry-position-mumbai",
    title: "Internal Audit – Entry Position",
    company: "Ambit Collective LLP",
    location: "Mumbai / Navi Mumbai / Thane, India",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    isPremium: true,
    eligibleBatches: ["0–2 years (Freshers)", "Commerce / Finance / Management"],
    description:
      "Ambit Collective LLP is hiring freshers (0–2 years) for an Internal Audit – Entry Position across Mumbai, Navi Mumbai, and Thane.",
    requirements: [
      "Experience: 0–2 years (Freshers can apply)",
      "Qualification: Degree in commerce, finance, accounting, or management",
      "Skills: Accounting basics, Excel, attention to detail",
      "Location: Mumbai / Navi Mumbai / Thane, India",
    ],
    applyUrl: "https://www.linkedin.com/jobs/view/4505517279",
    postedAt: "2026-12-28",
  },
  {
    slug: "eclerx-analyst-kyc-chandigarh",
    title: "Analyst – KYC",
    company: "eClerx",
    location: "Chandigarh, India",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    isPremium: true,
    eligibleBatches: ["Entry level"],
    description:
      "eClerx is hiring an entry-level Analyst – KYC in Chandigarh to manage customer identity checks for financial clients.",
    requirements: [
      "Experience: Entry level",
      "Skills: Attention to detail, Excel, English communication",
      "Location: Chandigarh, India",
    ],
    applyUrl: "https://www.linkedin.com/jobs/view/4309027206",
    postedAt: "2026-12-28",
  },
  {
    slug: "bill-gosling-outsourcing-associate-ecommerce-data-jaipur",
    title: "Associate – E-commerce Data",
    company: "Bill Gosling Outsourcing",
    location: "Jaipur, India",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    isPremium: true,
    eligibleBatches: ["Entry level"],
    description:
      "Bill Gosling Outsourcing is hiring an entry-level Associate – E-commerce Data in Jaipur with paid training provided.",
    requirements: [
      "Experience: Entry level (paid training provided)",
      "Skills: Data accuracy, MS Office, communication",
      "Location: Jaipur, India",
    ],
    applyUrl: "https://www.linkedin.com/jobs/view/4504476386",
    postedAt: "2026-12-28",
  },
  {
    slug: "factori-management-trainee-bengaluru",
    title: "Management Trainee",
    company: "factori.com",
    location: "Bengaluru, India",
    workMode: "On-site",
    type: "Internship",
    level: "Fresher",
    salary: "₹25,000 / month (6-month training)",
    isPremium: true,
    eligibleBatches: ["Freshers", "Graduates / Postgraduates / MBA"],
    description:
      "factori.com is hiring immediate-joiner freshers (graduates or postgraduates including MBA) for a 6-month Management Trainee program in Bengaluru.",
    requirements: [
      "Experience: Freshers welcome (degree completed, immediate joiner)",
      "Qualification: Graduates or postgraduates, including MBA",
      "Stipend: ₹25,000 / month in training (6 months)",
      "Skills: Communication, Excel, coordination",
    ],
    applyUrl: "https://www.linkedin.com/jobs/view/4504748645",
    postedAt: "2026-12-28",
  },
  {
    slug: "thames-tiger-graduate-management-trainee-bengaluru",
    title: "Graduate Management Trainee",
    company: "Thames & Tiger",
    location: "Bengaluru, India",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    salary: "₹25,000 – ₹35,000 / month + incentives",
    isPremium: true,
    eligibleBatches: ["Freshers", "Any Graduate"],
    description:
      "Thames & Tiger is hiring freshers (any graduate) for Graduate Management Trainee in Bengaluru focused on in-person marketing, customer sales, and team-lead training.",
    requirements: [
      "Experience: Freshers (Any graduate)",
      "Compensation: ₹25,000 – ₹35,000 / month + incentives",
      "Skills: Communication, sales basics, MS Excel",
      "Location: Bengaluru, India",
    ],
    applyUrl: "https://www.linkedin.com/jobs/view/4502159236",
    postedAt: "2026-12-28",
  },
  {
    slug: "nobroker-calling-sales-executive-freshers-bengaluru",
    title: "Calling Sales Executive (Freshers)",
    company: "NoBroker",
    location: "Bengaluru, India",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    isPremium: true,
    eligibleBatches: ["Freshers", "12th Pass / Diploma / Graduate"],
    description:
      "NoBroker is hiring freshers (12th pass, diploma, or degree holders) as Calling Sales Executive in Bengaluru.",
    requirements: [
      "Experience: Freshers",
      "Qualification: 12th pass or diploma (degree helps)",
      "Skills: Communication, sales basics, MS Excel",
      "Location: Bengaluru, India",
    ],
    applyUrl: "https://www.linkedin.com/jobs/view/4505519745",
    postedAt: "2026-12-28",
  },
  {
    slug: "dhanalaxmi-trends-trainee-fashion-designer-indore",
    title: "Trainee Fashion Designer",
    company: "Dhanalaxmi Trends",
    location: "Indore, India",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    isPremium: true,
    eligibleBatches: ["Freshers", "Fashion / Textile Design"],
    description:
      "Dhanalaxmi Trends is hiring freshers with a degree or diploma in fashion or textile design for Trainee Fashion Designer in Indore with CAD training provided.",
    requirements: [
      "Experience: Freshers (CAD training provided)",
      "Qualification: Degree or diploma in fashion or textile design",
      "Skills: Fabric basics, sketching, sampling",
      "Location: Indore, India",
    ],
    applyUrl: "https://www.linkedin.com/jobs/view/4504281883",
    postedAt: "2026-12-28",
  },
  {
    slug: "studio-marvel-graphic-designer-trainee-chennai",
    title: "Graphic Designer Trainee (5 openings)",
    company: "Studio Marvel",
    location: "Chennai, India",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    salary: "₹1.5 – ₹2 LPA",
    isPremium: true,
    eligibleBatches: ["0–1 year (Freshers)", "No degree needed"],
    description:
      "Studio Marvel is hiring 5 Graphic Designer Trainees in Chennai (0–1 year freshers, no degree needed) to work on custom wallpaper artwork.",
    requirements: [
      "Experience: 0–1 year (Freshers, no degree needed)",
      "CTC: ₹1.5 – ₹2 LPA",
      "Skills: Photoshop, colour correction, print basics",
      "Location: Chennai, India",
    ],
    applyUrl:
      "https://www.naukri.com/job-listings-graphic-designer-trainee-studio-marvel-chennai-0-to-1-years-261226006638",
    postedAt: "2026-12-28",
  },
  {
    slug: "zander-innovations-operations-executive-mumbai",
    title: "Operations Executive",
    company: "Zander Innovations",
    location: "Mumbai, India",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    salary: "₹2.4 – ₹2.64 LPA",
    isPremium: true,
    eligibleBatches: ["0–2 years (Freshers)", "Any Graduate"],
    description:
      "Zander Innovations is hiring freshers (0–2 years, any graduate with Hindi and English) as Operations Executive in Mumbai handling client coordination and field work.",
    requirements: [
      "Experience: 0–2 years (Freshers can apply)",
      "Qualification: Any graduate, Hindi and English",
      "CTC: ₹2.4 – ₹2.64 LPA",
      "Skills: Coordination, communication, MS Office",
    ],
    applyUrl:
      "https://www.naukri.com/job-listings-operations-executive-zander-innovations-mumbai-all-areas-0-to-2-years-271226003949",
    postedAt: "2026-12-28",
  },
  {
    slug: "team4-life-spaces-technical-customer-relations-executive-hyderabad",
    title: "Technical Customer Relations Executive",
    company: "Team4 Life Spaces",
    location: "Hyderabad (Manikonda), India",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    isPremium: true,
    eligibleBatches: ["0–2 years (Freshers)", "Diploma / B.Tech Civil"],
    description:
      "Team4 Life Spaces is hiring a Technical Customer Relations Executive (0–2 years, diploma or B.Tech Civil) in Hyderabad (Manikonda) to answer home buyers' technical questions.",
    requirements: [
      "Experience: 0–2 years (Freshers can apply)",
      "Qualification: Diploma or B.Tech Civil",
      "Skills: Civil engineering basics, customer handling, MS Office",
      "Location: Hyderabad (Manikonda), India",
    ],
    applyUrl:
      "https://www.naukri.com/job-listings-technical-cre-team4-life-spaces-elite-llp-hyderabad-0-to-2-years-271226003436",
    postedAt: "2026-12-28",
  },
  {
    slug: "fiwe-operations-executive-fresher-new-delhi",
    title: "Operations Executive (Fresher)",
    company: "Federation of Indian Women Entrepreneurs",
    location: "New Delhi (Saket), India",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    salary: "₹2 – ₹3.5 LPA",
    isPremium: true,
    eligibleBatches: ["0–1 year (Freshers)"],
    description:
      "Federation of Indian Women Entrepreneurs is hiring an Operations Executive (Fresher, 0–1 year) in New Delhi (Saket) to coordinate assessments and prepare reports.",
    requirements: [
      "Experience: 0–1 year (Freshers)",
      "CTC: ₹2 – ₹3.5 LPA",
      "Skills: MS Excel, email writing, coordination",
      "Location: New Delhi (Saket), India",
    ],
    applyUrl:
      "https://www.naukri.com/job-listings-operations-executive-fresher-south-delhi-saket-federation-of-indian-women-entrepreneurs-new-delhi-0-to-1-years-061122002285",
    postedAt: "2026-12-28",
  },
  {
    slug: "nile-hospitality-data-entry-operator-gandhidham",
    title: "Data Entry Operator",
    company: "Nile Hospitality",
    location: "Gandhidham, India",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    salary: "₹1.44 – ₹1.8 LPA",
    isPremium: true,
    eligibleBatches: ["0–1 year (Freshers)", "12th Pass"],
    description:
      "Nile Hospitality is hiring a Data Entry Operator in Gandhidham (0–1 year freshers, 12th pass eligible).",
    requirements: [
      "Experience: 0–1 year (Freshers; 12th pass can apply)",
      "CTC: ₹1.44 – ₹1.8 LPA",
      "Skills: Typing, data accuracy, MS Office",
      "Location: Gandhidham, India",
    ],
    applyUrl:
      "https://www.naukri.com/job-listings-data-entry-operator-nile-hospitality-llp-gandhidham-0-to-1-years-281226001699",
    postedAt: "2026-12-28",
  },
  {
    slug: "rigved-technologies-data-entry-executive-navi-mumbai",
    title: "Data Entry Executive",
    company: "Rigved Technologies",
    location: "Navi Mumbai, India",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    salary: "₹1 – ₹2.75 LPA",
    isPremium: true,
    eligibleBatches: ["0–5 years (Freshers)", "12th Pass / Graduate"],
    description:
      "Rigved Technologies is hiring a Data Entry Executive in Navi Mumbai (0–5 years, freshers can apply) to enter financial and customer data.",
    requirements: [
      "Experience: 0–5 years (Freshers can apply)",
      "Qualification: 12th pass (degree preferred)",
      "CTC: ₹1 – ₹2.75 LPA",
      "Skills: Typing, MS Office, data accuracy",
    ],
    applyUrl:
      "https://www.naukri.com/job-listings-data-entry-executive-rigved-technologies-navi-mumbai-0-to-5-years-011026036726",
    postedAt: "2026-12-28",
  },
  {
    slug: "updater-services-cold-calling-executive-freshers-remote-dispur",
    title: "Cold Calling Executive (Freshers)",
    company: "Updater Services (UDS)",
    location: "Dispur, India (Remote)",
    workMode: "Remote",
    type: "Full-time",
    level: "Fresher",
    isPremium: true,
    eligibleBatches: ["0 years (Freshers)", "Any Graduate"],
    description:
      "Updater Services (UDS) is hiring fresher graduates (0 years experience) as Remote Cold Calling Executive (Dispur) for outbound customer outreach.",
    requirements: [
      "Experience: 0 years (Freshers; Any graduate)",
      "Work Mode: Remote (Dispur)",
      "Skills: Communication, sales basics, MS Excel",
    ],
    applyUrl:
      "https://www.naukri.com/job-listings-fresher-cold-calling-updater-services-uds-dispur-0-to-0-years-261226007196",
    postedAt: "2026-12-28",
  },
  {
    slug: "nobroker-field-sales-executive-bengaluru-hyderabad-chennai",
    title: "Field Sales Executive (20 openings)",
    company: "NoBroker",
    location: "Bengaluru / Hyderabad / Chennai, India",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    salary: "₹2 – ₹2.75 LPA",
    isPremium: true,
    eligibleBatches: ["0–1 year (Freshers)", "Any Graduate"],
    description:
      "NoBroker is hiring 20 Field Sales Executives (0–1 year freshers, any graduate) across Bengaluru, Hyderabad, and Chennai to meet and call property owners.",
    requirements: [
      "Experience: 0–1 year (Freshers; Any graduate)",
      "CTC: ₹2 – ₹2.75 LPA",
      "Skills: Communication, sales basics, MS Excel",
      "Location: Bengaluru / Hyderabad / Chennai, India",
    ],
    applyUrl:
      "https://www.naukri.com/job-listings-field-sales-executive-nobroker-hyderabad-chennai-bengaluru-0-to-1-years-261226007300",
    postedAt: "2026-12-28",
  },
  {
    slug: "seer-minds-telecalling-executive-mumbai",
    title: "Telecalling Executive (10 openings)",
    company: "Seer Minds",
    location: "Mumbai (Andheri East), India",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    salary: "₹2 – ₹2.5 LPA",
    isPremium: true,
    eligibleBatches: ["0–2 years (Freshers)", "Any Graduate"],
    description:
      "Seer Minds is hiring 10 Telecalling Executives (0–2 years freshers, any graduate) in Mumbai (Andheri East) handling calls for a fasteners and metal parts business.",
    requirements: [
      "Experience: 0–2 years (Freshers can apply; Any graduate)",
      "CTC: ₹2 – ₹2.5 LPA",
      "Skills: Communication, sales basics, MS Excel",
      "Location: Mumbai (Andheri East), India",
    ],
    applyUrl:
      "https://www.naukri.com/job-listings-telecalling-executive-seer-minds-mumbai-0-to-2-years-261226003999",
    postedAt: "2026-12-28",
  },
  {
    slug: "bvg-india-promoter-airport-food-beverage-navi-mumbai",
    title: "Promoter – Airport Food & Beverage (9 openings)",
    company: "BVG India",
    location: "Navi Mumbai, India",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    salary: "₹1.75 – ₹2 LPA",
    isPremium: true,
    eligibleBatches: ["0–3 years (Freshers)", "No degree needed"],
    description:
      "BVG India is hiring 9 Promoters – Airport Food & Beverage in Navi Mumbai (0–3 years, freshers can apply, no degree needed) for airport gate sales.",
    requirements: [
      "Experience: 0–3 years (Freshers can apply; No degree needed)",
      "CTC: ₹1.75 – ₹2 LPA",
      "Skills: Communication, sales basics, MS Excel",
      "Location: Navi Mumbai, India",
    ],
    applyUrl:
      "https://www.naukri.com/job-listings-promoter-freshers-bvg-india-navi-mumbai-0-to-3-years-271226003757",
    postedAt: "2026-12-28",
  },
  {
    slug: "dataweave-qa-associate-product-matching-walkin-bengaluru",
    title: "QA Associate – Product Matching (Contract)",
    company: "DataWeave (InfoWeave)",
    location: "Bengaluru (Hulimavu), India",
    workMode: "On-site",
    type: "Contract",
    level: "Fresher",
    isPremium: true,
    eligibleBatches: ["0–1 year (Freshers)", "Graduates"],
    description:
      "DataWeave (InfoWeave) is hosting a Walk-in Drive on 29 December (11:00 AM–1:00 PM) at 3rd Floor, B Windsor, 75 Bannerghatta Road, opposite Christ University, Hulimavu, Bengaluru 560076 for non-coding QA Associate – Product Matching.",
    requirements: [
      "Experience: 0–1 year (Freshers; Graduates)",
      "Walk-in: 29 December, 11:00 AM–1:00 PM at 3rd Floor, B Windsor, 75 Bannerghatta Road, Hulimavu, Bengaluru 560076",
      "Skills: Attention to detail, Excel, internet research",
    ],
    applyUrl:
      "https://www.naukri.com/job-listings-walkin-interview-qa-associate-contract-dataweave-29th-december-infoweave-bengaluru-0-to-1-years-271226003928",
    postedAt: "2026-12-28",
  },
  {
    slug: "osource-india-accounts-executive-walkin-navi-mumbai",
    title: "Accounts Executive (10 openings)",
    company: "Osource India",
    location: "Navi Mumbai (Mahape), India",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    salary: "₹2.5 – ₹3.5 LPA",
    isPremium: true,
    eligibleBatches: ["0–5 years (Freshers)", "B.Com"],
    description:
      "Osource India is hosting a Walk-in Drive (28–30 December, 11:00 AM–4:00 PM) at Rupa Solitaire, A Wing, 5th Floor, Office 517–518, Millennium Business Park, Mahape, Navi Mumbai 400710 for 10 Accounts Executive openings.",
    requirements: [
      "Experience: 0–5 years (Freshers can apply); B.Com",
      "Walk-in: 28–30 December, 11:00 AM–4:00 PM at Rupa Solitaire, Mahape, Navi Mumbai 400710",
      "CTC: ₹2.5 – ₹3.5 LPA",
      "Skills: Accounts payable, TDS, GST, Excel",
    ],
    applyUrl:
      "https://www.naukri.com/job-listings-accounts-executive-sr-accounts-executive-osource-india-thane-navi-mumbai-mumbai-all-areas-0-to-5-years-251126029329",
    postedAt: "2026-12-28",
  },
  {
    slug: "infinx-apprentice-trainee-payment-posting-walkin-madurai",
    title: "Apprentice Trainee – Payment Posting (50 openings)",
    company: "Infinx",
    location: "Madurai, India",
    workMode: "On-site",
    type: "Internship",
    level: "Fresher",
    isPremium: true,
    eligibleBatches: ["Any Graduate"],
    description:
      "Infinx is conducting a Walk-in Drive (29 December–15 January, 10:00 AM–4:00 PM) at Elcot IT Park, Vadapalanji, Theni Road, Madurai for 50 Apprentice Trainee – Payment Posting roles (US healthcare billing, night shift).",
    requirements: [
      "Qualification: Any Graduate (US healthcare billing, night shift)",
      "Walk-in: 29 December–15 January, 10:00 AM–4:00 PM at Elcot IT Park, Vadapalanji, Theni Road, Madurai",
      "Skills: Typing, attention to detail, English",
    ],
    applyUrl:
      "https://www.naukri.com/job-listings-apprentice-trainee-posting-infinx-madurai-0-to-0-years-301126010473",
    postedAt: "2026-12-28",
  },
  {
    slug: "protalk-solutions-customer-care-executive-walkin-mohali",
    title: "Customer Care Executive (100 openings)",
    company: "Protalk Solutions",
    location: "Mohali, India",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    salary: "₹1.75 – ₹2.25 LPA",
    isPremium: true,
    eligibleBatches: ["0–3 years (Freshers)", "No degree needed"],
    description:
      "Protalk Solutions is conducting a Mega Walk-in Drive (28 December–31 January, 9:30 AM–5:30 PM) at C-126, Phase 8, Industrial Area, Sector 73, Mohali for 100 Customer Care Executive (inbound e-commerce support) openings.",
    requirements: [
      "Experience: 0–3 years (Freshers can apply; good English, no degree needed)",
      "Walk-in: 28 December–31 January, 9:30 AM–5:30 PM at C-126, Phase 8, Industrial Area, Sector 73, Mohali",
      "CTC: ₹1.75 – ₹2.25 LPA",
      "Skills: Spoken English, customer handling, typing",
    ],
    applyUrl:
      "https://www.naukri.com/job-listings-mega-hiring-drive-customer-care-executives-protalk-solutions-mohali-protalk-solutions-mohali-0-to-3-years-261226001873",
    postedAt: "2026-12-28",
  },
  {
    slug: "ag-facades-design-engineer-facades-walkin-chennai",
    title: "Design Engineer – Facades",
    company: "A&G Facades",
    location: "Chennai (Perungudi), India",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    salary: "₹1 – ₹3.25 LPA",
    isPremium: true,
    eligibleBatches: ["0–3 years (Freshers)", "Civil / Mechanical"],
    description:
      "A&G Facades is conducting a Walk-in Drive (27 December–6 January, 9:30 AM–5:30 PM) at No. 274, 4th Main Road, Burma Colony, Perungudi, Chennai 600096 for Design Engineer – Facades (shop drawings for glass and aluminium fronts).",
    requirements: [
      "Experience: 0–3 years (Freshers; Degree or diploma in civil or mechanical)",
      "Walk-in: 27 December–6 January, 9:30 AM–5:30 PM at No. 274, 4th Main Road, Burma Colony, Perungudi, Chennai 600096",
      "CTC: ₹1 – ₹3.25 LPA",
      "Skills: AutoCAD, shop drawings, reading plans",
    ],
    applyUrl:
      "https://www.naukri.com/job-listings-design-engineer-a-and-g-facades-chennai-0-to-3-years-261226006152",
    postedAt: "2026-12-28",
  },
  {
    slug: "cenlub-systems-service-engineer-walkin-faridabad",
    title: "Service Engineer",
    company: "Cenlub Systems",
    location: "Faridabad, India",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    salary: "₹2.5 – ₹3 LPA",
    isPremium: true,
    eligibleBatches: ["0–1 year (Freshers)", "Mechanical Degree / Diploma"],
    description:
      "Cenlub Systems is conducting a Walk-in Drive (25 December–5 January, 10:00 AM–3:00 PM) at Plot 37B, DLF Industrial Area, Phase 1, Faridabad 121003 for Service Engineer (installing and repairing pumps).",
    requirements: [
      "Experience: 0–1 year (Freshers; Degree or diploma in mechanical)",
      "Walk-in: 25 December–5 January, 10:00 AM–3:00 PM at Plot 37B, DLF Industrial Area, Phase 1, Faridabad 121003",
      "CTC: ₹2.5 – ₹3 LPA",
      "Skills: Pumps, troubleshooting, hand tools",
    ],
    applyUrl:
      "https://www.naukri.com/job-listings-service-engineer-cenlub-systems-delhi-ncr-0-to-1-years-251226008192",
    postedAt: "2026-12-28",
  },
  {
    slug: "hcltech-graduate-engineer-trainee-india",
    title: "Graduate Engineer Trainee",
    company: "HCLTech",
    location: "Lucknow / Nagpur / Vijayawada / Madurai, India",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    salary: "₹3.75 – ₹10 LPA (Ascend / Momentum / Polaris)",
    description:
      "HCLTech Off Campus / Freshers Hiring is open for Graduate Engineer Trainee (GET) across Lucknow, Nagpur, Vijayawada, Madurai, and other HCLTech locations in India. Fresh engineering graduates (B.E, B.Tech, M.E, or M.Tech, any branch) can apply for Ascend (₹3.75 / 4.5 LPA), Momentum (₹6 LPA), and Polaris (₹10 LPA) tracks.",
    requirements: [
      "Degree: B.E, B.Tech, M.E, or M.Tech (any branch)",
      "Who can apply: Fresh engineering graduates (on-campus or off-campus)",
      "Marks: 70%+ throughout academics (65%+ for Lucknow, Nagpur, Vijayawada, and Madurai locations)",
      "Official CTC: ₹3.75 / ₹4.5 LPA (Ascend), ₹6 LPA (Momentum), ₹10 LPA (Polaris) — reported avg ₹4–4.4 LPA",
      "Locations: Lucknow, Nagpur, Vijayawada, Madurai, and other HCLTech India locations",
    ],
    applyUrl: "https://freshers.hcltech.com/",
    postedAt: "2026-12-27",
  },
  {
    slug: "paypal-machine-learning-ai-intern-bangalore-chennai",
    title: "Machine Learning, AI Intern",
    company: "PayPal",
    location: "Bangalore / Chennai, India",
    workMode: "Hybrid",
    type: "Internship",
    level: "Fresher",
    salary: "₹1 Lakh / month (Expected)",
    description:
      "PayPal Off Campus is hiring freshers pursuing a Bachelor's or Master's degree for the Machine Learning, AI Intern role across Bangalore and Chennai, India. Work on applied machine learning models, AI pipelines, and global payments intelligence.",
    requirements: [
      "Qualification: Bachelor's / Master's Degree",
      "Experience: Fresher",
      "Stipend: ₹1,00,000 / month (Expected)",
      "Location: Bangalore / Chennai, India",
      "Strong Python, machine learning fundamentals, data structures, and applied AI skills",
    ],
    applyUrl: "https://paypal.eightfold.ai/careers/job/274924213809",
    postedAt: "2026-12-27",
  },
  {
    slug: "red-hat-apprentice-associate-data-scientist-ai-data-pune",
    title: "Apprentice – Associate Data Scientist (AI & Data)",
    company: "Red Hat",
    location: "Pune, India",
    workMode: "On-site",
    type: "Internship",
    level: "Fresher",
    salary: "₹6 – ₹8 LPA",
    eligibleBatches: ["2026"],
    description:
      "Red Hat Off Campus 2026 is hiring 2026 batch freshers with B.E / B.Tech degrees for the Apprentice – Associate Data Scientist (AI & Data) role in Pune, India. Build applied AI, data engineering, and analytics solutions with Red Hat teams.",
    requirements: [
      "Qualification: B.E / B.Tech",
      "Eligible Batch: 2026 (Fresher)",
      "CTC: ₹6 – ₹8 LPA",
      "Location: Pune, India",
      "Strong Python, SQL, statistics, and data science fundamentals",
    ],
    applyUrl:
      "https://redhat.wd5.myworkdayjobs.com/jobs/job/Pune---Tower-6/Apprentice---Associate-Data-Scientist--AI---Data-_R-061138",
    postedAt: "2026-12-27",
  },
  {
    slug: "ntt-data-associate-consultant-thane",
    title: "Associate Consultant",
    company: "NTT DATA",
    location: "Thane, India",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    salary: "₹3 – ₹5 LPA (Expected)",
    description:
      "NTT DATA Off Campus 2026 is hiring freshers with B.E / B.Tech degrees for the Associate Consultant role in Thane, India. Support enterprise technology consulting, implementation, and client delivery workflows.",
    requirements: [
      "Qualification: B.E / B.Tech",
      "Experience: Freshers",
      "CTC: ₹3 – ₹5 LPA (Expected)",
      "Location: Thane, India",
      "Strong analytical, problem-solving, and enterprise IT fundamentals",
    ],
    applyUrl:
      "https://careers.nttdata-solutions.com/job/Associate-Consultant/14735-en_GB",
    postedAt: "2026-12-27",
  },
  {
    slug: "ntt-data-associate-engineer-ai-services-india",
    title: "Associate Engineer - AI Services",
    company: "NTT DATA",
    location: "India",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    description:
      "NTT DATA is hiring an Associate Engineer - AI Services. Review the official NTT DATA Careers portal for complete location, technical requirements, and application details.",
    requirements: [
      "Strong fundamentals in AI/ML services, software engineering, and cloud workflows",
      "Review the official NTT DATA Careers posting for full eligibility and location details",
    ],
    applyUrl:
      "https://careers.nttdata.com/global/en/job/NTT1GLOBALR151207EXTERNALENGLOBAL/Associate-Engineer-AI-services",
    postedAt: "2026-12-27",
  },
  {
    slug: "cisco-software-engineer-bangalore",
    title: "Software Engineer",
    company: "Cisco",
    location: "Bangalore, India",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    description:
      "Cisco is hiring freshers with a Bachelor's degree for the Software Engineer role in Bangalore, India. Build scalable networking, cloud, and enterprise software systems with global Cisco engineering teams.",
    requirements: [
      "Qualification: Bachelor's Degree",
      "Experience: Freshers",
      "Location: Bangalore, India",
      "Strong data structures, algorithms, networking, and software engineering fundamentals",
    ],
    applyUrl:
      "https://careers.cisco.com/global/en/job/CISCISGLOBAL2034667EXTERNALENGLOBAL/Software-Engineer-004",
    postedAt: "2026-12-26",
  },
  {
    slug: "hsbc-associate-relationship-manager-chennai",
    title: "Associate Relationship Manager",
    company: "HSBC",
    location: "Chennai, India",
    workMode: "Hybrid",
    type: "Full-time",
    level: "Fresher",
    description:
      "HSBC is hiring an Associate Relationship Manager in Chennai, India (Hybrid), open to Bachelor's and Master's degree graduates (Freshers and Experienced). Support client relationships, banking operations, and financial portfolio workflows.",
    requirements: [
      "Qualification: Bachelor's / Master's Degree",
      "Experience: Freshers / Experienced",
      "Location: Chennai, India (Hybrid)",
      "Strong client communication, financial analysis, and banking acumen",
    ],
    applyUrl:
      "https://portal.careers.hsbc.com/careers/job/563774612222829",
    postedAt: "2026-12-26",
  },
  {
    slug: "salesforce-intern-technical-support-bangalore",
    title: "Intern - Technical Support (Summer 2027)",
    company: "Salesforce",
    location: "Bangalore, India",
    workMode: "On-site",
    type: "Internship",
    level: "Fresher",
    description:
      "Salesforce is hiring freshers pursuing a Bachelor's degree for the Summer 2027 Intern - Technical Support role in Bangalore, India. Troubleshoot enterprise cloud workflows, partner with engineering teams, and support customer success.",
    requirements: [
      "Qualification: Bachelor's Degree",
      "Experience: Freshers",
      "Location: Bangalore, India",
      "Strong debugging, SQL/API troubleshooting, and customer communication skills",
    ],
    applyUrl:
      "https://www.salesforce.com/company/careers/jobs/JR369932/summer-2027-intern-technical-support/",
    postedAt: "2026-12-26",
  },
  {
    slug: "deloitte-consultant-business-analyst-india",
    title: "Consultant - Business Analyst",
    company: "Deloitte",
    location: "India",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    description:
      "Deloitte is hiring a Consultant - Business Analyst in India (Mumbai Operations, Industry & Domain Solutions) for Bachelor's, MBA, and PGDM graduates across Freshers and Experienced profiles.",
    requirements: [
      "Qualification: Bachelor's Degree / MBA / PGDM",
      "Experience: Freshers / Experienced",
      "Location: India",
      "Strong business analysis, stakeholder management, and consulting problem-solving skills",
    ],
    applyUrl:
      "https://southasiacareers.deloitte.com/job/Mumbai-Consultant-Business-Analyst-Mumbai-Operations%2C-Industry-&-Domain-Solutions/58888644/",
    postedAt: "2026-12-26",
  },
  {
    slug: "cognizant-digital-workplace-practice-service-desk-pan-india",
    title: "Digital Workplace Practice (Service Desk)",
    company: "Cognizant",
    location: "PAN India",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    salary: "₹2.9 – ₹5 LPA (Reported)",
    eligibleBatches: ["2024", "2025", "2026"],
    description:
      "Cognizant Service Desk Off Campus Drive across PAN India for 2024, 2025, and 2026 batch freshers with any 3-year UG degree (BCA, BSc, BA, BBA, B.Voc, BMS, BCom) and minimum 50% marks. Deadline extended to December 31, 2026 (11:59 PM). Note: B.E / B.Tech candidates are not eligible.",
    requirements: [
      "Eligibility: Any 3-year UG (BCA, BSc, BA, BBA, B.Voc, BMS, BCom) with minimum 50%",
      "Eligible Batches: 2024, 2025, and 2026 freshers (B.E / B.Tech not eligible)",
      "Location: PAN India",
      "Last Date: 31 December 2026, 11:59 PM",
    ],
    applyUrl:
      "https://app.joinsuperset.com/join/#/signup/student/jobprofiles/a8af19f3-444e-43bd-8828-e8656f637a17",
    postedAt: "2026-12-26",
    expiresAt: "2026-12-31",
  },
  {
    slug: "pwc-india-java-developer-gurgaon",
    title: "Java Developer",
    company: "PwC India",
    location: "Gurgaon, India",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    salary: "₹5 – ₹10.1 LPA",
    description:
      "PwC Off Campus Drive 2027 is hiring freshers with BTech, MTech, MCA, or MBA degrees for the Java Developer (SAP Advisory) role in Gurgaon, India. Last date to apply is January 5, 2027.",
    requirements: [
      "Eligibility: BTech / MTech / MCA / MBA",
      "Experience: Freshers",
      "Salary: ₹5 LPA – ₹10.1 LPA",
      "Last Date: 5 January 2027",
      "Strong Java, backend development, and enterprise software fundamentals",
    ],
    applyUrl:
      "https://pwc.wd3.myworkdayjobs.com/Global_Experienced_Careers/job/Gurugram-10-C/IN-Specialist-3-Java-Developer-SAP-Advisory-Gurgaon_DB_007377-1",
    postedAt: "2026-12-26",
    expiresAt: "2027-01-05",
  },
  {
    slug: "hpe-college-intern-bangalore",
    title: "College Intern",
    company: "Hewlett Packard Enterprise",
    location: "Bangalore, India",
    workMode: "On-site",
    type: "Internship",
    level: "Fresher",
    salary: "₹20,000 – ₹30,000 / month",
    description:
      "Hewlett Packard Enterprise (HPE) Off Campus 2026 is hiring freshers with B.E / B.Tech / M.E / M.Tech degrees for the College Intern role in Bangalore, India. Gain hands-on enterprise engineering and technology experience with global HPE teams.",
    requirements: [
      "Qualification: B.E / B.Tech / M.E / M.Tech",
      "Experience: Freshers",
      "Stipend: ₹20,000 – ₹30,000 / month",
      "Location: Bangalore, India",
      "Strong problem-solving, software/engineering fundamentals, and collaboration skills",
    ],
    applyUrl: "https://careers.hpe.com/us/en/job/1211843/College-Intern",
    postedAt: "2026-12-25",
  },
  {
    slug: "paypal-software-engineer-back-end-bangalore-chennai",
    title: "Software Engineer, Back End",
    company: "PayPal",
    location: "Bangalore / Chennai, India",
    workMode: "Hybrid",
    type: "Full-time",
    level: "Junior",
    description:
      "PayPal is hiring a Software Engineer, Back End across Bangalore and Chennai, India for candidates with a Bachelor's degree and 1+ year of experience. Build scalable backend services, APIs, and distributed payment systems.",
    requirements: [
      "Qualification: Bachelor's Degree",
      "Experience: 1+ Year",
      "Location: Bangalore / Chennai, India",
      "Strong backend engineering fundamentals in APIs, databases, and distributed systems",
    ],
    applyUrl:
      "https://paypal.eightfold.ai/careers/job/274924114594?domain=paypal.com&hl=en",
    postedAt: "2026-12-24",
  },
  {
    slug: "cornerstone-associate-ai-engineer-hyderabad",
    title: "Associate AI Engineer",
    company: "Cornerstone",
    location: "Hyderabad, India",
    workMode: "Hybrid",
    type: "Full-time",
    level: "Fresher",
    description:
      "Cornerstone is hiring an Associate AI Engineer in Hyderabad, India (0–2 years experience). Open to Bachelor's degree graduates excited to build applied AI/ML features and intelligent enterprise learning workflows.",
    requirements: [
      "Qualification: Bachelor's Degree",
      "Experience: 0–2 Years",
      "Location: Hyderabad, India",
      "Strong Python, machine learning, and software engineering fundamentals",
    ],
    applyUrl:
      "https://cornerstone.csod.com/ux/ats/careersite/2/home/requisition/11998?c=cornerstone&sq=Associate%20AI%20Engineer&lq=India&pl=ChIJkbeSa_BfYzARphNChaFPjNc&country=in&city=hyderabad&referralToken=3Ca_dG0QUECoxnkOLFcN_A",
    postedAt: "2026-12-24",
  },
  {
    slug: "micron-software-engineer-it-enterprise-applications-hyderabad",
    title: "Software Engineer - IT Enterprise Applications",
    company: "Micron Technology",
    location: "Hyderabad, India",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    description:
      "Micron Technology is hiring a Software Engineer - IT Enterprise Applications in Hyderabad, India, open to both freshers and experienced candidates with Bachelor's or Master's degrees.",
    requirements: [
      "Qualification: Bachelor's / Master's Degree",
      "Experience: Freshers / Experienced",
      "Location: Hyderabad, India",
      "Solid software engineering, enterprise systems, and analytical problem-solving skills",
    ],
    applyUrl:
      "https://micron.eightfold.ai/careers/job/44911713?domain=micron.com&hl=en",
    postedAt: "2026-12-24",
  },
  {
    slug: "citi-business-analytics-analyst-gurgaon",
    title: "Business Analytics Analyst",
    company: "Citi",
    location: "Gurgaon, India",
    workMode: "Hybrid",
    type: "Full-time",
    level: "Mid-level",
    description:
      "Citi is hiring an experienced Business Analytics Analyst in Gurgaon, India for Under-Graduate and Post-Graduate professionals. Drive data-driven banking insights, risk/portfolio analytics, and business reporting.",
    requirements: [
      "Qualification: Under-Graduation / Post-Graduation",
      "Experience: Experienced",
      "Location: Gurgaon, India",
      "Strong data analytics, SQL/Python/BI reporting, and financial business acumen",
    ],
    applyUrl:
      "https://jobs.citi.com/job/gurgaon/business-analytics-analyst/287/104875160240",
    postedAt: "2026-12-24",
  },
  {
    slug: "microsoft-applied-sciences-intern-india",
    title: "Applied Sciences Intern",
    company: "Microsoft",
    location: "Across India",
    workMode: "Hybrid",
    type: "Internship",
    level: "Fresher",
    description:
      "Microsoft is inviting applications from freshers (Bachelor's / Master's degree / PhD students) for Applied Sciences Intern opportunities across India. Research and build applied AI, machine learning, and computer science solutions.",
    requirements: [
      "Qualification: Bachelor's / Master's Degree / PhD",
      "Experience: Freshers",
      "Location: Across India",
      "Strong foundation in machine learning, applied science, algorithms, and research",
    ],
    applyUrl:
      "https://apply.careers.microsoft.com/careers/job/1970393556917519?domain=microsoft.com&hl=en",
    postedAt: "2026-12-24",
  },
  {
    slug: "siemens-data-business-analyst-quality-management-bangalore",
    title: "Data Business Analyst - Quality Management",
    company: "Siemens",
    location: "Bangalore, India",
    workMode: "On-site",
    type: "Full-time",
    level: "Mid-level",
    description:
      "Siemens is hiring an experienced Data Business Analyst - Quality Management in Bangalore, India for candidates with a Bachelor's degree to drive quality analytics and operational data reporting.",
    requirements: [
      "Qualification: Bachelor's Degree",
      "Experience: Experienced",
      "Location: Bangalore, India",
      "Strong experience in data analysis, quality management metrics, and business reporting",
    ],
    applyUrl:
      "https://jobs.siemens.com/en_US/externaljobs/JobDetail/530621?ste_sid=276b3fdcecb464d53ef32059e9bbf68e",
    postedAt: "2026-12-24",
  },
  {
    slug: "philips-apprentice-product-configuration-management-chennai",
    title: "Apprentice - Product Configuration Management",
    company: "Philips",
    location: "Chennai, India",
    workMode: "On-site",
    type: "Internship",
    level: "Fresher",
    description:
      "Philips is hiring freshers with a Bachelor's or Master's degree for the Apprentice - Product Configuration Management role in Chennai, India. Support product configuration, engineering documentation, and PLM workflows.",
    requirements: [
      "Qualification: Bachelor's / Master's Degree",
      "Experience: Freshers",
      "Location: Chennai, India",
      "Interest in product configuration management, documentation accuracy, and cross-team collaboration",
    ],
    applyUrl:
      "https://philips.wd3.myworkdayjobs.com/en-US/jobs-and-careers/job/Apprentice---Product-Configuration-Management_593810",
    postedAt: "2026-12-24",
  },
  {
    slug: "sutherland-associate-sr-associate-india",
    title: "Associate / Sr. Associate",
    company: "Sutherland",
    location: "India",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    description:
      "Sutherland is hiring for Associate / Sr. Associate (Insurance) roles across India, open to both freshers and experienced graduates holding a Bachelor's degree.",
    requirements: [
      "Qualification: Bachelor's Degree",
      "Experience: Freshers / Experienced",
      "Location: India",
      "Strong communication, attention to detail, and operational problem-solving skills",
    ],
    applyUrl:
      "https://www.jobs.sutherlandglobal.com/job-details/associate-sr-associate-in-insurance-jobs-1822934",
    postedAt: "2026-12-24",
  },
  {
    slug: "wipro-elite-project-engineer-bengaluru",
    title: "Project Engineer — Wipro Elite",
    company: "Wipro",
    location: "Bengaluru, Karnataka",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    salary: "₹3.5 – ₹7.1 LPA (Reported)",
    eligibleBatches: ["2024", "2025", "2026"],
    description:
      "Wipro Elite Mass Hiring is inviting applications from freshers (2024, 2025 & 2026 batches) for Project Engineer in Bengaluru, Karnataka. Support development activities by assisting in coding and configuration, unit testing and trial runs, technical documentation, and collaborating with engineering teams.",
    requirements: [
      "Eligible Batches: 2024, 2025 & 2026",
      "Experience: Freshers",
      "Reported Salary: ₹3.5 – ₹7.1 LPA",
      "Location: Bengaluru, Karnataka (Posted Dec 21, 2026)",
      "Coding & Configuration: Assist in basic coding under close guidance from developers",
      "Testing & Documentation: Support unit testing, validate results, document code & test outcomes, and collaborate on project goals",
    ],
    applyUrl: "https://careers.wipro.com/job/Elite/226657-en_US/",
    postedAt: "2026-12-24",
  },
  {
    slug: "capgemini-software-engineer-exceller-2027-batch-pan-india",
    title: "Software Engineer — Exceller 2026-27 (Dev Commit / Alpha Stack)",
    company: "Capgemini",
    location: "PAN India",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    salary: "₹5 – ₹12 LPA",
    eligibleBatches: ["2027"],
    description:
      "Capgemini PAN India Mass Hiring 2027 is inviting applications for Software Engineer — Exceller 2026-27 (Dev Commit / Alpha Stack) across PAN India. Open to 2027 batch freshers (B.E / B.Tech / M.E / M.Tech / MCA / M.Sc CS/IT) with no active backlogs. Last date to apply: 26th December 2026.",
    requirements: [
      "Eligibility: 2027 Batch (B.E / B.Tech / M.E / M.Tech / MCA / M.Sc CS/IT) — No Backlogs",
      "Experience: Freshers",
      "Salary: ₹5 – ₹12 LPA",
      "Location: PAN India",
      "Last Date to Apply: 26th December 2026 (Apply via Superset portal)",
    ],
    applyUrl:
      "https://app.joinsuperset.com/join/#/signup/student?jp=02a94f8a-efd5-4c7a-8170-241fcefd3a81",
    postedAt: "2026-12-23",
    expiresAt: "2026-12-26",
  },
  {
    slug: "ey-gds-intern-india",
    title: "Intern — Global Delivery Services (GDS)",
    company: "EY (Ernst & Young)",
    location: "India",
    workMode: "Hybrid",
    type: "Internship",
    level: "Fresher",
    salary: "₹20,000 – ₹35,000 / month (Expected)",
    description:
      "EY (Ernst & Young) Global Delivery Services (GDS) is hiring freshers and students for the Intern role in India (Req ID: 1682012IND). Support client and enablement teams with project coordination, reports & dashboards for senior leadership, fees & billing tracking, documentation, and engagement productivity improvements.",
    requirements: [
      "Experience: Freshers / Campus Interns (Req ID: 1682012IND)",
      "Expected Stipend: ₹20,000 – ₹35,000 / month (Reported)",
      "Responsibilities: Reports & dashboard preparation, fees/billing & budget support, documentation archiving, and engagement coordination",
      "Skills: Strong analytical and problem-solving capability, attention to detail, multi-tasking, and clear verbal/written communication",
      "How to Apply: Express interest through your Training & Placement Officer (TPO) and complete the official EY application form",
    ],
    applyUrl:
      "https://eyglobal.yello.co/external/requisitions/5hVK1BeChlbcjalJ1R_3iw/apply?locale=en",
    postedAt: "2026-12-20",
  },
  {
    slug: "wipro-associate-analyst-hyderabad",
    title: "Associate Analyst",
    company: "Wipro",
    location: "Hyderabad, India",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    salary: "₹2.5 – ₹5 LPA (Expected)",
    description:
      "Wipro Off Campus 2026 is hiring freshers with a Bachelor's or Master's degree for the Associate Analyst role in Hyderabad, India. Work on data analysis, reporting, business operations, and cross-functional delivery within global enterprise teams.",
    requirements: [
      "Qualification: Bachelor's / Master's Degree",
      "Experience: Freshers",
      "Expected CTC: ₹2.5 – ₹5 LPA",
      "Location: Hyderabad, India",
      "Strong analytical thinking, communication, and attention to detail",
    ],
    applyUrl: "https://careers.wipro.com/job/Associate-Analyst/225088-en_US",
    postedAt: "2026-12-19",
  },
  {
    slug: "gartner-associate-forward-deployed-data-scientist-gurgaon",
    title: "Associate Forward Deployed Data Scientist",
    company: "Gartner",
    location: "Gurgaon, India",
    workMode: "Hybrid",
    type: "Full-time",
    level: "Fresher",
    salary: "₹4 – 9 LPA (Expected)",
    description:
      "Gartner Off Campus is hiring freshers and early-career graduates (0–2 years) with a Bachelor's or Master's degree for the Associate Forward Deployed Data Scientist role in Gurgaon, India. Build applied machine learning workflows, data pipelines, and analytical insights for enterprise stakeholders.",
    requirements: [
      "Qualification: Bachelor's / Master's Degree",
      "Experience: Freshers Eligible (0–2 Years)",
      "Expected Salary: ₹4 – 9 LPA",
      "Location: Gurgaon, India",
      "Strong foundation in Python, SQL, statistics, data analysis, and machine learning",
    ],
    applyUrl:
      "https://gartner.wd5.myworkdayjobs.com/EXT/job/Gurgaon/Associate-Forward-Deployed-Data-Scientist_116937-1",
    postedAt: "2026-12-19",
  },
  {
    slug: "qualys-associate-technical-implementation-engineer-pune",
    title: "Associate Technical Implementation Engineer",
    company: "Qualys",
    location: "Pune, India",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    salary: "₹6 – 9.7 LPA",
    description:
      "Qualys Off Campus is hiring freshers and early-career engineers (0–3 years) holding B.E / B.Tech / M.E / M.Tech / MCA degrees for the Associate Technical Implementation Engineer role in Pune, India. Help enterprise customers deploy, configure, and troubleshoot cloud security and vulnerability management solutions.",
    requirements: [
      "Qualification: B.E / B.Tech / M.E / M.Tech / MCA",
      "Experience: Fresher – 3 Years",
      "CTC: ₹6 – 9.7 LPA",
      "Location: Pune, India",
      "Strong networking, Linux/cloud troubleshooting, scripting, and customer engineering fundamentals",
    ],
    applyUrl:
      "https://qualys.wd5.myworkdayjobs.com/Careers/job/Pune/Associate-Technical-Implementation-Engineer_R0005352",
    postedAt: "2026-12-19",
  },
  {
    slug: "netapp-sales-analyst-bangalore",
    title: "Sales Analyst",
    company: "NetApp",
    location: "Bangalore, India",
    workMode: "Hybrid",
    type: "Full-time",
    level: "Fresher",
    salary: "₹7 – 13 LPA (Expected)",
    description:
      "NetApp Off Campus 2026 is hiring freshers and experienced graduates with a Bachelor's or Master's degree for the Sales Analyst role in Bangalore, India. Partner with commercial operations and regional sales teams on pipeline forecasting, reporting, and analytical insights.",
    requirements: [
      "Qualification: Bachelor's / Master's Degree",
      "Experience: Fresher / Experienced",
      "Expected CTC: ₹7 – 13 LPA",
      "Location: Bangalore, India",
      "Strong analytical, spreadsheet/BI modeling, and stakeholder communication skills",
    ],
    applyUrl: "https://careers.netapp.com/job/-/-/27600/104756346640",
    postedAt: "2026-12-19",
  },
  {
    slug: "ptc-associate-product-analyst-pune",
    title: "Associate Product Analyst",
    company: "PTC",
    location: "Pune, India",
    workMode: "Hybrid",
    type: "Full-time",
    level: "Fresher",
    salary: "₹6 – 9 LPA",
    description:
      "PTC Off Campus 2026 is hiring freshers (0–1 year experience) with B.E / B.Tech / M.E / M.Tech degrees for the Associate Product Analyst role in Pune, India. Collaborate with product management and engineering teams to analyze product usage, requirements, and feature outcomes.",
    requirements: [
      "Qualification: B.E / B.Tech / M.E / M.Tech",
      "Experience: Fresher – 1 Year",
      "CTC: ₹6 – 9 LPA",
      "Location: Pune, India",
      "Strong analytical problem-solving, product thinking, and data interpretation skills",
    ],
    applyUrl:
      "https://ptc.wd1.myworkdayjobs.com/en-US/PTC/job/Associate-Product-Analyst_JR113264",
    postedAt: "2026-12-19",
  },
  {
    slug: "infosys-systems-engineer-2027-batch-pan-india",
    title: "Systems Engineer (SE) | 2027 Batch",
    company: "Infosys",
    location: "Pan India",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    salary: "₹4 – 7 LPA",
    description:
      "Infosys Mega Off-Campus Drive 2027 is inviting campus registrations for the Systems Engineer (SE) role across Pan India for 2027 batch freshers (BE/BTech/ME/MTech/MCA/MSc with 60% throughout). Note: Submit the official Infosys campus registration form and also inform your college TPO.",
    requirements: [
      "Eligibility: BE / BTech / ME / MTech / MCA / MSc (2027 batch)",
      "Academic Criteria: 60% throughout",
      "Experience: Freshers",
      "Compensation: ₹4 to 7 LPA",
      "Location: Pan India",
      "Important Note: Campus registration link — also inform your college Training & Placement Office (TPO)",
    ],
    applyUrl: "https://surveys.infosysapps.com/r/a/SEcampusregistration2027batch",
    postedAt: "2026-12-16",
  },
  {
    slug: "amazon-software-development-engineer-intern-india",
    title: "Software Development Engineer Intern",
    company: "Amazon",
    location: "Bengaluru / Hyderabad / New Delhi / Pune / Chennai, India",
    workMode: "On-site",
    type: "Internship",
    level: "Fresher",
    description:
      "Amazon is inviting applications from fresh Bachelor's and Master's degree students for the Software Development Engineer (SDE) Intern role across Bengaluru, Hyderabad, New Delhi, Pune, and Chennai, India. Work with engineering teams on large-scale distributed systems and customer-facing products.",
    requirements: [
      "Qualification: Bachelor's / Master's Degree",
      "Experience: Freshers",
      "Locations: Bengaluru, Hyderabad, New Delhi, Pune, and Chennai, India",
      "Strong problem-solving skills, data structures & algorithms, and object-oriented programming fundamentals",
      "Review the official Amazon Jobs listing for complete role requirements and application instructions",
    ],
    applyUrl: "https://atoz.amazon/en-us/jobs/job/10627794",
    postedAt: "2026-12-15",
  },
  {
    slug: "cognizant-data-scientist-hyderabad",
    title: "Data Scientist",
    company: "Cognizant",
    location: "Hyderabad, India",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    description:
      "Cognizant is hiring a Data Scientist in Hyderabad, India, open to both freshers and experienced candidates with Bachelor's or Master's degrees. Work on applied analytics, statistical modeling, and machine learning solutions for enterprise clients.",
    requirements: [
      "Qualification: Bachelor's / Master's Degree",
      "Experience: Freshers / Experienced",
      "Location: Hyderabad, India",
      "Strong foundation in data science, statistical analysis, Python/SQL, and machine learning workflows",
      "Review the official Cognizant Careers posting for full eligibility and technical qualifications",
    ],
    applyUrl:
      "https://careers.cognizant.com/india-en/jobs/20000407988/data-scientist/",
    postedAt: "2026-12-15",
  },
  {
    slug: "infosys-business-analyst-pan-india",
    title: "Business Analyst",
    company: "Infosys",
    location: "PAN India",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    description:
      "Infosys is hiring a Business Analyst across PAN India, open to freshers and experienced professionals holding a Bachelor's or Master's degree. Bridge business requirements and technology delivery across enterprise transformation engagements.",
    requirements: [
      "Qualification: Bachelor's / Master's Degree",
      "Experience: Freshers / Experienced",
      "Location: PAN India",
      "Strong analytical thinking, requirement gathering, documentation, and stakeholder communication skills",
      "Review the official Infosys Careers posting for complete job description and eligibility",
    ],
    applyUrl:
      "https://career.infosys.com/jobdesc?jobReferenceCode=INFSYS-EXTERNAL-256970&sourceId=1",
    postedAt: "2026-12-15",
  },
  {
    slug: "rockwell-automation-trainee-chennai",
    title: "Trainee",
    company: "Rockwell Automation",
    location: "Chennai, India",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    description:
      "Rockwell Automation is hiring freshers for a Trainee role in Chennai, India. Open to Bachelor's and Master's degree graduates looking to start their career with a global leader in industrial automation and digital transformation.",
    requirements: [
      "Qualifications: Bachelor's / Master's Degree",
      "Experience: Freshers",
      "Location: Chennai, India",
      "Strong engineering or technical fundamentals, problem-solving skills, and eagerness to learn",
      "Review the official Rockwell Automation Careers listing for complete eligibility and role details",
    ],
    applyUrl:
      "https://rockwellautomation.wd1.myworkdayjobs.com/en-US/External_Rockwell_Automation/job/Trainee_R26-8630-1?locationCountry=c4f78be1a8f14da0ab49ce1162348a5e",
    postedAt: "2026-12-15",
  },
  {
    slug: "bhel-engineer-executive-supervisor-trainee-pan-india",
    title: "Engineer, Executive & Supervisor Trainee",
    company: "Bharat Heavy Electricals Limited (BHEL)",
    location: "Pan India (BHEL units & power sector sites)",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    salary: "ET approx. ₹12 LPA CTC | ST approx. ₹7.5 LPA CTC",
    description:
      "Bharat Heavy Electricals Limited (BHEL), a Maharatna PSU, is hiring freshers for 415 Trainee vacancies across Pan India—200 Engineer/Executive Trainee (ET) posts and 215 Supervisor Trainee (ST) posts at BHEL units and power sector sites. Apply online before 28 Dec 2026, 11:45 PM.",
    requirements: [
      "Engineer/Executive Trainee (200 posts): BE/BTech, CA/CMA, or Graduation + HR PG",
      "Supervisor Trainee (215 posts): Diploma in Engineering, BBA/BSW/BMS, or BCom with 65%",
      "Experience: Freshers",
      "Core Skills: Core discipline knowledge, Aptitude, Reasoning, and English",
      "Location: Pan India (BHEL units & power sector sites)",
      "Application Deadline: 28 Dec 2026, 11:45 PM",
    ],
    applyUrl:
      "https://cdn.digialm.com/EForms/configuredHtml/33192/103379/HHccs0RNZAobMPyMcO/Index.html",
    postedAt: "2026-12-15",
    expiresAt: "2026-12-28",
  },
  {
    slug: "deloitte-associate-content-management-bengaluru-hyderabad",
    title: "Associate - Content Management",
    company: "Deloitte",
    location: "Bengaluru / Hyderabad, India",
    workMode: "Hybrid",
    type: "Full-time",
    level: "Fresher",
    description:
      "Deloitte USI is hiring an Associate - Content Management across Bengaluru and Hyderabad, India (0–3 years experience). Open to Bachelor's and Master's degree graduates interested in member firm engagement, knowledge and content operations, and stakeholder support. Review the official Deloitte Careers posting for complete eligibility and application details.",
    requirements: [
      "Qualifications: Bachelor's / Master's Degree",
      "Experience: 0–3 Years",
      "Location: Bengaluru / Hyderabad, India",
      "Strong written communication, content organization, and stakeholder coordination skills",
      "Review the official Deloitte Careers posting for complete role responsibilities and eligibility",
    ],
    applyUrl:
      "https://usijobs.deloitte.com/en_US/careersUSI/JobDetail/USI-EH27-Analyst-Member-Firm-Engagement-Hyderabad-Bengaluru/378080",
    postedAt: "2026-12-15",
    expiresAt: "2026-12-18",
  },
  {
    slug: "mcafee-golang-python-platform-engineer-bengaluru",
    title: "Golang / Python Platform Engineer",
    company: "McAfee",
    location: "Bengaluru, India",
    workMode: "Hybrid",
    type: "Full-time",
    level: "Mid-level",
    description:
      "McAfee is hiring an experienced Golang / Python Platform Engineer in Bengaluru, India (Hybrid). Open to Bachelor's and Master's degree holders ready to build scalable, resilient security platform services with Go and Python. Review the official McAfee Careers listing for complete technical scope, experience requirements, and team details.",
    requirements: [
      "Qualifications: Bachelor's / Master's Degree",
      "Experience: Experienced engineering professionals",
      "Location: Bengaluru, India (Hybrid)",
      "Strong hands-on experience building backend or platform services in Golang and Python",
      "Review the official McAfee Careers posting for full technical qualifications and application instructions",
    ],
    applyUrl: "https://careers.mcafee.com/jobs/1989?lang=en-us",
    postedAt: "2026-12-15",
  },
  {
    slug: "cornerstone-intern-pune",
    title: "Intern",
    company: "Cornerstone",
    location: "Pune, India",
    workMode: "On-site",
    type: "Internship",
    level: "Fresher",
    description:
      "Cornerstone is hiring freshers for an Internship role in Pune, India. Open to Bachelor's degree graduates looking to kickstart their career with a global workforce agility and talent software company. Review the official Cornerstone Careers requisition for team details, role expectations, and eligibility criteria.",
    requirements: [
      "Qualification: Bachelor's Degree",
      "Experience: Freshers",
      "Location: Pune, India",
      "Strong analytical thinking, communication, and eagerness to learn",
      "Review the official Cornerstone Careers requisition for complete role details and application steps",
    ],
    applyUrl:
      "https://cornerstone.csod.com/ux/ats/careersite/2/home/requisition/11869?c=cornerstone&sq=Intern&lq=Pune%2C%20Maharashtra%2C%20India&pl=ChIJARFGZy6_wjsRQ-Oenb9DjYI&referralToken=3Ca_dG0QUECoxnkOLFcN_A",
    postedAt: "2026-12-15",
  },
  {
    slug: "siemens-software-engineer-associate-noida",
    title: "Software Engineer Associate",
    company: "Siemens",
    location: "Noida, India",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    description:
      "Siemens is hiring for a full-time Software Engineer Associate in Noida, India (0–2 years experience). Open to Bachelor's and Master's degree graduates looking to build reliable software solutions with a global technology and engineering leader. Check the official Siemens Careers posting for complete role responsibilities and eligibility details.",
    requirements: [
      "Qualifications: Bachelor's / Master's Degree",
      "Experience: 0–2 Years",
      "Location: Noida, India",
      "Strong software engineering fundamentals, coding skills, and analytical problem-solving",
      "Review the official Siemens Careers posting for full technical requirements and application steps",
    ],
    applyUrl:
      "https://jobs.siemens.com/en_US/externaljobs/JobDetail/532382?ste_sid=25f074069fb9c26f75a42cdbcb275919",
    postedAt: "2026-12-15",
    expiresAt: "2026-12-18",
  },
  {
    slug: "microsoft-software-engineer-ii",
    title: "Software Engineer II",
    company: "Microsoft",
    location: "See official posting",
    workMode: "Hybrid",
    type: "Full-time",
    level: "Mid-level",
    description:
      "Microsoft is hiring talented and passionate software engineering professionals for a full-time Software Engineer II position. Join a global technology leader to build innovative technology, solve complex engineering problems, and grow your career. Review the official Microsoft Careers listing for complete job description, location, and eligibility details.",
    requirements: [
      "Full-time Software Engineer II opportunity at Microsoft",
      "Strong software engineering fundamentals, problem-solving ability, and passion for building scalable technology",
      "Review the official Microsoft Careers posting for complete eligibility criteria, location, and technical requirements",
    ],
    applyUrl:
      "https://apply.careers.microsoft.com/careers/job/1970393557109482?domain=microsoft.com&hl=en",
    postedAt: "2026-12-05",
  },
  {
    slug: "rolls-royce-intern-software-testing-diagnostic-pune",
    title: "Intern – Software Testing & Diagnostic",
    company: "Rolls-Royce",
    location: "Pune, India",
    workMode: "On-site",
    type: "Internship",
    level: "Fresher",
    salary: "As per Company Standards",
    description:
      "Rolls-Royce Internship 2026 is inviting applications from fresh B.E / B.Tech graduates for the Intern – Software Testing & Diagnostic role in Pune, India. Apply your foundation in Electronic or Software Engineering across Python, C, C++, and CAN diagnostics while collaborating with teams working on power products and diesel engine systems.",
    requirements: [
      "Education: B.E / B.Tech (Graduation)",
      "Experience: Freshers · Full-Time Internship",
      "Proficient in Python, C, and C++, with an understanding of CAN (Controller Area Network)",
      "Proficient with basic concepts of Electronic Engineering / Software Engineering (Computer Science)",
      "Some understanding of diesel engines and power products is ideal",
      "Strong analytical thinking, problem-solving, research, technical writing, and communication skills",
    ],
    applyUrl:
      "https://careerten.com/rolls-royce-internship-2026-intern-software-testing-diagnostic",
    postedAt: "2026-12-05",
  },
  {
    slug: "ey-associate-analyst-india",
    title: "Associate Analyst",
    company: "EY (Ernst & Young)",
    location: "India",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    salary: "₹6 – 8 LPA (Reported)",
    description:
      "EY (Ernst & Young) Off-Campus Hiring 2026 is inviting applications from fresh graduates for the Associate Analyst role in India. Work with a globally recognised professional services firm to gain exposure to professional and business operations, sharpen analytical and problem-solving skills, build industry knowledge, and establish a strong foundation for your career.",
    requirements: [
      "Experience: Freshers (fresh graduates looking to start their careers)",
      "Qualification: Degree requirements not specified — check the official EY job posting for complete eligibility criteria",
      "Strong interest in analytical and business-oriented roles",
      "Solid problem-solving skills and eagerness to learn business operations",
      "Clear communication and readiness to build corporate and industry experience",
    ],
    applyUrl:
      "https://eyglobal.yello.co/jobs/yZimmWg4kDLz6r3kMgWfWw?job_board_id=c1riT-B2O-KySgYWsZO1Q",
    postedAt: "2026-12-04",
  },
  {
    slug: "johnson-controls-it-intern-pune",
    title: "IT Intern",
    company: "Johnson Controls",
    location: "Pune, India",
    workMode: "On-site",
    type: "Internship",
    level: "Fresher",
    salary: "₹30,000 – ₹50,000 / month",
    description:
      "Johnson Controls Off-Campus Hiring 2026 is hiring fresh engineering graduates (B.E. / B.Tech) for an IT Intern role in Pune, India. Work with a global technology and engineering company to gain practical exposure to IT operations and enterprise technology, sharpen your technical and problem-solving skills, and build a strong foundation for your corporate career.",
    requirements: [
      "Qualification: B.E. / B.Tech (fresh graduates looking to start their careers)",
      "Experience: Freshers",
      "Strong interest in IT operations and technology-related roles",
      "Solid analytical, technical, and problem-solving aptitude",
      "Eagerness to gain hands-on corporate experience and collaborate across teams",
    ],
    applyUrl: "https://jobs.johnsoncontrols.com/job/WD30286302",
    postedAt: "2026-12-03",
    expiresAt: "2026-12-18",
  },
  {
    slug: "hp-enterprise-financial-analyst-sales-processing-analyst-bangalore",
    title: "Financial Analyst / Sales Processing Analyst",
    company: "Hewlett Packard Enterprise",
    location: "Bangalore, India",
    workMode: "On-site",
    type: "Full-time",
    level: "Fresher",
    description:
      "Hewlett Packard Enterprise (HPE) Off Campus Drive 2026 is hiring freshers (0–2 years experience) for Financial Analyst and Sales Processing Analyst roles in Bangalore. In the Finance and Corporate Strategy team, you will ensure the business's capital strategies are operationally supported and strategically focused—gathering and analyzing financial data to influence business decisions, drive initiatives, and secure strong return on investment.",
    requirements: [
      "Bachelor's or Master's degree (any batch graduates eligible; business or economics focus recommended)",
      "Experience: Fresher – 2 Years (typically 0+ years of experience as a financial analyst)",
      "Provide financial analysis, perform data extraction, and analyze data to make recommendations",
      "Handle financial business issues, support business initiatives with analytics, and learn company financial processes",
      "Basic understanding of accounting processes and strong analytical skills",
      "Proficiency in business applications (such as Microsoft Excel), communication, and teamwork",
    ],
    applyUrl: "https://careers.hpe.com/us/en/job/1217428/Financial-Analyst",
    applyLinks: [
      {
        label: "Apply: Financial Analyst",
        url: "https://careers.hpe.com/us/en/job/1217428/Financial-Analyst",
      },
      {
        label: "Apply: Sales Processing Analyst",
        url: "https://careers.hpe.com/us/en/job/1217728/Sales-Processing-Analyst-1",
      },
    ],
    postedAt: "2026-12-01",
    expiresAt: "2026-12-18",
  },
  {
    slug: "senior-frontend-engineer-linear-craft",
    title: "Senior Frontend Engineer (Design Systems)",
    company: "Northstar Labs",
    location: "San Francisco, CA / US Remote",
    workMode: "Remote",
    type: "Full-time",
    level: "Senior",
    salary: "$175,000 – $215,000 + equity",
    description:
      "Lead the architecture of Northstar's zero-latency collaborative workspace UI. You will own our accessible component primitives, keyboard-first command surfaces, and WebGL-free canvas performance across desktop and web.",
    requirements: [
      "5+ years shipping production TypeScript and React / Next.js applications",
      "Deep command of semantic HTML, WAI-ARIA patterns, and CSS layout systems",
      "Track record optimizing Core Web Vitals (INP, CLS, LCP) on dense interactive UIs",
      "Strong product taste and comfort partnering directly with founders and designers",
    ],
    applyUrl: "https://example.com/careers/northstar-senior-frontend",
    postedAt: "2026-11-26",
    expiresAt: "2026-11-30",
  },
  {
    slug: "founding-product-engineer-kinetic",
    title: "Founding Product Engineer",
    company: "Kinetic AI",
    location: "New York, NY",
    workMode: "Hybrid",
    type: "Full-time",
    level: "Founding",
    salary: "$160,000 – $195,000 + 1.0% equity",
    description:
      "Join a four-person seed team building developer observability for real-time voice and agent workflows. You will ship end-to-end features weekly from customer calls straight into production.",
    requirements: [
      "Experience building full-stack TypeScript web products with Next.js App Router",
      "Ability to turn ambiguous customer workflows into crisp, fast interfaces",
      "Familiarity with streaming APIs, telemetry pipelines, and PostgreSQL",
      "Bias for shipping small, measurable increments with high engineering rigor",
    ],
    applyUrl: "https://example.com/careers/kinetic-founding-engineer",
    postedAt: "2026-11-22",
    expiresAt: "2026-11-29",
  },
  {
    slug: "staff-platform-engineer-arc-cloud",
    title: "Staff Platform Engineer (Edge Runtime)",
    company: "Arc Cloud",
    location: "London, UK / EMEA",
    workMode: "Remote",
    type: "Full-time",
    level: "Staff",
    salary: "£125,000 – £150,000",
    description:
      "Design and harden multi-region container scheduling and cold-start optimization for Arc's globally distributed compute mesh. Work closely with runtime maintainers and enterprise infrastructure teams.",
    requirements: [
      "7+ years building distributed systems, proxies, or developer platforms in Go or Rust",
      "Deep knowledge of Linux namespaces, cgroups, eBPF, or Firecracker microVMs",
      "Experience leading technical RFCs and mentoring senior infrastructure engineers",
      "Clear written communication across async, distributed engineering teams",
    ],
    applyUrl: "https://example.com/careers/arc-staff-platform",
    postedAt: "2026-11-18",
    expiresAt: "2026-11-28",
  },
  {
    slug: "growth-seo-engineer-verve",
    title: "Technical SEO & Growth Engineer",
    company: "Verve Commerce",
    location: "Austin, TX",
    workMode: "On-site",
    type: "Full-time",
    level: "Mid-level",
    salary: "$130,000 – $155,000",
    description:
      "Own programmatic landing pages, structured data architecture, and crawl budget efficiency across millions of merchant catalog pages. Bridge engineering and organic growth to compound non-paid acquisition.",
    requirements: [
      "3+ years working with Next.js SSR/SSG, sitemaps, canonicals, and Schema.org JSON-LD",
      "Fluency in log-file crawl analysis, Search Console diagnostics, and Lighthouse",
      "Ability to build A/B testable templates without hurting page speed or semantics",
      "Analytical mindset with SQL and event attribution experience",
    ],
    applyUrl: "https://example.com/careers/verve-seo-engineer",
    postedAt: "2026-11-14",
    expiresAt: "2026-11-25",
  },
  {
    slug: "product-designer-motion-systems-loomis",
    title: "Senior Product Designer (Interaction & Motion)",
    company: "Loomis Studio",
    location: "Berlin, Germany / CET",
    workMode: "Hybrid",
    type: "Contract",
    level: "Senior",
    description:
      "Partner with our core product squad over a 6-month engagement to refine onboarding flows, interactive product tours, and a dark-mode-first component library.",
    requirements: [
      "Portfolio demonstrating shipped B2B SaaS or developer tools with refined micro-interactions",
      "Fluency in Figma variables, design tokens, and prototyping with Framer Motion or CSS",
      "Strong accessibility instincts around contrast, focus states, and reduced-motion",
      "Available at least 30 hours/week overlapping CET business hours",
    ],
    applyUrl: "https://example.com/careers/loomis-product-designer",
    postedAt: "2026-11-09",
    expiresAt: "2026-11-20",
  },
  {
    slug: "backend-api-engineer-cobalt-archive",
    title: "Backend API Engineer (Billing & Ledger)",
    company: "Cobalt Ledger",
    location: "Toronto, Canada",
    workMode: "Remote",
    type: "Part-time",
    level: "Mid-level",
    salary: "CAD $85/hr – $105/hr",
    description:
      "Help maintain double-entry ledger reconciliation workers, idempotent webhook processors, and audit-ready export endpoints for mid-market finance teams.",
    requirements: [
      "3+ years designing reliable REST/GraphQL APIs in TypeScript, Go, or Python",
      "Strong grasp of database transactions, idempotency keys, and retry semantics",
      "Experience integrating Stripe Connect or multi-currency settlement systems",
      "Comfortable writing thorough integration tests and concise runbooks",
    ],
    applyUrl: "https://example.com/careers/cobalt-backend-api",
    postedAt: "2026-10-05",
    expiresAt: "2026-11-15",
  },
];

export function isJobExpired(
  job: Pick<Job, "expiresAt">,
  referenceDate = new Date(),
): boolean {
  if (!job.expiresAt) return false;
  // Treat expiresAt (YYYY-MM-DD) as inclusive through the end of that UTC day.
  const expiryEndMs = Date.parse(`${job.expiresAt}T23:59:59.999Z`);
  if (Number.isNaN(expiryEndMs)) return false;
  return referenceDate.getTime() > expiryEndMs;
}

export function getSortedJobs(): Job[] {
  return [...jobs].sort((a, b) => b.postedAt.localeCompare(a.postedAt));
}

export function getLatestJobs(limit = 4): Job[] {
  return getSortedJobs().slice(0, limit);
}

export function getActiveJobs(limit?: number): Job[] {
  const active = getSortedJobs().filter((job) => !isJobExpired(job));
  return typeof limit === "number" ? active.slice(0, limit) : active;
}

export function getJobBySlug(slug: string): Job | undefined {
  return jobs.find((job) => job.slug === slug);
}

export function formatJobDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}
