import projectCatalog from "./projects.json";

const social = {
  github: "https://github.com/dharunjegan",
  linkedin: "https://www.linkedin.com/in/dharun-reddy-jeganathan-046101311/",
  email: "mailto:thejdr2006@gmail.com",
  leetcode: "https://leetcode.com/u/Dharun_Reddy_J/",
};

export const profile = {
  name: "J. Dharun Reddy",
  initials: "JDR",
  role: "Full Stack Developer",
  supportingRoles: ["MERN Developer", "Java Developer", "Python Developer", "AI/ML Enthusiast"],
  headline: "I build dependable software with clean code and clear purpose.\nI turn complex requirements into scalable, user-focused products.\nI take ownership from idea to delivery.",
  intro: "I turn real workflows into dependable software—from civic evidence systems and resume analysis to desktop developer tools.",
  email: "thejdr2006@gmail.com",
  location: "Karur, Tamil Nadu, India",
  availability: "Seeking SDE, Full Stack, AI/ML roles and internships",
  degree: "B.E. Computer Science and Engineering",
  college: "V.S.B. Engineering College, Karur",
  studyPeriod: "2023–2027",
  portrait: "/assets/images/j-dharun-reddy.webp",
  resume: "/assets/documents/j-dharun-reddy-resume.pdf",
  social,
  techRow: ["React", "Node.js", "Express", "MongoDB", "Java", "Python", "JavaScript", "Git"],
};

export const experience = [
  {
    organisation: "Tata Elxsi",
    role: "Intern",
    date: "Present",
    summary: "Gaining industry experience in a collaborative engineering environment at Tata Elxsi.",
    contributions: [
      "Contributing to assigned project work and team deliverables.",
      "Learning professional development workflows and engineering practices.",
      "Collaborating with mentors and team members on practical tasks."
    ],
    technologies: ["Engineering Workflows", "Team Collaboration", "Product Development"]
  },
  {
    organisation: "Infosys Springboard Online Internship 6.0",
    role: "Full Stack Developer Intern",
    date: "Feb 2026 – Apr 2026",
    summary: "Built an Angular Kanban task manager focused on clear workflows and reliable local persistence.",
    contributions: [
      "Implemented task CRUD, drag-and-drop workflow changes and responsive views.",
      "Added search and multi-criteria filtering with immediate UI updates.",
      "Persisted task state locally for a dependable offline-first experience."
    ],
    technologies: ["Angular", "TypeScript", "LocalStorage", "Angular CDK"]
  },
  {
    organisation: "We Touch Technologies",
    role: "Full Stack Developer Intern",
    date: "Jun 2025 – Jul 2025",
    summary: "Delivered MERN features across reusable React interfaces and Express APIs.",
    contributions: [
      "Built reusable React components for shared product flows.",
      "Designed REST endpoints with structured validation and error handling.",
      "Improved load behaviour through lazy loading and focused rendering."
    ],
    technologies: ["React", "Node.js", "Express", "MongoDB"]
  },
  {
    organisation: "Lets Gametech",
    role: "Full Stack Developer Intern",
    date: "Jun 2024 – Jul 2024",
    summary: "Worked within Agile delivery cycles on React and Node.js applications.",
    contributions: [
      "Implemented protected routes and JWT-based authentication flows.",
      "Built validated forms and responsive application screens.",
      "Diagnosed and resolved production-facing web issues."
    ],
    technologies: ["React", "Node.js", "Express", "JWT"]
  },
  {
    organisation: "SDLC Program",
    role: "Full Stack Trainee",
    date: "Jan 2024 – Feb 2024",
    summary: "Completed structured training across the full development lifecycle.",
    contributions: [
      "Developed MERN projects under guided mentorship.",
      "Practised requirements, implementation, testing and delivery workflows.",
      "Earned MERN Stack Developer and Python Developer course certifications."
    ],
    technologies: ["MERN", "Python", "SDLC", "Git"]
  },
  {
    organisation: "CodSoft",
    role: "Web Development & Python Intern",
    date: "Oct 2025 – Nov 2025",
    summary: "Built responsive web pages and small Python applications with persistent data.",
    contributions: [
      "Created responsive HTML, CSS and JavaScript interfaces.",
      "Built a Python task manager with create, update and delete flows.",
      "Tested layouts across modern browsers and screen sizes."
    ],
    technologies: ["HTML", "CSS", "JavaScript", "Python"]
  }
];

export const skills = [
  { title: "Frontend", icon: "UI", accent: "cyan", items: ["React", "Angular", "HTML5", "CSS3", "JavaScript", "Redux"] },
  { title: "Backend", icon: "API", accent: "pink", items: ["Node.js", "Express", "REST APIs", "JWT", "Mongoose"] },
  { title: "Programming", icon: "</>", accent: "yellow", items: ["JavaScript", "Java", "Python", "C", "C++", "TypeScript"] },
  { title: "Databases", icon: "DB", accent: "mint", items: ["MongoDB", "MySQL", "IndexedDB"] },
  { title: "AI & ML", icon: "AI", accent: "orange", items: ["TensorFlow", "Keras", "OpenCV", "Gemini API", "PDF parsing"] },
  { title: "Cloud & Delivery", icon: "CLD", accent: "cyan", items: ["AWS fundamentals", "Vercel", "Render", "Docker"] },
  { title: "Developer Tools", icon: "DEV", accent: "pink", items: ["Git", "GitHub", "Postman", "Chrome DevTools", "VS Code", "Maven", "JSON persistence"] },
  { title: "Architecture", icon: "ARC", accent: "yellow", items: ["MVC", "RBAC", "REST design"] }
];

export const projects = projectCatalog;

export const achievements = [
  { title: "Programming in Java — Elite + Gold", issuer: "NPTEL · IIT Kharagpur", detail: "96% · Jan–Apr 2026", accent: "yellow" },
  { title: "Cloud Computing — Elite", issuer: "NPTEL · IIT Kharagpur", detail: "65% · Jan–Apr 2026", accent: "cyan" },
  { title: "Big Data Computing", issuer: "NPTEL · IIT Kanpur", detail: "55% · Aug–Oct 2025", accent: "mint" },
  { title: "Oracle AI & Data Science", issuer: "Oracle", detail: "Three professional and associate credentials", accent: "pink" },
  { title: "AWS Cloud Fundamentals", issuer: "AWS Educate", detail: "Cloud fundamentals and core services", accent: "orange" },
  { title: "Code Sprint 2K25 — First Prize", issuer: "V.S.B. Engineering College", detail: "22–23 Feb 2025", accent: "yellow" }
];

export const fallbackPortfolio = { profile, projects, experience, skills, achievements };



