export interface SkillGroup {
  id: string;
  category: string;
  items: string[];
}

export interface AchievementStat {
  label: string;
  value: string;
  countTarget?: number;
  countSuffix?: string;
  detail: string;
}

export interface CodingProfile {
  platform: string;
  handle: string;
  url: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  badgeImage?: string;
  issueDate?: string;
  expirationDate?: string;
  verificationUrl?: string;
  verified: boolean;
  examCode?: string;
  level?: string;
  description?: string;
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
  coursework?: string[];
}

export const siteMeta = {
  siteName: "Pappala Sai Anil Kumar",
  titleTemplate: "%s — Pappala Sai Anil Kumar",
  defaultTitle: "Pappala Sai Anil Kumar — CS Undergraduate | Aspiring AI/ML Engineer",
  description:
    "Portfolio of Pappala Sai Anil Kumar, B.Tech CSE student at KL University (2024–2028, CGPA 9.46/10), skilled in Java, Python, SQL, full-stack development, and AI/ML.",
  keywords:
    "Pappala Sai Anil Kumar, CS Undergraduate, AI/ML Engineer, Generative AI, Full-Stack, KL University, Python, Java",
  themeColor: "#09090b",
  locale: "en_US",
  ogImage: "/og-image.png",
  ogImageAlt: "Pappala Sai Anil Kumar — CS Undergraduate | Aspiring AI/ML Engineer",
};

export const personalInfo = {
  name: "Pappala Sai Anil Kumar",
  shortName: "Sai Anil Kumar",
  monogram: "SAK",
  headline: "CS Undergraduate | Aspiring AI/ML Engineer",
  location: "Vijayawada, Andhra Pradesh, India",
  email: "240030006csehte@gmail.com",
  resumePath: "/resume/Pappala_Sai_Anil_Kumar_Resume.pdf",
  resumeFilename: "Pappala_Sai_Anil_Kumar_Resume.pdf",
  github: "https://github.com/Saianilkumar-01",
  linkedin: "https://www.linkedin.com/in/saianilkumar01/",
  codechef: "https://www.codechef.com/users/kl2400030006",
  hackerrank: "https://www.hackerrank.com/kl2400030006",
  leetcode: "https://leetcode.com/u/saianilkumar_01/",
  graduationPeriod: "2024–2028",
  cgpa: "9.46 / 10",
  university: "Koneru Lakshmaiah University (KL University)",
};

export const heroContent = {
  intro:
    "B.Tech CSE student at KL University (9.46 CGPA) skilled in Java, Python, SQL, full-stack development, and AI/ML.",
  typingSequence: ["AI/ML", "Problem Solving", "Full-Stack"],
  primaryCta: {
    label: "Resume",
    href: personalInfo.resumePath,
    download: personalInfo.resumeFilename,
  },
  secondaryCta: {
    label: "Projects",
    href: "/projects",
  },
};

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    category: "Languages",
    items: ["Java", "Python", "C++", "C", "JavaScript", "SQL"],
  },
  {
    id: "ai-ml",
    category: "AI / ML",
    items: [
      "Machine Learning",
      "Deep Learning",
      "Generative AI",
      "OpenCV",
      "Vertex AI",
    ],
  },
  {
    id: "backend",
    category: "Backend",
    items: [
      "Spring Boot",
      "Hibernate",
      "Spring Data JPA",
      "FastAPI",
      "REST APIs",
      "JWT",
    ],
  },
  {
    id: "frontend",
    category: "Frontend",
    items: ["React.js", "HTML5", "CSS3"],
  },
  {
    id: "databases",
    category: "Databases",
    items: ["MySQL", "Relational Database Design", "SQL Optimization"],
  },
  {
    id: "architecture",
    category: "Architecture",
    items: ["Microservices", "API Gateway", "Service Discovery"],
  },
  {
    id: "tools",
    category: "Cloud & Tools",
    items: [
      "AWS",
      "Google Cloud",
      "Docker",
      "Git",
      "GitHub",
      "Eclipse",
      "VS Code",
      "Postman",
    ],
  },
];

export const achievements = {
  title: "Achievements",
  subtitle:
    "Consistent competitive programming practice across DSA, dynamic programming, graphs, and trees.",
  stats: [
    {
      label: "Problems Solved",
      value: "270+",
      countTarget: 270,
      countSuffix: "+",
      detail: "Covering DSA, dynamic programming, graphs, and trees",
    },
    {
      label: "CodeChef Highest Rating",
      value: "1531",
      countTarget: 1531,
      countSuffix: "",
      detail: "Current CodeChef rating: 1465",
    },
    {
      label: "Rated Contests",
      value: "22+",
      countTarget: 22,
      countSuffix: "+",
      detail: "Time-constrained algorithmic and data structure challenges",
    },
    {
      label: "LeetCode Contest Rating",
      value: "1473",
      countTarget: 1473,
      countSuffix: "",
      detail: "73 problems solved (59 Easy, 13 Medium, 1 Hard) • 6 contests",
    },
  ] satisfies AchievementStat[],
  profiles: [
    {
      platform: "CodeChef",
      handle: "kl2400030006",
      url: personalInfo.codechef,
    },
    {
      platform: "LeetCode",
      handle: "saianilkumar_01",
      url: personalInfo.leetcode,
    },
    {
      platform: "HackerRank",
      handle: "kl2400030006",
      url: personalInfo.hackerrank,
    },
  ] satisfies CodingProfile[],
};

