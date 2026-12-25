export type ResourceIconKey = "resume" | "internship" | "interview" | "strategy";

export type InlineRun =
  | string
  | {
      text: string;
      href: string;
      external?: boolean;
    };

export type ArticleBlock =
  | { type: "p"; runs: InlineRun[] }
  | { type: "h3"; text: string }
  | { type: "ul"; items: InlineRun[][] }
  | { type: "ol"; items: Array<{ title: string; body: InlineRun[] }> }
  | { type: "snippet"; label: string; text: string }
  | { type: "visual"; component: "ai-interview-stats" | "ai-interview-comparison" }
  | {
      type: "cta";
      heading: string;
      body: string;
      primaryHref: string;
      primaryLabel: string;
      secondaryHref: string;
      secondaryLabel: string;
    };

export interface ResourceFaqItem {
  question: string;
  answer: string;
}

export interface ResourceGuide {
  slug: string;
  tag: string;
  iconKey: ResourceIconKey;
  title: string;
  summary: string;
  readTime: string;
  updatedAt: string;
  publishDate?: string;
  seoTitle?: string;
  metaDescription?: string;
  category?: string;
  tags?: string[];
  primaryKeyword?: string;
  author?: string;
  checklist: string[];
  sections: Array<{
    heading: string;
    body: string;
    blocks?: ArticleBlock[];
  }>;
  faqs?: ResourceFaqItem[];
}

