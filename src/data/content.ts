/**
 * Single source of truth for all portfolio content.
 * Verified against Deepali Kumari's academic, project, and public repository records.
 */

export const profile = {
  name: "Deepali Kumari",
  firstName: "Deepali",
  lastName: "Kumari",
  title: "Aspiring Software Engineer",
  tagline: "I build software that has to work when it matters.",
  intro:
    "I'm a Computer Science & Data Analytics undergraduate at IIT Patna, passionate about building scalable web applications, developing meaningful digital experiences, solving engineering problems and contributing to open-source projects.",
  location: "Patna, Bihar, India",
  coordinates: "25.5941° N, 85.1376° E",
  email: "deepalixyz01@gmail.com",
  availability: "Open to SDE internships · Summer 2027",
  college: "Indian Institute of Technology, Patna",
  degree: "B.Sc. in Computer Science and Data Analytics",
  educationYears: "2024 — 2027",
  cpi: "9.0",
  socials: [
    { label: "GitHub", handle: "@deepali-kumari-iitp", href: "https://github.com/deepali-kumari-iitp" },
    {
      label: "LinkedIn",
      handle: "deepali-kumari",
      href: "https://www.linkedin.com/in/deepali-kumari-545a23314/",
    },
    { label: "LeetCode", handle: "Deep_kumari_2005", href: "https://leetcode.com/u/Deep_kumari_2005/" },
    { label: "Email", handle: "deepalixyz01@gmail.com", href: "mailto:deepalixyz01@gmail.com" },
  ],
};

export const marqueeWords = [
  "Full-stack engineering",
  "Explainable ML",
  "Open source",
  "IIT Patna · 9.0 CPI",
  "P2P mesh systems",
  "On-device deepfake defense",
];

export type SkillItem = {
  name: string;
  icon?: string;
  glyph?: string;
};

export type SkillGroup = {
  id: string;
  index: string;
  title: string;
  caption: string;
  span: string;
  accent: string;
  skills: SkillItem[];
};

/** icon values are Devicon slugs: https://devicon.dev */
export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    index: "01",
    title: "Programming Languages",
    caption: "Systems, web & mobile vocabulary",
    span: "lg:col-span-6",
    accent: "#F0A76D",
    skills: [
      { name: "Python", icon: "python/python-original" },
      { name: "C++", icon: "cplusplus/cplusplus-original" },
      { name: "JavaScript", icon: "javascript/javascript-original" },
      { name: "TypeScript", icon: "typescript/typescript-original" },
      { name: "SQL", glyph: "sql" },
      { name: "Kotlin", icon: "kotlin/kotlin-original" },
    ],
  },
  {
    id: "frontend",
    index: "02",
    title: "Frontend",
    caption: "Where product engineering meets the person",
    span: "lg:col-span-6",
    accent: "#D98242",
    skills: [
      { name: "HTML5", icon: "html5/html5-original" },
      { name: "CSS3", icon: "css3/css3-original" },
      { name: "React.js", icon: "react/react-original" },
      { name: "Next.js", icon: "nextjs/nextjs-original" },
      { name: "Tailwind CSS", icon: "tailwindcss/tailwindcss-original" },
    ],
  },
  {
    id: "backend",
    index: "03",
    title: "Backend & APIs",
    caption: "Services, authentication & clean contracts",
    span: "lg:col-span-5",
    accent: "#E59A5F",
    skills: [
      { name: "Node.js", icon: "nodejs/nodejs-original" },
      { name: "Express.js", icon: "express/express-original" },
      { name: "FastAPI", icon: "fastapi/fastapi-original" },
      { name: "REST APIs", glyph: "api" },
      { name: "JWT Authentication", glyph: "jwt" },
    ],
  },
  {
    id: "databases",
    index: "04",
    title: "Databases",
    caption: "Relational discipline & document flexibility",
    span: "lg:col-span-3",
    accent: "#B85C27",
    skills: [
      { name: "MongoDB", icon: "mongodb/mongodb-original" },
      { name: "MySQL", icon: "mysql/mysql-original" },
      { name: "PostgreSQL", icon: "postgresql/postgresql-original" },
    ],
  },
  {
    id: "aiml",
    index: "05",
    title: "AI / ML",
    caption: "Models with explainability & edge constraints",
    span: "lg:col-span-4",
    accent: "#F5EDE4",
    skills: [
      { name: "TensorFlow Lite", icon: "tensorflow/tensorflow-original" },
      { name: "NumPy", icon: "numpy/numpy-original" },
      { name: "Scikit-learn", icon: "scikitlearn/scikitlearn-original" },
      { name: "Basic Audio Processing", glyph: "audio" },
      { name: "SHAP", glyph: "shap" },
    ],
  },
  {
    id: "tools",
    index: "06",
    title: "Developer Tools",
    caption: "Daily shipping instruments",
    span: "lg:col-span-6",
    accent: "#D98242",
    skills: [
      { name: "Git", icon: "git/git-original" },
      { name: "GitHub", icon: "github/github-original" },
      { name: "Postman", icon: "postman/postman-original" },
      { name: "VS Code", icon: "vscode/vscode-original" },
      { name: "Android Studio", icon: "androidstudio/androidstudio-original" },
    ],
  },
  {
    id: "cs",
    index: "07",
    title: "Core Computer Science",
    caption: "Foundations before abstractions",
    span: "lg:col-span-6",
    accent: "#C9713A",
    skills: [
      { name: "Data Structures and Algorithms", glyph: "dsa" },
      { name: "Object-Oriented Programming", glyph: "oop" },
      { name: "Functional Programming", glyph: "fp" },
      { name: "DBMS", glyph: "dbms" },
    ],
  },
];

