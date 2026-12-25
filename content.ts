// All site text lives here. Edit this file; the components don't need to change.

export const site = {
  url: "https://www.akaashsaini.com",
  name: "Akaash Saini",
  location: "Toronto, Ontario",
  headline: "Software, cloud and security student.",
  intro: "TMU Cyber Science (Co-op). Looking for a Summer 2027 internship.",
  email: "akaashsaini2003@gmail.com",
  linkedin: "https://www.linkedin.com/in/akaash-saini-027796203/",
  github: "https://github.com/akaaash101",
};

type Project = {
  name: string;
  summary: string;
  stack: string[];
  links: { label: string; href: string }[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    name: "GradeStack",
    summary:
      "An academic dashboard. It calculates weighted grades, works out the marks you need to hit a goal, flags at-risk courses and builds a weekly study plan. Every result comes from explicit rules, with no LLM.",
    stack: ["React", "TypeScript", "Vite", "Tailwind", "Recharts", "Express", "PostgreSQL", "Prisma"],
    links: [
      { label: "Case study", href: "/projects/gradestack/" },
      { label: "Code", href: "https://github.com/akaaash101/gradestack-ai" },
    ],
    featured: true,
  },
  {
    name: "This website",
    summary: "My portfolio, exported as static files. The calculator at the top runs a grade rule in your browser.",
    stack: ["Next.js", "TypeScript", "Tailwind"],
    links: [],
  },
  {
    name: "Blackjack",
    summary: "A browser card game in plain JavaScript.",
    stack: ["JavaScript", "HTML", "CSS"],
    links: [{ label: "Code", href: "https://github.com/akaaash101/Blackjack" }],
  },
];

export const experience = [
  {
    role: "AI Mineral Discovery Research Project",
    org: "Healthcare Systems R&A Inc.",
    dates: "Nov to Dec 2025",
    detail: "Built systems using the Google Geocoding API, with validation checks on geospatial records.",
  },
  {
    role: "AI Software Engineering Research Assistant",
    org: "Healthcare Systems R&A Inc.",
    dates: "May to Jul 2025",
    detail: "Ran SQL data quality checks and tracked model performance and error rates.",
  },
  {
    role: "Web Developer",
    org: "Healthcare Systems R&A Inc.",
    dates: "May to Jul 2025",
    detail: "Built and launched a public healthcare website with Weebly, laid out around patient use cases.",
  },
  {
    role: "Laptop & Classroom Support Technician (Co-op)",
    org: "Sheridan College",
    dates: "Aug to Dec 2024",
    detail: "Resolved about 1,200 IT support tickets and reported on recurring issues.",
  },
  {
    role: "Software Engineer Intern",
    org: "Skill Squirrel",
    dates: "Jan to Apr 2024",
    detail: "Coordinated deployments across a 15 to 20 person team and helped with a DNS migration from AWS to Microsoft.",
  },
];

export const skills = [
  { group: "Languages", items: "Python, Java, JavaScript, TypeScript, SQL, HTML, CSS" },
  { group: "Web", items: "React, Node.js, REST APIs" },
  { group: "Cloud and tools", items: "AWS, Azure, Docker, Git" },
  { group: "Security", items: "Network security, penetration testing, Metasploit" },
];

export const certifications: { name: string; verify?: string }[] = [
  { name: "AWS Certified Developer – Associate" },
  { name: "AWS Certified Cloud Practitioner" },
  {
    name: "Microsoft Certified: Azure Fundamentals",
    verify: "https://learn.microsoft.com/en-us/users/akaashsaini-4518/credentials/4b210b068ebc7335",
  },
];

export const education = [
  {
    school: "Toronto Metropolitan University",
    program: "BSc Cyber Science (Co-op)",
    dates: "Sep 2026 to Apr 2030",
  },
  {
    school: "Sheridan College",
    program: "Advanced Diploma, Computer Systems Technology (Information Systems Engineering)",
    dates: "Sep 2022 to Dec 2025",
  },
];