export const RESOURCE_GUIDES: ResourceGuide[] = [
  {
    slug: "ai-assisted-coding-interviews-guide",
    tag: "AI Interviews",
    category: "Interviews",
    iconKey: "interview",
    title:
      "AI-Assisted Coding Interviews: 2026 Format Rules at Meta, Canva, and Anthropic",
    seoTitle: "AI-Assisted Coding Interviews: 2026 Prep Guide",
    metaDescription:
      "Compare AI-assisted coding interviews at Meta, Canva, and Anthropic. Learn verified format rules, grading rubrics, and a practical prep checklist.",
    summary:
      "Compare verified AI coding interview policies at Meta, Canva, and Anthropic, see what hiring teams actually grade, and prepare for both AI-enabled and no-AI rounds.",
    readTime: "8 min read",
    publishDate: "2026-12-25",
    updatedAt: "2026-12-25",
    author: "Vaibhav Singh",
    primaryKeyword: "AI-assisted coding interviews",
    tags: [
      "AI Interviews",
      "Coding Interviews",
      "Tech Hiring",
      "Software Engineering",
    ],
    checklist: [
      "Confirm AI permissions in writing with your recruiter 48 hours before every technical round.",
      "Practice debugging and extending unfamiliar 4-to-6 file repositories using a chat-only workflow.",
      "Keep unassisted coding sharp: 34% of hiring teams still ban AI completely during assessments.",
    ],
    sections: [
      {
        heading: "Why AI interview rules now split across companies",
        body: "AI-assisted coding interviews have moved from niche pilots to mainstream software engineering loops, yet hiring teams do not agree on a single rulebook.",
        blocks: [
          {
            type: "p",
            runs: [
              "AI-assisted coding interviews have moved from niche pilots to mainstream software engineering loops, yet hiring teams do not agree on a single rulebook. According to ",
              {
                text: "CoderPad's State of Tech Hiring 2026",
                href: "https://coderpad.io/survey-reports/coderpad-state-of-tech-hiring-2026/",
                external: true,
              },
              " survey of more than 650 developers, recruiters, and hiring leaders, 46% of hiring teams allow AI in assessments with varying rules, 34% ban it entirely, and 20% decide case by case.",
            ],
          },
          {
            type: "p",
            runs: [
              "For engineers preparing for US and global tech loops, guessing wrong carries real cost. Showing up to a strict no-AI round with an active assistant risks disqualification. Freezing in an AI-enabled round because you refused to use available tools leaves engineering signal on the table. This guide breaks down verified policies from Meta, Canva, and Anthropic, compares what interviewers grade, and gives you a repeatable workflow for both formats.",
            ],
          },
        ],
      },
      {
        heading: "What Are AI-Assisted Coding Interviews?",
        body: "AI-assisted coding interviews are live technical evaluations where candidates may use an approved coding assistant to debug, build, and test software.",
        blocks: [
          {
            type: "snippet",
            label: "Quick answer",
            text: "AI-assisted coding interviews are live technical evaluations where candidates may use an approved coding assistant, either inside a controlled browser sandbox or in their own IDE, to debug, build, and test software. Instead of grading raw syntax speed or memorized algorithms, interviewers score problem scoping, prompt clarity, code verification, debugging judgment, and architectural trade-offs.",
          },
          {
            type: "p",
            runs: [
              "That shift tracks directly with daily engineering habits. CoderPad found that 82% of developers report generative AI is useful in their day-to-day work, and 54% would experience a measurable productivity drop if those tools were removed. Meanwhile, the ",
              {
                text: "Karat AI Workforce Transformation Report",
                href: "https://karat.com/resource/ai-workforce-transformation-report/",
                external: true,
              },
              ", based on 400 senior engineering leaders across three major global tech markets, found an average 34% productivity lift from AI enablement. In the same survey, 71% of engineering leaders said AI has made traditional technical skills harder to evaluate as a standalone signal, and 73% reported that strong engineers who use AI well are worth at least three times their total compensation.",
            ],
          },
          {
            type: "p",
            runs: [
              "Candidate behavior has already adapted faster than formal policy. Karat reports that 62% of candidates use AI during technical evaluation processes. Rather than relying only on detection tools, leading engineering organizations now split loops cleanly between rounds that require AI fluency and rounds that measure unassisted fundamentals.",
            ],
          },
          { type: "visual", component: "ai-interview-stats" },
        ],
      },
      {
        heading: "Company Rules Compared: Meta vs. Canva vs. Anthropic",
        body: "Before writing a single line of code, map each target company to sandboxed AI, bring-your-own-environment AI, or human-first no-AI.",
        blocks: [
          {
            type: "p",
            runs: [
              "No two hiring loops handle AI identically. Before writing a single line of code, candidates should map each target company to one of three distinct models: sandboxed AI, bring-your-own-environment (BYOE) AI, or human-first no-AI.",
            ],
          },
          { type: "h3", text: "Meta: Sandboxed Multi-File CoderPad Round" },
          {
            type: "p",
            runs: [
              "As detailed in ",
              {
                text: "Hello Interview's breakdown of Meta's AI-enabled coding interview",
                href: "https://www.hellointerview.com/blog/metas-ai-enabled-coding-interview-how-to-prepare",
                external: true,
              },
              ", Meta replaced one traditional coding round in its software engineering and engineering manager onsite loops (from mid-level up through E7 and M2) with a 60-minute AI-enabled session. The round runs inside a three-panel CoderPad workspace: a file explorer on the left, a multi-file code editor in the middle, and instructions plus an integrated AI assistant chat panel on the right.",
            ],
          },
          {
            type: "ul",
            items: [
              [
                "Built-in assistant only: The integrated AI panel can read project context, but it responds in chat and does not rewrite files directly. You inspect and apply changes yourself.",
              ],
              [
                "No external tools: Browser tabs, personal IDEs, and outside assistants are prohibited during the session.",
              ],
              [
                "Phased multi-file work: Instead of a blank editor, candidates enter a small repository and typically move through three stages: debugging failing tests or existing defects, implementing a new feature, and optimizing or handling edge cases.",
              ],
            ],
          },
          { type: "h3", text: "Canva: Bring Your Own Environment" },
          {
            type: "p",
            runs: [
              "In June 2025, Simon Newton published ",
              {
                text: "Canva's engineering policy announcement",
                href: "https://www.canva.dev/blog/engineering/yes-you-can-use-ai-in-our-interviews/",
                external: true,
              },
              ", explaining why almost half of Canva's frontend and backend engineers were already daily active users of AI coding tools. Canva opted for transparency over detection and replaced its traditional computer science fundamentals round for backend, machine learning, and frontend candidates with an AI-assisted coding competency.",
            ],
          },
          {
            type: "p",
            runs: [
              "Candidates share their screen using their own local setup and preferred AI-integrated editor, such as Cursor, GitHub Copilot, or Claude. Tasks are intentionally open-ended and realistic so a single copy-pasted prompt cannot solve them. Interviewers score how candidates plan before generating code, direct the tool through incremental steps, debug defects, retain technical ownership, and defend design choices.",
            ],
          },
          {
            type: "h3",
            text: "Anthropic: Default No-AI Policy With Explicit Exceptions",
          },
          {
            type: "p",
            runs: [
              "By contrast, ",
              {
                text: "Anthropic's Candidate AI Guidance",
                href: "https://www.anthropic.com/candidate-ai-guidance",
                external: true,
              },
              " sets a clear default: use AI to refine your ideas, not replace them. Anthropic encourages candidates to use Claude to prepare, research the company, and practice mock questions. On resumes and application drafts, candidates are asked to write their own first draft and use AI only to polish structure and clarity.",
            ],
          },
          {
            type: "p",
            runs: [
              "During take-home assessments and live interviews, however, Anthropic's default rule is no AI assistance unless the instructions explicitly specify an exception for a particular role or round. For example, specialized product or engineering loops may invite AI collaboration, while standard live rounds test unassisted reasoning and code reading in real time.",
            ],
          },
        ],
      },
      {
        heading: "How to Compare the Three Interview Models",
        body: "Looking at Meta, Canva, and Anthropic side by side highlights the operational differences that change how you prepare.",
        blocks: [
          {
            type: "p",
            runs: [
              "Looking at all three side by side highlights the operational differences that change how you prepare.",
            ],
          },
          { type: "visual", component: "ai-interview-comparison" },
          {
            type: "cta",
            heading: "Targeting engineering roles with modern interview loops?",
            body: "Browse verified software engineering openings and compare hiring teams on HingeOut before finalizing your prep plan.",
            primaryHref: "/jobs",
            primaryLabel: "Browse Open Roles",
            secondaryHref: "/companies",
            secondaryLabel: "Explore Companies",
          },
        ],
      },
      {
        heading:
          "What Interviewers Actually Grade in AI-Assisted Coding Interviews",
        body: "When a model can draft boilerplate in seconds, evaluators grade problem decomposition, constraint control, verification, debugging ownership, and trade-off defense.",
        blocks: [
          {
            type: "p",
            runs: [
              "The biggest mistake experienced engineers make in AI-assisted coding interviews is optimizing for typing speed. When a model can draft boilerplate in seconds, generating code stops being a differentiator. Evaluators shift their rubric toward five observable behaviors:",
            ],
          },
          {
            type: "ol",
            items: [
              {
                title: "Problem Decomposition Before Prompting",
                body: [
                  "Strong candidates read the repository, restate requirements, identify constraints, and outline a plan out loud before touching the chat panel. Candidates who paste the entire prompt verbatim into an assistant usually waste time chasing sprawling, buggy diffs.",
                ],
              },
              {
                title: "Context and Constraint Control",
                body: [
                  "High-signal prompts specify exact interfaces, data types, error expectations, and existing helper functions. Short, targeted requests produce inspectable patches that match repository conventions.",
                ],
              },
              {
                title: "Skeptical Code Verification",
                body: [
                  "Assistants routinely introduce subtle regressions, miss null checks, break edge cases, or invent non-existent library methods. Running unit tests early and tracing boundary conditions manually signals production maturity.",
                ],
              },
              {
                title: "Debugging Ownership",
                body: [
                  "When a test fails, interviewers watch whether you form a hypothesis from the stack trace or blindly paste the error back into chat hoping the model guesses correctly. Explaining the root cause before asking for a fix proves genuine ownership.",
                ],
              },
              {
                title: "Trade-Off Defense",
                body: [
                  "Expect follow-up questions on time complexity, memory footprint, maintainability, security assumptions, and what you would change with another day of engineering time.",
                ],
              },
            ],
          },
        ],
      },
      {
        heading: "A 5-Step Preparation Playbook for Both Formats",
        body: "Build muscle memory for both AI-enabled and unassisted loops instead of betting everything on one format.",
        blocks: [
          {
            type: "p",
            runs: [
              "Because 46% of hiring teams permit AI while 34% ban it, candidates in an active search should build muscle memory for both modes instead of betting everything on one style. Pair this checklist with our broader ",
              { text: "career resources and interview guides", href: "/resources" },
              " to keep your resume, project deep dives, and coding prep aligned.",
            ],
          },
          { type: "h3", text: "1. Confirm Rules in Writing Before Every Round" },
          {
            type: "p",
            runs: [
              "Email your recruiter 48 hours ahead and ask three specific questions: Is AI allowed in this stage? If yes, must I use a built-in sandbox assistant or my local IDE? Are web documentation searches allowed? Turn off auto-complete plugins in your editor before any no-AI session so an accidental suggestion never raises an integrity flag.",
            ],
          },
          { type: "h3", text: "2. Practice Unfamiliar Multi-File Repositories" },
          {
            type: "p",
            runs: [
              "Traditional single-function practice does not prepare you for Meta-style or Canva-style rounds. Clone small open-source CLI tools or REST APIs (300 to 800 lines across four to six files) and run a 60-minute drill:",
            ],
          },
          {
            type: "ul",
            items: [
              ["Spend 10 minutes mapping entry points, data flow, and existing tests."],
              ["Spend 15 minutes fixing a seeded bug or adding a missing test case."],
              ["Spend 25 minutes adding a bounded feature with clear input validation."],
              ["Spend 10 minutes auditing edge cases, complexity, and cleanup."],
            ],
          },
          { type: "h3", text: "3. Rehearse a Chat-Only Workflow" },
          {
            type: "p",
            runs: [
              "Many sandbox platforms mirror Meta's CoderPad layout, where the model cannot edit files directly. Disable autonomous agent edits during practice twice a week and restrict yourself to chat Q&A. Reading snippets carefully before inserting them builds the exact review habit sandbox interviewers evaluate.",
            ],
          },
          { type: "h3", text: "4. Keep Unassisted Coding Sharp" },
          {
            type: "p",
            runs: [
              "Anthropic's default policy and Meta's remaining traditional rounds still require strong solo execution. Dedicate at least one weekly session to coding a practical data processing, caching, or rate-limiting task with zero AI autocomplete and full test coverage. Verify edge cases manually: empty inputs, duplicates, invalid types, and boundary limits.",
            ],
          },
          {
            type: "h3",
            text: "5. Build a Short Audit Checklist for Generated Code",
          },
          {
            type: "p",
            runs: [
              "Whenever you accept AI-generated code in a live interview, pause for 20 seconds and run four quick checks:",
            ],
          },
          {
            type: "ul",
            items: [
              ["Does every imported module and method actually exist in this environment?"],
              ["Are error states and invalid inputs handled explicitly rather than silently swallowed?"],
              ["Does the change match the naming, typing, and structure of surrounding files?"],
              ["Can I explain every line and its runtime complexity without re-reading the chat?"],
            ],
          },
        ],
      },
      {
        heading: "Common Mistakes That Fail AI-Enabled Rounds",
        body: "Even senior engineers fail AI-assisted rounds through preventable communication and verification habits.",
        blocks: [
          {
            type: "p",
            runs: [
              "Even senior engineers fail AI-assisted rounds through preventable habits:",
            ],
          },
          {
            type: "ul",
            items: [
              [
                "Silent prompting: Typing five prompts in silence breaks interviewer visibility. Narrate what you are asking the model to do and why you accepted or rejected its suggestion.",
              ],
              [
                "Accepting bloated rewrites: Asking an assistant to rewrite an entire module destroys diff readability and introduces hard-to-spot bugs.",
              ],
              [
                "Skipping the test runner: Trusting code because it looks clean almost always misses a failing edge case in a timed multi-phase loop.",
              ],
              [
                "Refusing to use allowed tools: In BYOE or AI-enabled rounds, ignoring the assistant while running out of time on boilerplate signals weak workflow judgment rather than principled rigor.",
              ],
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        question:
          "Are AI coding assistants allowed in software engineering interviews in 2026?",
        answer:
          "It depends on the company and the specific round. CoderPad's 2026 survey reports that 46% of hiring teams allow AI with varying rules, 34% ban it completely, and 20% decide case by case, so always confirm exact permissions with your recruiter before each session.",
      },
      {
        question: "How does Meta's AI-enabled coding interview work?",
        answer:
          "Meta's AI-enabled round runs for 60 minutes inside a three-panel CoderPad workspace containing a file tree, multi-file code editor, and built-in AI chat panel. External tabs and tools are prohibited, and candidates typically debug existing code, add a feature, and handle edge cases while reviewing any AI suggestions themselves.",
      },
      {
        question: "Does Anthropic allow Claude during live coding interviews?",
        answer:
          "Anthropic's default Candidate AI Guidance prohibits AI assistance during take-home assessments and live interviews unless instructions explicitly state otherwise for a specific role. Candidates are encouraged to use Claude beforehand to prepare, research the company, and refine drafts they wrote themselves.",
      },
      {
        question: "What do interviewers score when AI tools are permitted?",
        answer:
          "Interviewers grade engineering judgment rather than raw typing speed. Key signals include planning before prompting, supplying clear constraints, running tests to catch model errors, explaining root causes while debugging, and defending technical trade-offs on the final code.",
      },
      {
        question: "Should I still practice coding without AI?",
        answer:
          "Yes. More than a third of hiring teams ban AI in technical assessments, and many companies that offer an AI-enabled round still include traditional unassisted coding or code-reading stages in the same onsite loop.",
      },
    ],
  },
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