export type Project = {
  id: string;
  index: string;
  name: string;
  kind: string;
  year: string;
  summary: string;
  architectureNote?: string;
  points: string[];
  tech: string[];
  status: "Completed" | "Ongoing";
  featured: boolean;
  sigil: string;
  domain: "AI & ML" | "Systems" | "Full-Stack" | "Utility";
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    id: "cardiovision",
    index: "01",
    name: "CardioVision 3D",
    kind: "Clinical Explainable ML Platform",
    year: "2026",
    domain: "AI & ML",
    summary: "Coronary artery disease prediction you can interrogate, not just trust.",
    architectureNote: "FastAPI inference pipeline · SHAP feature attributions · 3D vessel risk telemetry",
    points: [
      "ML-powered Coronary Artery Disease risk prediction trained on clinical patient parameters.",
      "SHAP-based explainable AI surfacing per-feature attribution weights for every prediction.",
      "Prediction history, cohort analytics, and an interactive 3D heart visualization.",
    ],
    tech: ["React", "TypeScript", "Python", "FastAPI", "PostgreSQL", "SHAP"],
    status: "Completed",
    featured: true,
    sigil: "CV",
  },
  {
    id: "typeup",
    index: "02",
    name: "TYPEUP",
    kind: "Interactive Typing Learning Platform",
    year: "2026",
    domain: "Full-Stack",
    summary: "A typing tutor that coaches posture, pace, and consistency together.",
    architectureNote: "Live WPM & cadence telemetry · 30-day structured progression · PostgreSQL persistence",
    points: [
      "Personalised typing lessons calibrated dynamically from live speed and accuracy telemetry.",
      "Ergonomic posture guidance paired with a structured 30-day progressive learning plan.",
      "Real-time WPM tracking, practice exercises, and longitudinal performance analytics.",
    ],
    tech: ["React", "Python", "FastAPI", "PostgreSQL", "Tailwind CSS"],
    status: "Completed",
    featured: true,
    sigil: "TU",
  },
  {
    id: "aegis",
    index: "03",
    name: "AEGIS",
    kind: "Offline-First P2P Mesh Network",
    year: "2026",
    domain: "Systems",
    summary: "Resilient peer-to-peer messaging that survives the internet going down.",
    architectureNote: "Mesh Router · Peer Manager · WebRTC Manager · Ed25519 + AES-GCM payloads",
    points: [
      "Offline-first peer-to-peer communication with mDNS peer discovery and WebRTC data channels.",
      "Dedicated Mesh Router, Peer Manager, and WebRTC Manager with TTL packet deduplication.",
      "Flask signalling coordination paired with Ed25519 identities and AES-GCM encrypted packets.",
    ],
    tech: ["Flutter", "Dart", "WebRTC", "Flask"],
    status: "Ongoing",
    featured: true,
    sigil: "AE",
    links: [{ label: "Repository", href: "https://github.com/kripashankarcs3/AEGIS" }],
  },
  {
    id: "aurashield",
    index: "04",
    name: "AuraShield AI",
    kind: "On-Device Deepfake Voice & UPI Defense",
    year: "2026",
    domain: "AI & ML",
    summary: "Real-time synthetic speech detection guarding live calls before UPI fraud occurs.",
    architectureNote: "500ms live audio chunking · Librosa Mel-spectrograms · TFLite on-device lockdown",
    points: [
      "Built with Team CodeHers for Bharat Academix CodeQuest 2026 to intercept AI voice-cloning scams.",
      "Captures live call audio in 500ms windows, converting waveforms into Mel-spectrograms via Librosa for TensorFlow Lite inference.",
      "Calculates real-time fraud risk scores and triggers biometric lockdown gates on sensitive UPI apps when thresholds breach.",
    ],
    tech: ["Kotlin", "Python", "FastAPI", "PostgreSQL", "TensorFlow Lite", "Librosa"],
    status: "Ongoing",
    featured: true,
    sigil: "AS",
  },
  {
    id: "vahansight",
    index: "05",
    name: "VahanSight",
    kind: "Computer Vision",
    year: "2026",
    domain: "AI & ML",
    summary: "AI-powered Automatic Number Plate Recognition for real-world traffic footage.",
    points: [],
    tech: ["Python", "OpenCV", "OCR"],
    status: "Ongoing",
    featured: false,
    sigil: "VS",
  },
  {
    id: "likhora",
    index: "06",
    name: "Likhora",
    kind: "AI Writing Platform",
    year: "2026",
    domain: "AI & ML",
    summary: "AI-assisted handwriting platform for practice, alignment, and stroke feedback.",
    points: [],
    tech: ["Python", "React", "ML"],
    status: "Ongoing",
    featured: false,
    sigil: "LK",
  },
  {
    id: "brandlingo",
    index: "07",
    name: "BrandLingo",
    kind: "Brand Intelligence",
    year: "2026",
    domain: "AI & ML",
    summary: "AI-powered brand analysis platform across tone, positioning, and audience.",
    points: [],
    tech: ["Next.js", "FastAPI", "LLM APIs"],
    status: "Ongoing",
    featured: false,
    sigil: "BL",
  },
  {
    id: "qhub",
    index: "08",
    name: "QHub",
    kind: "IIT Patna Campus Assistant",
    year: "2025",
    domain: "AI & ML",
    summary: "Retrieval-grounded assistant and chatbot built for IIT Patna campus workflows.",
    points: [],
    tech: ["Python", "React", "NLP"],
    status: "Completed",
    featured: false,
    sigil: "QH",
  },
  {
    id: "safeher",
    index: "09",
    name: "SafeHer Travel",
    kind: "MERN Travel Platform",
    year: "2025",
    domain: "Full-Stack",
    summary: "MERN travel platform engineered around safety-first routes and itineraries.",
    points: [],
    tech: ["MongoDB", "Express.js", "React", "Node.js"],
    status: "Completed",
    featured: false,
    sigil: "SH",
  },
  {
    id: "futureforge",
    index: "10",
    name: "FutureForge",
    kind: "Full-Stack Donation Platform",
    year: "2025",
    domain: "Full-Stack",
    summary: "Full-stack donation platform with transparent campaign tracking and receipts.",
    points: [],
    tech: ["React", "Node.js", "MongoDB"],
    status: "Completed",
    featured: false,
    sigil: "FF",
  },
  {
    id: "resume-builder",
    index: "11",
    name: "AI Resume Builder",
    kind: "Generative Tooling",
    year: "2025",
    domain: "Full-Stack",
    summary: "Structured resume creation application with reviewable AI content assistance.",
    points: [],
    tech: ["React", "Node.js", "LLM APIs"],
    status: "Completed",
    featured: false,
    sigil: "RB",
  },
  {
    id: "echoreply",
    index: "12",
    name: "EchoReply",
    kind: "Instagram Automation Platform",
    year: "2025",
    domain: "Systems",
    summary: "Automated reply triggers, keyword routing, and audience engagement workflows.",
    points: [],
    tech: ["Python", "APIs", "Automation"],
    status: "Completed",
    featured: false,
    sigil: "ER",
  },
  {
    id: "zenqr",
    index: "13",
    name: "ZenQR",
    kind: "Advanced QR Generator",
    year: "2025",
    domain: "Utility",
    summary: "Advanced QR code generator with custom branding and embedded logo support.",
    points: [],
    tech: ["JavaScript", "HTML5", "CSS3"],
    status: "Completed",
    featured: false,
    sigil: "ZQ",
    links: [{ label: "Repository", href: "https://github.com/deepali-kumari-iitp/ZenQR" }],
  },
];