export const education: EducationItem[] = [
  {
    degree: "B.Tech in Computer Science and Engineering",
    institution: "Koneru Lakshmaiah University (KL University)",
    location: "Vijayawada, Andhra Pradesh",
    period: "2024 – 2028",
    score: "CGPA: 9.46 / 10",
    coursework: [
      "Data Structures & Algorithms",
      "OOP",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
  },
  {
    degree: "Intermediate (MPC)",
    institution: "Sri Chaitanya Junior College",
    location: "Andhra Pradesh",
    period: "2022 – 2024",
    score: "93.4%",
  },
];

export const certifications: CertificationItem[] = [
  {
    id: "aws-certified-cloud-practitioner",
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services (AWS)",
    badgeImage: "/badges/aws-cloud-practitioner.png",
    issueDate: "June 17, 2026",
    examCode: "CLF-C02",
    level: "Foundational",
    verificationUrl:
      "https://www.credly.com/badges/038479ac-212b-4c7b-a646-c9e893b71c5a/public_url",
    verified: true,
    description:
      "Foundational AWS certification validating cloud concepts, core AWS services, security, architecture, and cloud economics.",
  },
  {
    id: "github-copilot",
    title: "GitHub Copilot",
    issuer: "Microsoft",
    badgeImage: "/badges/github-copilot.svg",
    issueDate: "November 22, 2025",
    expirationDate: "November 22, 2027",
    verificationUrl:
      "https://learn.microsoft.com/api/credentials/share/en-gb/Saianilkumarpappala-6881/9BB0EF74C9A4C5D4?sharingId=89D8EC1622C78C46",
    verified: true,
    description:
      "Verified credential demonstrating expertise in prompt engineering, responsible AI usage, privacy safeguards, and AI-assisted development workflows.",
  },
  {
    id: "google-cloud-skills-boost",
    title: "Google Cloud Skills Boost (Diamond League)",
    issuer: "Google Cloud",
    verified: false,
    description:
      "Generative AI, Vertex AI, and Responsible AI; badges in AI Agents, Vector Search, and Multimodal RAG.",
  },
  {
    id: "generative-ai-internship",
    title: "Generative AI Internship",
    issuer: "Training Program",
    verified: false,
    description:
      "Nine weeks of hands-on learning and practical assignments in Generative AI.",
  },
];

export const leadership: LeadershipItem[] = [
  {
    role: "Vice President",
    organization: "Kognitiv AI Technical Club, KL University",
    description:
      "Coordinating technical workshops and student AI/ML projects.",
  },
  {
    role: "Learning Program Coordinator",
    organization: "ElevateToOne",
    description:
      "Organized structured peer learning sessions.",
  },
];

export const aboutContent = {
  title: "About Me",
  summary:
    "Computer Science undergraduate skilled in Java, Python, SQL, full-stack development, and AI/ML, with experience building REST APIs, microservices, and database-driven applications.",
  paragraphs: [
    "Pursuing my B.Tech in Computer Science and Engineering at Koneru Lakshmaiah University (2024–2028) with a 9.46 / 10 CGPA, I combine strong algorithmic foundations with hands-on software engineering and AI/ML development.",
    "Across projects and training, I have worked on LLM evaluation and observability dashboards with FastAPI and Streamlit, deep learning sign language recognition with OpenCV, and microservices-backed applications using Spring Boot, React.js, and MySQL.",
    "As Vice President of the Kognitiv AI Technical Club and a Learning Program Coordinator at ElevateToOne, I actively coordinate workshops, student AI/ML projects, and structured peer learning sessions.",
  ],
  focusAreas: [
    {
      title: "Generative AI & Computer Vision",
      description:
        "Building LLM evaluation pipelines, multimodal RAG experiments, and OpenCV deep learning workflows.",
    },
    {
      title: "Full-Stack & Microservices",
      description:
        "Developing REST APIs, microservices, API gateways, and database-driven systems with Spring Boot, FastAPI, React.js, and MySQL.",
    },
    {
      title: "Algorithms & Competitive Coding",
      description:
        "Practicing DSA, dynamic programming, graphs, and trees across 270+ solved problems and rated contests.",
    },
  ],
  coursework: [
    "Data Structures & Algorithms",
    "OOP",
    "DBMS",
    "Operating Systems",
    "Computer Networks",
  ],
};

export const navigationLinks = [
  { title: "Home", href: "/" },
  { title: "Projects", href: "/projects" },
  { title: "About", href: "/about" },
  { title: "Contact", href: "/contact" },
];

export const socialLinks = [
  { title: "GitHub", href: personalInfo.github },
  { title: "LinkedIn", href: personalInfo.linkedin },
  { title: "CodeChef", href: personalInfo.codechef },
  { title: "LeetCode", href: personalInfo.leetcode },
  { title: "HackerRank", href: personalInfo.hackerrank },
];

export const contactContent = {
  headline: "Get in Touch",
  description:
    "Open to AI/ML and software engineering internships and technical collaborations.",
};
