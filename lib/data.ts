// ─── Personal ────────────────────────────────────────────────────────────────

export const personal = {
  name: "Ananya Sharma",
  firstName: "Ananya",
  title: "Computer Science Engineering Student",
  discipline: "Cyber Security Specialisation",
  institution: "Acropolis Institute of Technology and Research",
  university: "Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV), Bhopal",
  location: "Indore, Madhya Pradesh, India",
  tagline: "I build to understand how systems work, connect and fail.",
  headline: "Building ideas into\nmeaningful experiences.",
  bio: [
    "Computer Science and Engineering student specialising in Cyber Security at Acropolis Institute of Technology and Research, Indore.",
    "Building applications introduced me to software systems. Cybersecurity made me question how those systems fail. Cloud is helping me understand the infrastructure connecting them.",
    "I am currently strengthening my foundation in backend engineering, cloud computing, operating systems, computer networks, databases, and data structures while continuing to explore security-oriented problems.",
  ],
  shortBio:
    "Computer Science Engineering student interested in building practical technology projects, exploring software systems, and learning through research and collaboration.",
  careerObjective:
    "To begin a career in the technology industry, gain practical experience, contribute to meaningful projects, and build a strong professional foundation through continuous learning and real-world challenges.",
  email: "sharmaananya78010@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/ananya-sharma-82b63037a/",
    github: "https://github.com/cycode-as",
    leetcode: "https://leetcode.com/u/cycode-as/",
    hackerrank: "https://www.hackerrank.com/profile/sharmaananya7801",
    resume: "/resume/resume.pdf",
  },
};

// ─── Technical Inventory ─────────────────────────────────────────────────────

export const technical = {
  languages: ["C++", "Python"],
  backend: ["FastAPI", "REST APIs", "SQLAlchemy"],
  web: ["React", "React Native", "TypeScript", "HTML", "CSS"],
  systems: ["Jinja2", "HTMX", "Expo"],
  cloud: ["Git", "GitHub", "Render"],
  tools: ["Git", "GitHub", "VS Code", "Render"],
  concepts: ["Object-Oriented Programming", "Data Structures and Algorithms", "REST APIs", "Role-Based Access Control"],
  databases: ["SQL", "SQLite", "PostgreSQL"],
  developing: ["FastAPI", "AWS Cloud", "SQL", "Data Structures and Algorithms"],
};

// ─── Projects ────────────────────────────────────────────────────────────────

export const projects = [
  {
    id: "01",
    slug: "cadence",
    title: "Cadence",
    subtitle: "NCC Operations Management",
    category: "NCC Operations Management Platform",
    description:
      "A role-based platform designed to support NCC unit operations, personnel organisation, attendance, and administrative workflows.",
    contribution:
      "Backend and platform development, including authentication, role and scope-based access control, and operational workflows.",
    tags: ["FastAPI", "Python", "SQLAlchemy", "Jinja2", "HTMX", "Tailwind CSS", "PostgreSQL"],
    year: "2026",
    featured: true,
    github: "https://github.com/cycode-as/Cadence",
    live: "https://cadence-bg5c.onrender.com",
    status: "In development",
    color: "#c8b89a",
  },
  {
    id: "02",
    slug: "aegispath",
    title: "AegisPath",
    subtitle: "Safe-Route Navigation",
    category: "Safe-Route Navigation Platform",
    description:
      "A navigation concept that helps users compare route options using contextual risk assessment and explanations of factors affecting route safety.",
    contribution:
      "Project development involving route-risk scoring, route comparison, and user-facing safety explanations.",
    tags: ["React Native", "Expo"],
    year: "2026",
    featured: true,
    github: "https://github.com/cycode-as/AegisPath",
    live: null,
    status: "Project",
    color: "#8a9bb0",
  },
  {
    id: "03",
    slug: "raahat",
    title: "RAAHAT",
    subtitle: "Road Accessibility & Hazard Identification",
    category: "Road Accessibility Platform",
    description:
      "A platform concept focused on identifying road-related hazards and supporting accessibility-oriented road information workflows.",
    contribution:
      "Backend and integration lead. API development, data models, geospatial tooling, and hazard-identification workflows.",
    tags: ["FastAPI", "Python", "SQLAlchemy", "SQLite", "Geospatial tools"],
    year: "2026",
    featured: false,
    github: null,
    live: null,
    status: "Project",
    color: "#a0b49a",
  },
  {
    id: "04",
    slug: "sudokulab",
    title: "SudokuLab",
    subtitle: "Algorithm Analysis & Visualisation",
    category: "Algorithm Analysis Platform",
    description:
      "An educational platform for comparing standard backtracking and Minimum Remaining Values (MRV) strategies for solving Sudoku puzzles.",
    contribution:
      "Project work across the solver API, algorithm benchmarking, analysis, and frontend visualisation.",
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "FastAPI", "Python"],
    year: "2026",
    featured: false,
    github: "https://github.com/cycode-as/SudokuLab",
    live: null,
    status: "In development",
    color: "#9a9ab4",
  },
];

// ─── Research ─────────────────────────────────────────────────────────────────

