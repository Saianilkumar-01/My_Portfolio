export interface SkillCategory {
  id: string;
  category: string;
  summary: string;
  items: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date?: string;
  credentialId?: string;
  verificationUrl?: string;
  description: string;
}

export interface LeadershipItem {
  role: string;
  organization: string;
  period?: string;
  description: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  score: string;
  details: string;
}

export interface CompetitiveStat {
  label: string;
  value: string;
  detail: string;
}

export interface CompetitiveGroup {
  groupTitle: string;
  stats: CompetitiveStat[];
}

export interface CompetitiveProfile {
  platform: string;
  handle: string;
  url: string;
}

export const siteMeta = {
  siteName: "Pappala Sai Anil Kumar",
  titleTemplate: "%s | Pappala Sai Anil Kumar",
  defaultTitle: "Pappala Sai Anil Kumar — Generative AI & AI/ML Engineer",
  description:
    "Portfolio of Pappala Sai Anil Kumar, a Computer Science undergraduate at KL University focused on Generative AI, Artificial Intelligence, Machine Learning, Data Science, and Algorithmic Problem-Solving.",
  keywords:
    "Pappala Sai Anil Kumar, Generative AI, AI/ML Engineer, Data Science, Python, Java, Competitive Programming, KL University",
  themeColor: "#111111",
  locale: "en_US",
  ogImage: "/og-image.svg",
  siteUrl: "https://github.com/Saianilkumar-01",
};

export const personalInfo = {
  name: "Pappala Sai Anil Kumar",
  shortName: "Sai Anil Kumar",
  monogram: "PSAK",
  title: "Generative AI & AI/ML Engineer | Data Science Enthusiast",
  openToWorkBadge: "Open to Work • AI/ML & GenAI Internships",
  location: "Vijayawada, Andhra Pradesh, India",
  email: "240030006csehte@gmail.com",
  resumePath: "/resume/Pappala_Sai_Anil_Kumar_Resume.pdf",
  resumeFilename: "Pappala_Sai_Anil_Kumar_Resume.pdf",
  github: "https://github.com/Saianilkumar-01",
  linkedin: "https://www.linkedin.com/in/sai-anil-kumar-pappala-14292a386/",
  codechef: "https://www.codechef.com/users/kl2400030006",
  hackerrank: "https://www.hackerrank.com/kl2400030006",
  leetcode: "https://leetcode.com/u/saianilkumar_01/",
  graduationYear: "2028",
  cgpa: "9.46 / 10",
  university: "Koneru Lakshmaiah University (KL University)",
};

export const heroContent = {
  intro:
    "B.Tech Computer Science student at KL University (9.46 CGPA) exploring Generative AI, Machine Learning, Data Science, and algorithmic problem-solving with Python and Java.",
  primaryCta: {
    label: "Download Resume",
    href: personalInfo.resumePath,
    download: personalInfo.resumeFilename,
  },
  secondaryCta: {
    label: "View Projects",
    href: "/projects",
  },
};

export const aboutContent = {
  headline:
    "I'm a Computer Science undergraduate driven by Generative AI, Machine Learning, Data Science, and algorithmic problem-solving.",
  paragraphs: [
    "Currently pursuing my B.Tech in Computer Science and Engineering at Koneru Lakshmaiah University (KL University) with a 9.46 / 10 CGPA (Class of 2028), I build strong engineering foundations in Java, Python, C++, C, SQL, data structures, and object-oriented design.",
    "My core interests lie at the intersection of Artificial Intelligence, Generative AI, Machine Learning, and Data Science — from studying intelligent workflows and AI-assisted development to analyzing data with SQL and solving complex optimization problems under competitive constraints.",
    "Beyond coursework, I stay actively involved in AI/ML research discussions and workshops through the Kognitiv AI Technical Club at KL University, coordinate peer learning programs at ElevateToOne, and practice algorithmic problem-solving across 270+ DSA challenges.",
  ],
  highlights: [
    "Generative AI",
    "Artificial Intelligence",
    "Machine Learning",
    "Data Science",
    "Java & Python",
    "Problem-Solving & Algorithms",
  ],
};

