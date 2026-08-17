export const PROFILE_IMG = "https://i.ibb.co/bMTnM2sr/5731e098-c21c-4f77-a561-739b157849a1.png";

export const personalInfo = {
  name: "Ramandeep Singh",
  initials: "RS",
  title: "AI/ML Engineer in the Making",
  degree: "B.Tech Computer Science & Engineering",
  specialization: "Artificial Intelligence & Machine Learning",
  university: "Lovely Professional University",
  currentYear: "2nd Year",
  graduationYear: 2029,
  startYear: 2025,
  location: "Chandoosa, Baramulla, Jammu & Kashmir, India",
  email: "ramandeep_singh8@icloud.com",
  github: "https://github.com/Ramandeep-1984",
  linkedin: "https://www.linkedin.com/in/raman1984/",
  instagram: "Ramandeep____47",
  tagline: "Building intelligent, practical, and meaningful technology through AI/ML, software development, experimentation, and real-world problem solving.",
};

export const rotatingTexts = [
  "AI / ML",
  "DEVELOPER",
  "PROBLEM SOLVER",
  "BUILDER",
  "HACKATHON ENTHUSIAST",
];

export const stats = [
  { value: "02", label: "Year", suffix: "" },
  { value: "05", label: "Hackathons", suffix: "+" },
  { value: "02–03", label: "Wins", suffix: "" },
  { value: "2029", label: "Graduation", suffix: "" },
  { value: "∞", label: "Ideas", suffix: "" },
];

export const skillCategories = [
  {
    id: "programming",
    title: "PROGRAMMING",
    icon: "code",
    skills: ["C", "C++", "Python", "JavaScript"],
  },
  {
    id: "aiml",
    title: "AI / ML",
    icon: "brain",
    skills: ["Machine Learning", "NumPy", "Pandas", "Scikit-learn"],
  },
  {
    id: "web",
    title: "WEB",
    icon: "globe",
    skills: ["HTML", "CSS", "JavaScript", "Bootstrap", "Flask / Django"],
  },
  {
    id: "database",
    title: "DATABASE",
    icon: "database",
    skills: ["SQL", "MySQL", "SQLite"],
  },
  {
    id: "tools",
    title: "TOOLS",
    icon: "wrench",
    skills: ["Git", "GitHub", "VS Code", "Azure / AWS"],
  },
];

export const projects = [
  {
    id: "qr-attendance",
    title: "QR ATTENDANCE",
    label: "HACKATHON PROJECT",
    description:
      "A QR-code-based online attendance system designed to make attendance faster, simpler, and digitally manageable.",
    flow: ["QR SCAN", "VERIFICATION", "ATTENDANCE", "DIGITAL RECORD"],
    technologies: [],
    github: "",
    liveDemo: "",
    featured: true,
  },
  {
    id: "digital-memorial",
    title: "DIGITAL MEMORIAL OF CHANDOOSA",
    label: "PERSONAL PROJECT • BUILT WITH PURPOSE",
    description:
      "A digital memorial created to preserve and document the history and remembrance of villagers from Chandoosa who were martyred during the events of 1947.",
    flow: ["HISTORY", "MEMORY", "TECHNOLOGY", "DIGITAL LEGACY"],
    technologies: [],
    github: "",
    liveDemo: "",
    featured: true,
    special: true,
  },
];

export const timeline = [
  {
    year: "2025",
    title: "Started B.Tech CSE — AI/ML",
    description: "Lovely Professional University",
  },
  {
    year: "2026",
    title: "2nd Year",
    description: "5+ Hackathons • 2–3 Wins • Multiple Projects",
  },
  {
    year: "2029",
    title: "Expected Graduation",
    description: "B.Tech CSE — AI/ML",
  },
];

export const currentlyLearning = [
  { name: "DSA", status: "BUILDING WITH" },
  { name: "AI / ML", status: "LEARNING" },
  { name: "SOFTWARE DEVELOPMENT", status: "BUILDING WITH" },
  { name: "DATABASES", status: "BUILDING WITH" },
  { name: "CLOUD", status: "EXPLORING" },
];

export const beyondCode = [
  { title: "Trekking", emoji: "🏔️" },
  { title: "Camping", emoji: "⛺" },
  { title: "Exploring", emoji: "🧭" },
  { title: "Creativity", emoji: "🎨" },
  { title: "Technology", emoji: "💡" },
  { title: "Building Meaningful Things", emoji: "🔧" },
];

export const navLinks = [
  { id: "home", label: "HOME" },
  { id: "about", label: "ABOUT" },
  { id: "skills", label: "SKILLS" },
  { id: "projects", label: "PROJECTS" },
  { id: "hackathons", label: "HACKATHONS" },
  { id: "journey", label: "JOURNEY" },
  { id: "contact", label: "CONTACT" },
];

export const terminalCommands: Record<string, string> = {
  whoami: "Ramandeep Singh",
  mission: "Build meaningful technology.",
  status: "Learning...\nBuilding...\nImproving...",
  location: "Chandoosa, Baramulla, J&K, India",
  university: "Lovely Professional University",
  degree: "B.Tech CSE — AI/ML",
  year: "2nd Year",
  help: "Available commands: whoami, mission, status, location, university, degree, year, skills, clear, help",
  skills: "C, C++, Python, JavaScript, ML, NumPy, Pandas, Scikit-learn, HTML, CSS, SQL, Git, GitHub",
};
