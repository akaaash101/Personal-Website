// All site text lives here. Edit this file; the components don't need to change.

export const site = {
  url: "https://akaashsaini.com",
  name: "Akaash Saini",
  location: "Toronto, Ontario",
  headline: "Cyber security student at TMU.",
  intro:
    "Certified AWS Developer – Associate, AWS Cloud Practitioner and Microsoft Azure Fundamentals. Currently pursuing CompTIA Security+. Looking for a Summer 2027 internship.",
  about: [
    "I study Cyber Science at Toronto Metropolitan University, after completing Computer Systems Technology at Sheridan College.",
    "I've worked in software development, SQL data validation, AI research support, web development and IT support. I'm certified in AWS and Azure.",
  ],
  email: "akaashsaini2003@gmail.com",
  linkedin: "https://www.linkedin.com/in/akaash-saini-027796203/",
  github: "https://github.com/akaaash101",
};

type Project = {
  name: string;
  summary: string;
  stack: string[];
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    name: "LogLens",
    summary: "Finds brute-force logins and web scans in SSH and web server logs, with an exportable report.",
    stack: ["TypeScript", "React", "Tailwind", "Vitest"],
    links: [{ label: "View code", href: "https://github.com/akaaash101/loglens" }],
  },
  {
    name: "PhishCheck",
    summary: "Checks a raw email for signs of phishing, including SPF, DKIM and DMARC results, and explains each warning.",
    stack: ["TypeScript", "React", "Tailwind", "Vitest"],
    links: [{ label: "View code", href: "https://github.com/akaaash101/phishcheck" }],
  },
  {
    name: "PassKit",
    summary: "Rates password strength, checks known breaches without sending the password, and generates passphrases.",
    stack: ["TypeScript", "React", "Web Crypto", "Vitest"],
    links: [{ label: "View code", href: "https://github.com/akaaash101/passkit" }],
  },
  {
    name: "AppTrack",
    summary: "Tracks internship applications, deadlines and follow-ups, with CSV import and export.",
    stack: ["TypeScript", "React", "Tailwind", "Vitest"],
    links: [{ label: "View code", href: "https://github.com/akaaash101/apptrack" }],
  },
  {
    name: "Blackjack",
    summary: "A browser card game in plain JavaScript.",
    stack: ["JavaScript", "HTML", "CSS"],
    links: [{ label: "View code", href: "https://github.com/akaaash101/Blackjack" }],
  },
  {
    name: "This website",
    summary: "My personal site, built as static pages and hosted on AWS Amplify.",
    stack: ["Next.js", "TypeScript", "Tailwind"],
    links: [{ label: "View code", href: "https://github.com/akaaash101/Personal-Website" }],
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
  { group: "Security", items: "Network security, Penetration testing, Metasploit" },
];

export const certifications: { name: string; verify?: string }[] = [
  { name: "AWS Certified Developer – Associate" },
  { name: "AWS Certified Cloud Practitioner" },
  {
    name: "Microsoft Certified: Azure Fundamentals",
    verify: "https://learn.microsoft.com/en-us/users/akaashsaini-4518/credentials/4b210b068ebc7335",
  },
  { name: "CompTIA Security+ (in progress)" },
];

export const education = [
  {
    school: "Toronto Metropolitan University",
    program: "BSc Cyber Science (Co-op)",
    dates: "Sep 2026 to Apr 2030",
    gpa: "3.3",
  },
  {
    school: "Sheridan College",
    program: "Advanced Diploma, Computer Systems Technology (Information Systems Engineering)",
    dates: "Sep 2022 to Dec 2025",
  },
];
