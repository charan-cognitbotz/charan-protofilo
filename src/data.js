export const PERSONAL_INFO = {
  name: "Kumpatla Charan Teja",
  displayName: "CHARAN TEJA",
  monogram: "CT",
  roles: ["AI ENGINEER", "FULL-STACK DEVELOPER", "TEAM LEAD"],
  bio: "Final-year B.Tech CSE (Artificial Intelligence) student at KIET & Team Lead at KHUB / RCTS Lab, IIIT Hyderabad. Building intelligent AI applications and scalable full-stack software.",
  status: "STATUS: OPEN_TO_OPPORTUNITIES",
  locationCode: "AP, IN",
  lat: "16.9891° N",
  lng: "82.2475° E",
  email: "charannaidukumpatla104@gmail.com",
  phone: "+91 9182242104",
  githubUsername: "charannaidukumpatla",
  githubUrl: "https://github.com/charannaidukumpatla",
  linkedinUrl: "https://linkedin.com/in/charannaidukumpatla",
  resumePath: "/assets/Charan_Teja_Resume.pdf",
  profileImg: "/assets/profile.jpg",
};

export const SKILL_TABS = [
  { id: "ALL", label: "ALL" },
  { id: "AI_ML", label: "AI & ML" },
  { id: "BACKEND_DB", label: "BACKEND & DB" },
  { id: "FRONTEND_TOOLS", label: "FRONTEND & TOOLS" },
];

export const SKILLS_LIST = [
  { name: "PYTHON", category: "AI_ML", shadow: "#3b82f6" },
  { name: "JAVASCRIPT", category: "FRONTEND_TOOLS", shadow: "#facc15" },
  { name: "SQL", category: "BACKEND_DB", shadow: "#22d3ee" },
  { name: "REACT.JS", category: "FRONTEND_TOOLS", shadow: "#22d3ee" },
  { name: "HTML5", category: "FRONTEND_TOOLS", shadow: "#fb923c" },
  { name: "CSS3", category: "FRONTEND_TOOLS", shadow: "#3b82f6" },
  { name: "TAILWIND CSS", category: "FRONTEND_TOOLS", shadow: "#22d3ee" },
  { name: "NODE.JS", category: "BACKEND_DB", shadow: "#10b981" },
  { name: "EXPRESS.JS", category: "BACKEND_DB", shadow: "#ffffff" },
  { name: "FASTAPI", category: "BACKEND_DB", shadow: "#10b981" },
  { name: "REST APIS", category: "BACKEND_DB", shadow: "#ff3333" },
  { name: "MONGODB", category: "BACKEND_DB", shadow: "#10b981" },
  { name: "MYSQL", category: "BACKEND_DB", shadow: "#3b82f6" },
  { name: "MACHINE LEARNING", category: "AI_ML", shadow: "#ff3333" },
  { name: "LLMS", category: "AI_ML", shadow: "#a855f7" },
  { name: "RAG", category: "AI_ML", shadow: "#22d3ee" },
  { name: "LORA WORKFLOW", category: "AI_ML", shadow: "#fb923c" },
  { name: "GIT", category: "FRONTEND_TOOLS", shadow: "#fb923c" },
  { name: "GITHUB", category: "FRONTEND_TOOLS", shadow: "#ffffff" },
  { name: "DOCKER", category: "FRONTEND_TOOLS", shadow: "#3b82f6" },
  { name: "AWS (EXPLORING)", category: "FRONTEND_TOOLS", shadow: "#facc15" },
];