export const skillCategories: SkillCategory[] = [
  {
    id: "generative-ai",
    category: "Generative AI",
    summary:
      "AI-assisted development workflows, prompt engineering fundamentals, and active exploration of generative AI systems.",
    items: [
      "GitHub Copilot (Certified)",
      "AI-Assisted Workflows",
      "Generative AI Foundations",
    ],
  },
  {
    id: "ai-ml",
    category: "Artificial Intelligence & Machine Learning",
    summary:
      "Active participation in AI/ML research discussions, workshops, and foundational algorithmic problem-solving.",
    items: [
      "AI/ML Research & Workshops",
      "Dynamic Programming & Graph Algorithms",
      "Complexity & Optimization Analysis",
    ],
  },
  {
    id: "data-science",
    category: "Data Science",
    summary:
      "Structured data querying, relational schema modeling, and analytical reasoning for data-driven workflows.",
    items: [
      "SQL Data Analysis",
      "Relational Data Modeling",
      "Query Optimization",
    ],
  },
  {
    id: "languages",
    category: "Programming Languages",
    summary:
      "Core languages used for AI/ML exploration, object-oriented programming, competitive coding, and data querying.",
    items: ["Python", "Java", "C++", "C", "SQL"],
  },
  {
    id: "databases",
    category: "Databases",
    summary:
      "Designing normalized schemas, writing complex analytical queries, and tuning database performance.",
    items: [
      "MySQL",
      "Relational Database Design",
      "Schema Design",
      "Query Optimization",
    ],
  },
  {
    id: "cloud",
    category: "Cloud Computing",
    summary:
      "Cloud infrastructure fundamentals and architecture principles.",
    items: ["AWS", "Cloud Architecture Foundations"],
  },
  {
    id: "tools",
    category: "Development Tools",
    summary:
      "Daily tools for version control, collaborative development, and AI-augmented coding.",
    items: ["Git", "GitHub", "VS Code", "GitHub Copilot"],
  },
  {
    id: "cs-fundamentals",
    category: "Computer Science Fundamentals",
    summary:
      "Strong academic and competitive foundation across core CS theory and systems.",
    items: [
      "Object-Oriented Design (Java)",
      "Data Structures & Algorithms",
      "Complexity Analysis",
      "Database Management Systems",
      "Computer Networks",
      "Operating Systems",
      "Problem-Solving",
    ],
  },
];

export const competitiveProgramming = {
  title: "Competitive Programming",
  subtitle:
    "Consistent algorithmic problem-solving across data structures, dynamic programming, graphs, trees, and complexity analysis.",
  groups: [
    {
      groupTitle: "CodeChef & Overall DSA",
      stats: [
        {
          label: "DSA Problems Solved",
          value: "270+",
          detail: "Data structures, dynamic programming, graphs, trees & complexity analysis",
        },
        {
          label: "CodeChef Rating",
          value: "1465",
          detail: "Highest rating achieved: 1531",
        },
        {
          label: "Highest CodeChef Rating",
          value: "1531",
          detail: "Time-constrained algorithmic challenges",
        },
        {
          label: "Rated Contests",
          value: "22+",
          detail: "Competitive algorithm & data structure rounds",
        },
      ],
    },
    {
      groupTitle: "LeetCode Performance",
      stats: [
        {
          label: "LeetCode Contest Rating",
          value: "1,473",
          detail: "6 contests attended • Top 53.55% • Global Rank 476,683 / 897,632",
        },
        {
          label: "LeetCode Problems Solved",
          value: "73",
          detail: "59 Easy • 13 Medium • 1 Hard",
        },
        {
          label: "Languages & Topics",
          value: "Python3 & MySQL",
          detail: "Python3 (72), MySQL (1) • Dynamic Programming, Backtracking, Monotonic Stack",
        },
        {
          label: "Yearly Activity",
          value: "100 Submissions",
          detail: "32 total active days • 7-day max streak",
        },
      ],
    },
  ] satisfies CompetitiveGroup[],
  profiles: [
    {
      platform: "LeetCode",
      handle: "saianilkumar_01",
      url: personalInfo.leetcode,
    },
    {
      platform: "CodeChef",
      handle: "kl2400030006",
      url: personalInfo.codechef,
    },
    {
      platform: "HackerRank",
      handle: "kl2400030006",
      url: personalInfo.hackerrank,
    },
  ] satisfies CompetitiveProfile[],
};