export const research = {
  title: "COMBAT",
  fullTitle: "Continuous Monitoring of Browser Extensions Against Post-Installation Threats",
  summary:
    "A research study examining security risks that emerge after browser extensions are installed, focusing on permission changes, extension updates, and evolving behaviours that traditional installation-time analysis may overlook.",
  authors: ["Nisha Rathi", "Ananya Sharma", "Mahika Dadheech", "Raj Padiyar", "Shambhavi Pandit", "Namit Rathi"],
  published: "May 2026",
  publisher: "Atlantis Press (part of Springer Nature)",
  venue: "RAMSITA-26 Conference Proceedings",
  status: "Published",
  topics: ["Browser Security", "Extension Monitoring", "Post-Installation Threats", "Cybersecurity"],
  interests: [
    "Cybersecurity",
    "Browser Security",
    "Cloud Security",
    "AI-Assisted Security Systems",
    "Online Fraud & Digital Trust",
  ],
};

// ─── Certifications ───────────────────────────────────────────────────────────

export const certifications = [
  {
    name: "AWS Educate Introduction to Generative AI",
    issuer: "Amazon Web Services (AWS)",
    issued: "July 2026",
    credentialId: "4cac687c-1101-464e-a6e4-24d34ccbda38",
    credentialUrl: null,
    skills: ["Artificial Intelligence", "Generative AI"],
  },
  {
    name: "AWS Educate Machine Learning Foundations",
    issuer: "Amazon Web Services (AWS)",
    issued: "July 2026",
    credentialId: "dc2e8aac-913b-4c04-bfb8-43d2813aa5bc",
    credentialUrl: null,
    skills: ["Machine Learning"],
  },
  {
    name: "Fundamentals of Object-Oriented Programming",
    issuer: "NPTEL",
    issued: "May 2026",
    credentialId: null,
    credentialUrl: null,
    skills: ["Object-Oriented Programming"],
  },
];

// ─── Recognition ──────────────────────────────────────────────────────────────

export const recognition = [
  {
    rank: "2nd Runner-Up",
    event: "Code X",
    type: "podium",
    year: "2026",
  },
  {
    rank: "2nd Place",
    event: "AP-S IDEATHON — Track 01: Antenna & RF",
    type: "podium",
    year: "2026",
    team: "ClarityChaos",
  },
  {
    rank: "2nd Runner-Up",
    event: "Summer of Code",
    type: "podium",
    year: "2026",
  },
  {
    rank: "Top 12 of 62 Teams",
    event: "BGI Viksit Bharat IT3P2",
    qualifier: "Smart Cities Track · Day 1",
    type: "track",
    year: "2026",
  },
];

// ─── Leadership & Extracurriculars ────────────────────────────────────────────

export const leadership = [
  {
    role: "Outreach & Partnerships Committee Member",
    org: "IEEE Student Activities Committee — MP Section",
    description: "Supporting outreach, communication, and partnership initiatives for the MP Section.",
  },
  {
    role: "Event Manager",
    org: "IEEE TEMS Student Branch Chapter",
    description: "Planning and coordinating technical events and student activities.",
  },
  {
    role: "SYP Ambassador",
    org: "IEEE Computer Society",
    description: "Student and young professional community engagement.",
  },
  {
    role: "Student Delegate",
    org: "IEEE WIE ILS 2026",
    description: "Student delegate representing the Madhya Pradesh Section and AITR at the Women in Engineering International Leadership Summit.",
    eventDates: "24–25 October 2026",
    location: "Surat, India",
  },
];

// ─── Education ────────────────────────────────────────────────────────────────

export const education = {
  current: {
    degree: "B.Tech Computer Science & Engineering",
    specialisation: "Cyber Security",
    institution: "Acropolis Institute of Technology and Research",
    university: "RGPV, Bhopal",
    period: "2024 — 2028",
    status: "Pursuing",
    cgpa: null as number | null,
    semesters: [
      { label: "Semester I",   gpa: "7.95" },
      { label: "Semester II",  gpa: "8.38" },
      { label: "Semester III", gpa: "7.67" },
      { label: "Semester IV",  gpa: "7.42" },
    ],
  },
  prior: [
    {
      level: "HSC",
      institution: "Gyan Sagar Vidya Niketan",
      board: "MPBSE",
      year: "2024",
      score: "79.6%",
    },
    {
      level: "SSC",
      institution: "Aim Win Academy",
      board: "CBSE",
      year: "2022",
      score: "93%",
    },
  ],
};

// ─── Experience (Internships) ─────────────────────────────────────────────────
// No verified internship details available yet.
export const experience: Array<{
  organization: string;
  role: string;
  startDate: string;
  endDate: string;
  description: string;
}> = [];

// ─── Learning Archive ─────────────────────────────────────────────────────────

export const learning = [
  {
    title: "Fundamentals of Object-Oriented Programming",
    source: "NPTEL",
  },
];

// ─── Marquee content (all tech tokens) ───────────────────────────────────────

export const marqueeItems = [
  "C++", "Python", "SQL",
  "FastAPI", "SQLAlchemy", "Jinja2", "HTMX",
  "React", "React Native", "TypeScript",
  "PostgreSQL", "SQLite",
  "Git", "GitHub", "Render",
  "OOP", "REST APIs", "RBAC",
  "Cyber Security", "Browser Security",
];
