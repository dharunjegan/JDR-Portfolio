const projects = require("../../frontend/src/data/projects.json");

const profile = {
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
  social: {
    github: "https://github.com/dharunjegan",
    linkedin: "https://www.linkedin.com/in/dharun-reddy-jeganathan-046101311/",
    email: "mailto:thejdr2006@gmail.com",
    leetcode: "https://leetcode.com/u/Dharun_Reddy_J/"
  },
  techRow: ["React", "Node.js", "Express", "MongoDB", "Java", "Python", "JavaScript", "Git"]
};

const experience = [
  ["Tata Elxsi", "Intern", "Present", "Gaining industry experience in a collaborative engineering environment at Tata Elxsi.", ["Contributing to assigned project work and team deliverables.", "Learning professional development workflows and engineering practices.", "Collaborating with mentors and team members on practical tasks."], ["Engineering Workflows", "Team Collaboration", "Product Development"]],
  ["Infosys Springboard Online Internship 6.0", "Full Stack Developer Intern", "Feb 2026 – Apr 2026", "Built an Angular Kanban task manager focused on clear workflows and reliable local persistence.", ["Implemented task CRUD, drag-and-drop workflow changes and responsive views.", "Added search and multi-criteria filtering with immediate UI updates.", "Persisted task state locally for a dependable offline-first experience."], ["Angular", "TypeScript", "LocalStorage", "Angular CDK"]],
  ["We Touch Technologies", "Full Stack Developer Intern", "Jun 2025 – Jul 2025", "Delivered MERN features across reusable React interfaces and Express APIs.", ["Built reusable React components for shared product flows.", "Designed REST endpoints with structured validation and error handling.", "Improved load behaviour through lazy loading and focused rendering."], ["React", "Node.js", "Express", "MongoDB"]],
  ["Lets Gametech", "Full Stack Developer Intern", "Jun 2024 – Jul 2024", "Worked within Agile delivery cycles on React and Node.js applications.", ["Implemented protected routes and JWT-based authentication flows.", "Built validated forms and responsive application screens.", "Diagnosed and resolved production-facing web issues."], ["React", "Node.js", "Express", "JWT"]],
  ["SDLC Program", "Full Stack Trainee", "Jan 2024 – Feb 2024", "Completed structured training across the full development lifecycle.", ["Developed MERN projects under guided mentorship.", "Practised requirements, implementation, testing and delivery workflows.", "Earned MERN Stack Developer and Python Developer course certifications."], ["MERN", "Python", "SDLC", "Git"]],
  ["CodSoft", "Web Development & Python Intern", "Oct 2025 – Nov 2025", "Built responsive web pages and small Python applications with persistent data.", ["Created responsive HTML, CSS and JavaScript interfaces.", "Built a Python task manager with create, update and delete flows.", "Tested layouts across modern browsers and screen sizes."], ["HTML", "CSS", "JavaScript", "Python"]]
].map(([organisation, role, date, summary, contributions, technologies], displayOrder) => ({ organisation, role, date, summary, contributions, technologies, displayOrder }));

const skills = [
  ["Frontend", "UI", "cyan", ["React", "Angular", "HTML5", "CSS3", "JavaScript", "Redux"]],
  ["Backend", "API", "pink", ["Node.js", "Express", "REST APIs", "JWT", "Mongoose"]],
  ["Programming", "</>", "yellow", ["JavaScript", "Java", "Python", "C", "C++", "TypeScript"]],
  ["Databases", "DB", "mint", ["MongoDB", "MySQL", "IndexedDB"]],
  ["AI & ML", "AI", "orange", ["TensorFlow", "Keras", "OpenCV", "Gemini API", "PDF parsing"]],
  ["Cloud & Delivery", "CLD", "cyan", ["AWS fundamentals", "Vercel", "Render", "Docker"]],
  ["Developer Tools", "DEV", "pink", ["Git", "GitHub", "Postman", "Chrome DevTools", "VS Code", "Maven", "JSON persistence"]],
  ["Architecture", "ARC", "yellow", ["MVC", "RBAC", "REST design"]]
].map(([title, icon, accent, items], displayOrder) => ({ title, icon, accent, items, displayOrder }));


const achievements = [
  ["Programming in Java — Elite + Gold", "NPTEL · IIT Kharagpur", "96% · Jan–Apr 2026", "yellow"],
  ["Cloud Computing — Elite", "NPTEL · IIT Kharagpur", "65% · Jan–Apr 2026", "cyan"],
  ["Big Data Computing", "NPTEL · IIT Kanpur", "55% · Aug–Oct 2025", "mint"],
  ["Oracle AI & Data Science", "Oracle", "Three professional and associate credentials", "pink"],
  ["AWS Cloud Fundamentals", "AWS Educate", "Cloud fundamentals and core services", "orange"],
  ["Code Sprint 2K25 — First Prize", "V.S.B. Engineering College", "22–23 Feb 2025", "yellow"]
].map(([title, issuer, detail, accent], displayOrder) => ({ title, issuer, detail, accent, displayOrder }));

module.exports = { profile, experience, skills, projects, achievements };