export type Role = {
  company: string;
  role: string;
  period: string;
  mode: string;
  location: string;
  tech: string[];
  points: string[];
};

export const experience: Role[] = [
  {
    company: "KrisLuxEco",
    role: "Project Manager",
    period: "July 2026 — August 2026",
    mode: "Part-time · Hybrid",
    location: "Patna, Bihar",
    tech: ["Cross-functional leadership", "Roadmapping", "Delivery tracking"],
    points: [
      "Led cross-functional teams across technology, marketing, operations, and sustainability initiatives.",
      "Planned project timelines, structured task ownership, and tracked milestones to ensure timely delivery.",
    ],
  },
  {
    company: "She Safe",
    role: "Front-End Developer Intern",
    period: "June 2026 — August 2026",
    mode: "Internship",
    location: "Remote",
    tech: ["React.js", "JavaScript", "HTML", "CSS"],
    points: [
      "Developed responsive, reusable React.js components across a full Food Store & Grocery Marketplace redesign.",
      "Implemented product grids, category navigation, filters, product variants, discounts, and interactive add-to-cart controls.",
      "Built UI features for Free Healthcare and Behaviour Rating modules, including forms, gamified level maps, and dynamic rating controls.",
    ],
  },
  {
    company: "Dynamisers Solutions",
    role: "Web Developer",
    period: "January 2026 — April 2026",
    mode: "Remote",
    location: "Remote",
    tech: ["WordPress", "JavaScript", "HTML", "CSS"],
    points: [
      "Maintained production WordPress websites with recurring content updates and custom HTML/CSS modifications.",
      "Diagnosed and resolved UI defects and conducted cross-breakpoint responsive testing.",
    ],
  },
  {
    company: "GameHub — World of Coders Society",
    role: "Selected Open Source Contributor",
    period: "December 2025 — July 2026",
    mode: "Winter of Code",
    location: "Open Source",
    tech: ["Open Source", "Dark Mode Architecture", "Git"],
    points: [
      "Selected contributor during Winter of Code under the World of Coders Society.",
      "Designed and implemented Dark Mode and Theme Switcher functionality, merged directly into the production branch.",
    ],
  },
];

