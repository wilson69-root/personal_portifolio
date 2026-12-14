export type SkillIconKey = "cloud" | "server" | "code" | "users";

export type SkillGroup = {
  category: string;
  icon: SkillIconKey;
  items: string[];
};

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  highlights: string[];
};

export type ProjectItem = {
  title: string;
  type: string;
  description: string;
  techStack: string[];
  githubLink: string;
  demoLink?: string;
};

export type CertificationItem = {
  name: string;
  provider: string;
  issued: string;
  summary?: string;
  skills?: string[];
  link: string;
  previewSrc?: string;
  previewType?: "pdf" | "image";
  ctaLabel?: string;
};

export const profile = {
  name: "Wilson Kevin Ngatia",
  firstName: "Wilson Kevin",
  lastName: "Ngatia",
  initials: "WKN",
  brand: "wkn.dev",
  headline: "Cloud & IT Systems Specialist",
  status: "Open to IT Support, Cloud & Junior Dev roles",
  location: "Karatina, Nyeri, Kenya",
  summary:
    "AWS re/Start Graduate and IT systems operator with hands-on experience in CCTV/server-room monitoring, Linux, hardware troubleshooting, and full-stack web development.",
  tagline: "Systems. Cloud. Software.",
  email: "wilsonkevinngatia@gmail.com",
  phone: "+254717854140",
  github: "https://github.com/wilson-kevinngatia",
  linkedin: "https://linkedin.com/in/wilson-kevin-ngatia",
  cvPath: "/cv/index.html",
} as const;

export const skills: SkillGroup[] = [
  {
    category: "Cloud & Infrastructure",
    icon: "cloud",
    items: [
      "AWS Cloud",
      "Cloud Services",
      "Linux",
      "IT Fundamentals",
      "Networking Basics",
    ],
  },
  {
    category: "IT Support & Systems",
    icon: "server",
    items: [
      "CCTV & NVR/DVR Monitoring",
      "Access Control Systems",
      "Hardware Troubleshooting",
      "Software Installation",
      "Microsoft Suite",
    ],
  },
  {
    category: "Software & Databases",
    icon: "code",
    items: [
      "Python",
      "Next.js / React",
      "TypeScript",
      "MySQL",
      "HTML / CSS",
      "Backend APIs",
    ],
  },
  {
    category: "Core Strengths",
    icon: "users",
    items: [
      "Incident Reporting",
      "Problem Solving",
      "Team Collaboration",
      "Technical Communication",
      "Adaptability",
    ],
  },
];

export const experiences: ExperienceItem[] = [
  {
    role: "CCTV & Security Systems Operator",
    company: "Hatari Security Services",
    period: "2020 – Present",
    highlights: [
      "Monitor live and recorded CCTV surveillance feeds from the central control/server room to identify anomalies, unauthorized access, and security risks in real time.",
      "Manage facility and server room access control, verifying authorization and maintaining accurate entry/exit logs to protect personnel, equipment, and critical assets.",
      "Perform routine health checks on CCTV cameras, NVR/DVR recording servers, and monitoring stations, flagging and escalating hardware or connectivity issues promptly to minimize downtime.",
      "Compile detailed incident reports, audit logs, and shift handover documentation to maintain full traceability and compliance with security procedures.",
    ],
  },
  {
    role: "Computer Lab Assistant",
    company: "Antioch Baptist Church Computer Labs",
    period: "2018 – 2019",
    highlights: [
      "Provided responsive first-line technical support to lab users, improving uptime and user satisfaction.",
      "Delivered hands-on computer application training to strengthen user proficiency.",
      "Troubleshot, installed, and configured desktop hardware, peripherals, and operating systems.",
      "Contributed to church website development with a focus on backend logic and MySQL database management.",
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    title: "Uplift_One",
    type: "Web Application",
    description:
      "Privacy-first platform for creating and managing AA-style support meetings, built around anonymity, real-time video/audio, and user safety.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "WebRTC"],
    githubLink: "https://github.com/wilson-kevinngatia/uplift_one",
    demoLink: "https://uplift-one.vercel.app",
  },
  {
    title: "FundiConnect",
    type: "Hackathon Project",
    description:
      "Service marketplace platform built during the Power Learn Project bootcamp, connecting customers with trusted local service providers via AI-powered matching and real-time location services.",
    techStack: ["React", "AI Integration", "Location Services", "Backend APIs"],
    githubLink: "https://github.com/wilson-kevinngatia/fundiconnect",
  },
];

export const certifications: CertificationItem[] = [
  {
    name: "AWS re/Start Graduate",
    provider: "Amazon Web Services Training & Certification",
    issued: "Sep 2025",
    summary:
      "Completed scenario-based training and hands-on labs covering AWS Cloud, Linux, IT fundamentals, and cloud operations.",
    skills: ["AWS Cloud", "Cloud Services", "IT Fundamentals", "Linux"],
    link: "https://www.credly.com/badges/168a06ee-38a1-4954-8ee2-69cebca130b9/public_url",
    ctaLabel: "Verify on Credly",
  },
  {
    name: "AI for Software Engineering",
    provider: "Power Learn Project",
    issued: "Aug 2025",
    summary:
      "Practical software engineering bootcamp integrating AI workflows, full-stack web development, and team hackathon delivery.",
    link: "/certificates/wilson%20AI%20for%20Software%20Engineering%20certificate.pdf",
    previewSrc:
      "/certificates/wilson%20AI%20for%20Software%20Engineering%20certificate.pdf",
    previewType: "pdf",
    ctaLabel: "Preview Certificate",
  },
  {
    name: "ALX AI Starter Kit",
    provider: "ALX Africa",
    issued: "2025",
    summary:
      "Foundational program on applied AI tools, prompt engineering, and modern digital productivity workflows.",
    link: "/certificates/113-alx-ai-starter-kit-certificate-wilson-kevin-ngatia.png",
    previewSrc:
      "/certificates/113-alx-ai-starter-kit-certificate-wilson-kevin-ngatia.png",
    previewType: "image",
    ctaLabel: "Preview Certificate",
  },
];
