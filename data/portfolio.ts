export type SkillGroup = {
  category: string;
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
  description: string;
  techStack: string[];
  githubLink: string;
  demoLink?: string;
};

export type CertificationItem = {
  name: string;
  provider: string;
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
  headline: "Tech Professional",
  location: "Karatina, Nyeri, Kenya",
  summary:
    "Motivated and adaptable aspiring tech professional with hands-on exposure to computer fundamentals and introductory cloud technologies.",
  tagline: "Problem Solver. Builder. Learner.",
  email: "wilsonkevinngatia@gmail.com",
  phone: "+254717854140",
  github: "https://github.com/wilson-kevinngatia",
  linkedin: "https://linkedin.com/in/wilson-kevin-ngatia",
  cvPath: "/cv/index.html",
} as const;

export const skills: SkillGroup[] = [
  {
    category: "IT Support & Systems 🛠️",
    items: [
      "Hardware Troubleshooting",
      "Software Installation",
      "Linux",
      "Microsoft Suite",
    ],
  },
  {
    category: "Software Development & Technical Tools 💻",
    items: ["Python", "Web Development", "MySQL", "HTML/CSS"],
  },
  {
    category: "Cloud & Databases ☁️",
    items: [
      "Cloud Computing",
      "MySQL",
      "Backend Development",
      "Database Management",
    ],
  },
  {
    category: "Soft Skills 🤝",
    items: [
      "Communication",
      "Problem Solving",
      "Adaptability",
      "Team Collaboration",
      "Time Management",
      "Willingness to Learn",
    ],
  },
];

export const experiences: ExperienceItem[] = [
  {
    role: "Security Guard",
    company: "Hatari security services",
    period: "2020 - Present",
    highlights: [
      "Access Control and Monitoring",
      "Ensuring the safety of personnel, property, and assets",
      "Maintaining Incident reports",
      "Conducting patrols and inspections",
    ],
  },
  {
    role: "Computer Lab Assistant",
    company: "Antioch Baptist Church Computer Labs",
    period: "2018 - 2019",
    highlights: [
      "Ensure user satisfaction and retention by providing responsive tech support",
      "Deliver computer application training to enhance user proficiency",
      "Troubleshoot, install and configure hardware systems",
      "Actively involved in church website development, focusing on backend and databases",
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    title: "Uplift_One 🎥",
    description:
      "Privacy-first platform that enables the creation and management of AA-style meetings while prioritizing anonymity, trust, and user safety.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "WebRTC"],
    githubLink: "https://github.com/wilson-kevinngatia/uplift_one",
    demoLink: "https://uplift-one.vercel.app",
  },
  {
    title: "FundiConnect 🤝",
    description:
      "Modern service marketplace platform built during Power Learn Project bootcamp, connecting customers with trusted service providers using AI-powered matching and real-time location services.",
    techStack: ["React", "AI Integration", "Location Services", "Backend APIs"],
    githubLink: "https://github.com/wilson-kevinngatia/fundiconnect",
  },
];

export const certifications: CertificationItem[] = [
  {
    name: "AI for Software Engineering",
    provider: "Power Learn Project",
    link: "/certificates/wilson%20AI%20for%20Software%20Engineering%20certificate.pdf",
    previewSrc:
      "/certificates/wilson%20AI%20for%20Software%20Engineering%20certificate.pdf",
    previewType: "pdf",
    ctaLabel: "Preview Certificate",
  },
  {
    name: "ALX AI Starter Kit",
    provider: "ALX africa",
    link: "/certificates/113-alx-ai-starter-kit-certificate-wilson-kevin-ngatia.png",
    previewSrc:
      "/certificates/113-alx-ai-starter-kit-certificate-wilson-kevin-ngatia.png",
    previewType: "image",
    ctaLabel: "Preview Certificate",
  },
  {
    name: "Cloud Practitioner Certification",
    provider: "Ajira Digital Programme",
    link: "https://www.credly.com/badges/168a06ee-38a1-4954-8ee2-69cebca130b9/public_url",
    ctaLabel: "Verify on Credly",
  },
];