export type Achievement = {
  index: string;
  title: string;
  headline: string;
  detail: string;
  meta: string;
  kind: "competition" | "open-source" | "community";
};

export const achievements: Achievement[] = [
  {
    index: "01",
    title: "Flipkart GRiD 8.0",
    headline: "National Semi-Finalist",
    detail:
      "Selected as a National Semi-Finalist in Flipkart GRiD 8.0 under the Prompt the Future engineering track.",
    meta: "Certificate Date · 25 September 2026",
    kind: "competition",
  },
  {
    index: "02",
    title: "OpenCode'25",
    headline: "Rank 40 Overall",
    detail:
      "Ranked 40th overall on the national leaderboard with 27+ merged pull requests across production open-source codebases.",
    meta: "27+ Merged Pull Requests",
    kind: "open-source",
  },
  {
    index: "03",
    title: "Social Summer of Code 2026",
    headline: "Open Source Contributor",
    detail:
      "Shipped 4 merged pull requests resolving features and UI bugs across SSoC 2026 community repositories.",
    meta: "4 Merged Pull Requests",
    kind: "open-source",
  },
  {
    index: "04",
    title: "Winter of Code",
    headline: "Selected Contributor — GameHub",
    detail:
      "Selected by the World of Coders Society to contribute production Dark Mode & Theme Switcher architecture to GameHub.",
    meta: "World of Coders Society",
    kind: "community",
  },
  {
    index: "05",
    title: "GirlScript Summer of Code",
    headline: "Open Source Contributor",
    detail:
      "Selected contributor collaborating across open-source student engineering repositories and peer code reviews.",
    meta: "GSSoC Contributor",
    kind: "community",
  },
];