export const certifications: CertificationItem[] = [
  {
    title: "AWS Certified Solutions Architect – Associate",
    issuer: "Amazon Web Services (AWS)",
    // date: "YYYY",
    // credentialId: "Add Credential ID",
    // verificationUrl: "https://www.credly.com/...",
    description:
      "Cloud architecture certification covering scalable, resilient, and cost-optimized AWS solutions. (Add issue date, credential ID, and verification URL in src/data/portfolio.ts.)",
  },
  {
    title: "GitHub Copilot Certification",
    issuer: "GitHub",
    date: "2024",
    // credentialId: "Add Credential ID",
    // verificationUrl: "https://...",
    description:
      "Certified in AI-assisted development workflows and best practices using GitHub Copilot.",
  },
];

export const leadership: LeadershipItem[] = [
  {
    role: "Member",
    organization: "Kognitiv AI Technical Club, KL University",
    description:
      "Engaged in AI/ML research discussions, technical workshops, and hands-on projects within the club.",
  },
  {
    role: "Learning Program Coordinator",
    organization: "ElevateToOne",
    description:
      "Organized and coordinated structured learning sessions and programs for peer groups, demonstrating leadership and communication skills.",
  },
];

export const education: EducationItem[] = [
  {
    degree: "B.Tech in Computer Science and Engineering",
    institution: "Koneru Lakshmaiah University (KL University)",
    location: "Vijayawada, Andhra Pradesh",
    period: "2024 – 2028",
    score: "CGPA: 9.46 / 10",
    details:
      "Relevant Coursework: Data Structures & Algorithms, OOP with Java, Database Management Systems (SQL), Computer Networks, Operating Systems.",
  },
  {
    degree: "Intermediate (MPC)",
    institution: "Sri Chaitanya Junior College",
    location: "Andhra Pradesh",
    period: "2022 – 2024",
    score: "Percentage: 93.4%",
    details:
      "Completed higher secondary education in Mathematics, Physics, and Chemistry.",
  },
];

export const navigationLinks = [
  { title: "Home", href: "/" },
  { title: "Projects", href: "/projects" },
  { title: "About", href: "/about" },
  { title: "Contact", href: "/contact" },
];

export const socialLinks = [
  { title: "LinkedIn", href: personalInfo.linkedin },
  { title: "GitHub", href: personalInfo.github },
  { title: "LeetCode", href: personalInfo.leetcode },
  { title: "CodeChef", href: personalInfo.codechef },
  { title: "HackerRank", href: personalInfo.hackerrank },
];

export const contactContent = {
  headline: "Let's Connect for AI/ML, Generative AI & Data Science Opportunities",
  intro:
    "I am actively looking for Generative AI, Artificial Intelligence, Machine Learning, and Data Science internships where I can apply strong problem-solving, Python, Java, and data modeling skills to real-world problems.",
  availability:
    "Based in Vijayawada, Andhra Pradesh, India — open to remote and on-site internship roles.",
  ctaLabel: "Contact Me",
  ctaHref: `mailto:${personalInfo.email}?subject=Internship%20%2F%20Collaboration%20Inquiry`,
};
