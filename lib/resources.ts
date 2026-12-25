export type ResourceIconKey = "resume" | "internship" | "interview" | "strategy";

export interface ResourceGuide {
  slug: string;
  tag: string;
  iconKey: ResourceIconKey;
  title: string;
  summary: string;
  readTime: string;
  updatedAt: string;
  checklist: string[];
  sections: Array<{
    heading: string;
    body: string;
  }>;
}

export const RESOURCE_GUIDES: ResourceGuide[] = [
  {
    slug: "resume-checklist",
    tag: "Resume & ATS",
    iconKey: "resume",
    title: "Engineering & Fresher Resume Checklist",
    summary:
      "Structure your one-page resume so recruiters and applicant tracking systems immediately spot impact, stack depth, and academic alignment.",
    readTime: "4 min read",
    updatedAt: "2026-12-01",
    checklist: [
      "Lead with measurable outcomes (latency reduced, test coverage added, throughput improved) instead of tool lists alone.",
      "Match skills to the official job description using exact domain terms (e.g., Python, C++, CAN diagnostics, distributed systems).",
      "Keep formatting single-column with crisp typography so ATS parsers extract every bullet cleanly.",
    ],
    sections: [
      {
        heading: "1. Use an ATS-safe single-column layout",
        body: "Avoid multi-column tables, skill progress bars, or floating icons that scramble text order in enterprise applicant tracking systems (Workday, Taleo, Eightfold, Yello). Stick to clear section headings: Education, Experience / Internships, Projects, and Technical Skills.",
      },
      {
        heading: "2. Write outcome-first project bullets",
        body: "Recruiters scan resumes in under 10 seconds. Pair what you built with how you measured it—for example, mention API response latency reductions, test coverage gained, dataset sizes processed, or deployment automation saved.",
      },
      {
        heading: "3. Tailor keywords to each official posting",
        body: "Before uploading your PDF, check the core requirements section on the official company portal and ensure your verified coursework, languages, and frameworks use the exact terminology listed in the role.",
      },
    ],
  },
  {
    slug: "internship-playbook",
    tag: "Internships",
    iconKey: "internship",
    title: "Fresher & Internship Application Playbook",
    summary:
      "Stand out in early-career hiring pipelines at engineering leaders by applying early with focused project proof.",
    readTime: "5 min read",
    updatedAt: "2026-12-01",
    checklist: [
      "Apply directly through the official company portal soon after openings go live to avoid cutoff batching.",
      "Highlight 2-3 technical or academic projects with architecture notes, trade-offs, and test validation.",
      "Prepare short explanations of fundamentals covered in coursework: OS, networks, OOP, debugging, and core systems.",
    ],
    sections: [
      {
        heading: "1. Timing matters more than volume",
        body: "Popular fresher drives often cross thousands of applications within 24–48 hours. Checking official portals early and submitting a clean, accurate application right after a role goes live dramatically improves shortlist odds.",
      },
      {
        heading: "2. Back up projects with runnable proof",
        body: "Include working GitHub links, brief README architecture diagrams, and clear setup instructions. Interviewers frequently ask why you chose a specific database, caching pattern, or testing approach.",
      },
      {
        heading: "3. Keep campus TPO notifications aligned",
        body: "Some mega off-campus registration forms (such as Infosys or EY campus portals) explicitly ask candidates to coordinate with their Training & Placement Officer while completing the online form.",
      },
    ],
  },
  {
    slug: "interview-prep",
    tag: "Interviews",
    iconKey: "interview",
    title: "Technical & Behavioral Interview Framework",
    summary:
      "Navigate coding rounds, systems diagnostics, and behavioral conversations calmly without over-rehearsed scripts.",
    readTime: "5 min read",
    updatedAt: "2026-12-01",
    checklist: [
      "Clarify constraints, edge cases, and expected scale out loud before writing the first line of code.",
      "Structure past experience stories using Situation, Decision, Execution, and Measurable Result.",
      "Keep thoughtful questions ready for interviewers about codebase ownership, onboarding, and team cadence.",
    ],
    sections: [
      {
        heading: "1. Think out loud during problem solving",
        body: "Interviewers evaluate your debugging process just as closely as your final syntax. Restate the problem, check boundary conditions (empty inputs, duplicates, large constraints), and outline a brute-force baseline before optimizing.",
      },
      {
        heading: "2. Revise CS fundamentals alongside DSA",
        body: "Early-career interviews in India routinely test SQL joins/indexing, HTTP status codes, REST APIs, OS concurrency, OOP design, and basic debugging scenarios alongside arrays, strings, trees, and graphs.",
      },
      {
        heading: "3. Prepare 3 concrete project stories",
        body: "Have clear answers ready for a hard bug you diagnosed, a technical trade-off you made under time pressure, and how you collaborated across teammates.",
      },
    ],
  },
  {
    slug: "targeting-roles",
    tag: "Strategy",
    iconKey: "strategy",
    title: "How to Shortlist High-Fit Roles Faster",
    summary:
      "Avoid spray-and-pray fatigue by filtering opportunities around domain fit, location flexibility, and growth trajectory.",
    readTime: "4 min read",
    updatedAt: "2026-12-01",
    checklist: [
      "Bookmark 5-8 strong-fit roles on HingeOut before batching tailored applications in focused 45-minute blocks.",
      "Cross-check core vs. bonus qualifications — meeting 70%+ of core criteria is typically worth an application.",
      "Track submission dates and follow official company portal status updates rather than duplicate postings.",
    ],
    sections: [
      {
        heading: "1. Filter by eligibility and work mode first",
        body: "Narrow opportunities by graduation batch, location, and role category (Software Engineering, Data & AI, Embedded & Systems, Consulting & Finance) before spending time filling long forms.",
      },
      {
        heading: "2. Don't self-reject over nice-to-have bullets",
        body: "Entry-level descriptions list ideal toolsets. If you meet degree, batch, and core language fundamentals, apply directly rather than waiting until you check every optional skill.",
      },
      {
        heading: "3. Track every application in one place",
        body: "Save shortlisted roles and update statuses (Saved, Applied, Interviewing, Offer) in your HingeOut account so follow-ups and assessment deadlines never slip.",
      },
    ],
  },
];

export function getResourceBySlug(slug: string): ResourceGuide | undefined {
  return RESOURCE_GUIDES.find((guide) => guide.slug === slug);
}