export const leadershipHighlights = [
  {
    index: "01",
    role: "Project Manager",
    org: "KrisLuxEco",
    note: "Led cross-functional tech, marketing, operations & sustainability delivery.",
  },
  {
    index: "02",
    role: "Rank 40 · 27+ PRs",
    org: "OpenCode'25",
    note: "Consistent production pull requests under competitive review.",
  },
  {
    index: "03",
    role: "4 Merged PRs",
    org: "Social Summer of Code 2026",
    note: "Community engineering across full-stack open-source projects.",
  },
  {
    index: "04",
    role: "Selected Contributor",
    org: "Winter of Code",
    note: "World of Coders Society mentorship & open-source delivery.",
  },
  {
    index: "05",
    role: "Production Feature",
    org: "GameHub",
    note: "Dark Mode & Theme Switcher merged to production branch.",
  },
];

export type Stat = {
  value: number;
  label: string;
  note: string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
};

export const stats: Stat[] = [
  { value: 27, suffix: "+", label: "Merged pull requests", note: "OpenCode'25" },
  { value: 40, prefix: "#", label: "National rank", note: "OpenCode'25" },
  { value: 9.0, label: "CPI at IIT Patna", note: "Out of 10.0", decimals: 1 },
  { value: 13, label: "Projects built", note: "8 Completed · 5 Ongoing" },
];

export const principles = [
  {
    index: "01",
    title: "Correctness before cleverness",
    body: "A system that is elegant and wrong is just wrong. I start from the invariant, then earn the abstraction.",
  },
  {
    index: "02",
    title: "Explainability is a feature",
    body: "Models and interfaces both need to justify themselves. SHAP values, clear states, honest empty screens.",
  },
  {
    index: "03",
    title: "Ship, then sharpen",
    body: "Real usage beats speculation. Get the smallest complete version in front of people and iterate on evidence.",
  },
];

export const currently = [
  { label: "Studying", value: "CS & Data Analytics, IIT Patna" },
  { label: "Building", value: "AEGIS · AuraShield AI" },
  { label: "Exploring", value: "Scalable backends, P2P & explainable ML" },
  { label: "Open to", value: "SDE internships · Summer 2027" },
];