export const PROJECTS = [
  {
    index: "01",
    title: "STUDENT LEARNING ASSISTANT",
    subtitle: "LOCAL AI TUTORING SYSTEM",
    description:
      "AI-powered learning assistant built with a React chat interface, FastAPI backend, and locally hosted Qwen2.5-3B-Instruct via Ollama. Contributed to application development and LoRA fine-tuning dataset preparation.",
    tech: ["REACT", "FASTAPI", "OLLAMA", "QWEN2.5-3B", "LORA"],
    architecture: ["REACT UI", "FASTAPI", "OLLAMA", "QWEN2.5-3B"],
    image: "/assets/projects/student-learning-assistant.jpg",
    githubUrl: "https://github.com/RCTS-K-Hub/Team18_cohort_2026",
  },
  {
    index: "02",
    title: "PROXMEET",
    subtitle: "SMART CAMPUS NETWORKING & PEER LEARNING",
    description:
      "Real-time communication and peer collaboration platform developed at KHUB (Team 09). Built responsive React + Vite + Tailwind CSS interfaces and integrated JWT auth, REST APIs, Socket.IO, and MongoDB Atlas.",
    tech: ["REACT", "VITE", "NODE.JS", "EXPRESS", "MONGODB", "SOCKET.IO", "JWT"],
    architecture: ["REACT + VITE", "JWT AUTH", "EXPRESS + IO", "MONGODB ATLAS"],
    image: "/assets/projects/proxmeet.jpg",
    githubUrl: "https://github.com/Charan4311/proxmeet_9",
    demoUrl: "https://proxmeet9.vercel.app/",
  },
  {
    index: "03",
    title: "HAND GESTURE RECOGNITION",
    subtitle: "COMPUTER VISION PIPELINE",
    description:
      "Computer vision application recognizing predefined hand gestures in real time using Python and OpenCV image processing, contour extraction, and frame classification.",
    tech: ["PYTHON", "OPENCV"],
    architecture: ["CAMERA FEED", "PREPROCESS", "CONTOURS", "GESTURE ID"],
    image: "/assets/projects/hand-gesture.jpg",
    githubUrl: "https://github.com/charannaidukumpatla/Hand-Gesture-Recognition",
  },
];

export const JOURNEY_ITEMS = [
  {
    title: "TEAM LEAD — KHUB",
    subtitle: "KHUB / RCTS LAB, IIIT HYDERABAD",
    badge: "AUG 2026 – PRESENT",
    badgeColor: "#ff3333",
    description:
      "Leading a development team of 8 members, coordinating tasks, project planning, technical discussions, and team execution.",
  },
  {
    title: "JUNIOR DEVELOPER — KHUB",
    subtitle: "KHUB / RCTS LAB, IIIT HYDERABAD",
    badge: "AUG 2025 – APR 2026",
    badgeColor: "#a855f7",
    description:
      "Contributed to ProxMeet frontend development, REST API integration, debugging, testing, and team collaboration.",
  },
  {
    title: "WINTER INTERN — RCTS LAB",
    subtitle: "RCTS LAB, IIIT HYDERABAD",
    badge: "DEC 2024 – JAN 2025",
    badgeColor: "#ffffff",
    description:
      "Participated in software development activities, application testing, debugging, and mentored engineering tasks.",
  },
  {
    title: "BEST PERFORMER OF KHUB",
    subtitle: "KHUB RECOGNITION",
    badge: "HONOR",
    badgeColor: "#facc15",
    description:
      "Recognized as Best Performer of KHUB for consistent execution, collaboration, and technical quality.",
  },
  {
    title: "TCS CODEVITA SEASON 13",
    subtitle: "GLOBAL COMPETITIVE CODING",
    badge: "RANK 1552",
    badgeColor: "#22d3ee",
    description:
      "Secured Rank 1552 in TCS CodeVita Season 13 competitive programming challenge.",
  },
  {
    title: "CISCO NETWORKING BASICS",
    subtitle: "CISCO NETWORKING ACADEMY",
    badge: "CERTIFIED",
    badgeColor: "#10b981",
    description:
      "Completed foundational certification in computer networking principles, protocols, and architecture.",
  },
  {
    title: "B.TECH CSE (AI) — KIET",
    subtitle: "KAKINADA INSTITUTE OF ENGINEERING & TECHNOLOGY (JNTUK)",
    badge: "2023–2027 · 7.79/10",
    badgeColor: "#3b82f6",
    description:
      "Bachelor of Technology in Computer Science and Engineering (Artificial Intelligence). CGPA: 7.79 / 10.",
  },
];

export const PHILOSOPHY_WORDS = [
  {
    word: "AI SYSTEMS",
    caption: "LLMS, RAG WORKFLOWS & APPLIED INTELLIGENCE",
  },
  {
    word: "BACKEND",
    caption: "FASTAPI, NODE.JS & SCALABLE REST APIS",
  },
  {
    word: "FULL-STACK",
    caption: "REACT, CLEAN INTERFACES & END-TO-END DELIVERY",
  },
];
