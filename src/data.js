export const PERSONAL_INFO = {
  name: "Kumpatla Charan Teja",
  displayName: "CHARAN TEJA.",
  roleTitle: "AI ENGINEER & FULL-STACK DEVELOPER",
  location: "Andhra Pradesh, India",
  email: "charannaidukumpatla104@gmail.com",
  phone: "+91 9182242104",
  githubUsername: "Charan4311",
  githubUrl: "https://github.com/Charan4311",
  linkedinUrl: "https://www.linkedin.com/in/charan-teja-kumpatla-350141302/",
  resumePath: "/assets/Charan_Teja_Resume.pdf",
  profileImg: "/assets/profile.jpg",
  bio: "Final-year B.Tech Computer Science and Engineering (Artificial Intelligence) student at KIET (JNTUK), and Team Lead at KHUB / RCTS Lab, IIIT Hyderabad. Building practical AI systems, LLM workflows, and scalable full-stack web applications.",
};

export const CONSTELLATION_MILESTONES = [
  {
    id: "winter-intern",
    date: "DEC 2024 – JAN 2025",
    title: "Winter Intern — RCTS Lab",
    detail: "Software development, testing, debugging, and mentored engineering tasks.",
  },
  {
    id: "junior-dev",
    date: "AUG 2025 – APR 2026",
    title: "Junior Developer — KHUB / RCTS Lab",
    detail: "Contributed to ProxMeet frontend architecture, REST APIs, and team collaboration.",
  },
  {
    id: "team-lead",
    date: "AUG 2026 – PRESENT",
    title: "Team Lead — KHUB / RCTS Lab",
    detail: "Leading an 8-member student engineering team across planning and technical delivery.",
  },
  {
    id: "ai-fullstack",
    date: "CORE FOCUS",
    title: "AI Engineering & Full-Stack",
    detail: "Combining Python, FastAPI, React, LLMs, and RAG into practical software.",
  },
];

export const TECHNICAL_SKILLS = [
  "Python",
  "JavaScript",
  "React.js",
  "Node.js",
  "Express.js",
  "FastAPI",
  "MongoDB",
  "MySQL",
  "SQL",
  "REST APIs",
  "Machine Learning",
  "Large Language Models",
  "Retrieval-Augmented Generation",
  "Git",
  "GitHub",
  "Docker",
  "AWS",
];

export const PROJECTS = [
  {
    id: "student-learning-assistant",
    index: "01",
    title: "Student Learning Assistant",
    subtitle: "Local AI Tutoring System",
    problem:
      "Students learning programming and core CS subjects need immediate, contextual explanations without relying on paid cloud LLM APIs.",
    description:
      "AI-powered learning assistant built with a React chat interface, FastAPI backend, and locally hosted Qwen2.5-3B-Instruct served via Ollama.",
    contribution:
      "Contributed to application development and LoRA fine-tuning dataset preparation.",
    tech: ["React", "FastAPI", "Ollama", "Qwen2.5-3B-Instruct", "LoRA"],
    architecture: ["React Chat UI", "FastAPI Backend", "Ollama Runtime", "Qwen2.5-3B"],
    image: "/assets/projects/student-learning-assistant.jpg",
    githubUrl: "https://github.com/RCTS-K-Hub/Team18_cohort_2026",
  },
  {
    id: "proxmeet",
    index: "02",
    title: "ProxMeet",
    subtitle: "Smart Campus Networking & Peer Learning Platform",
    problem:
      "Campus students need a unified, real-time space to discover peers, collaborate on learning, and communicate seamlessly.",
    description:
      "Real-time communication and peer collaboration platform developed at KHUB (Team 09) using React, Vite, Tailwind CSS, Node.js, Express.js, MongoDB Atlas, Socket.IO, and JWT.",
    contribution:
      "Frontend development, REST API integration, and collaborative debugging/testing.",
    tech: ["React", "Vite", "Tailwind CSS", "Node.js", "Express.js", "MongoDB Atlas", "Socket.IO", "JWT"],
    architecture: ["React + Vite", "JWT Auth", "Express + Socket.IO", "MongoDB Atlas"],
    image: "/assets/projects/proxmeet.jpg",
    githubUrl: "https://github.com/Charan4311/proxmeet_9",
    demoUrl: "https://proxmeet9.vercel.app/",
  },
  {
    id: "hand-gesture-recognition",
    index: "03",
    title: "Hand Gesture Recognition",
    subtitle: "Computer Vision & Image Processing",
    problem:
      "Enabling touchless, camera-based recognition of predefined hand gestures using lightweight computer vision.",
    description:
      "Computer vision application recognizing predefined hand gestures in real time using Python and OpenCV image processing, contour extraction, and frame classification.",
    contribution:
      "Designed and implemented the Python + OpenCV image processing and gesture classification pipeline.",
    tech: ["Python", "OpenCV"],
    architecture: ["Camera Feed", "Preprocessing", "Contour Detection", "Gesture ID"],
    image: "/assets/projects/hand-gesture.jpg",
    githubUrl: "https://github.com/charannaidukumpatla/Hand-Gesture-Recognition",
  },
];

export const EXPERIENCES = [
  {
    role: "Team Lead",
    organization: "KHUB / RCTS Lab, IIIT Hyderabad",
    period: "August 2026 – Present",
    points: [
      "Leading a development team of 8 members.",
      "Coordinating tasks and project planning.",
      "Facilitating technical discussions and supporting team execution.",
    ],
  },
  {
    role: "Junior Developer",
    organization: "KHUB / RCTS Lab, IIIT Hyderabad",
    period: "August 2025 – April 2026",
    points: [
      "Contributed to the development of ProxMeet.",
      "Worked on frontend development and API integration.",
      "Participated in debugging, testing, and team collaboration.",
    ],
  },
  {
    role: "Winter Intern",
    organization: "RCTS Lab",
    period: "December 2024 – January 2025",
    points: [
      "Participated in software development activities.",
      "Worked on testing, debugging, and mentored development tasks.",
    ],
  },
];

export const AWARDS = [
  {
    title: "Best Performer of KHUB",
    category: "Leadership & Execution",
    detail: "Recognized for consistent technical execution, collaboration, and contributions within KHUB / RCTS Lab.",
  },
  {
    title: "TCS CodeVita Season 13 — Rank 1552",
    category: "Competitive Programming",
    detail: "Achieved Rank 1552 in TCS CodeVita Season 13 among global competitive programming participants.",
  },
  {
    title: "Cisco Networking Basics",
    category: "Technical Certification",
    detail: "Completed foundational certification covering computer networking principles, protocols, and architecture.",
  },
];

export const EDUCATION = {
  institution: "Kakinada Institute of Engineering and Technology (KIET)",
  affiliation: "Affiliated with JNTUK",
  degree: "B.Tech — Computer Science and Engineering (Artificial Intelligence)",
  period: "2023 – 2027",
  cgpa: "7.79 / 10",
};

export const SCENE_KEYFRAMES = [
  { id: "cosmic", label: "01 // COSMOS", range: [0.0, 0.14], pos: [0, 0.5, 11], target: [0, 0, 0] },
  { id: "constellation", label: "02 // WHY ME?", range: [0.14, 0.25], pos: [0, 1.2, 6.2], target: [0, 0.8, -6] },
  { id: "ai-intro", label: "03 // AI SYSTEMS", range: [0.25, 0.34], pos: [0, 2.2, 2.5], target: [0, 1.5, -14] },
  { id: "city", label: "04 // NIGHT CITY", range: [0.34, 0.44], pos: [0, 2.6, -15], target: [0, 2.2, -28] },
  { id: "come-in", label: "05 // COME IN", range: [0.44, 0.52], pos: [0, 2.2, -27], target: [0, 1.8, -36] },
  { id: "loot", label: "06 // LOOT", range: [0.52, 0.60], pos: [-2.6, 2.1, -35.2], target: [-3.4, 2.1, -38.5] },
  { id: "projects", label: "07 // PROJECTS", range: [0.60, 0.68], pos: [0.4, 2.1, -35.2], target: [0.2, 1.65, -38.2] },
  { id: "business", label: "08 // BUSINESS", range: [0.68, 0.74], pos: [2.2, 2.2, -35.6], target: [2.4, 1.4, -38.0] },
  { id: "awards", label: "09 // AWARDS", range: [0.74, 0.80], pos: [3.2, 2.0, -36.0], target: [3.5, 1.7, -38.4] },
  { id: "contact", label: "10 // CONTACT", range: [0.80, 0.86], pos: [-1.2, 2.0, -35.6], target: [-1.4, 1.5, -38.0] },
  { id: "meet", label: "11 // MEET", range: [0.86, 0.92], pos: [0, 2.6, -34.2], target: [0, 2.2, -38.5] },
  { id: "daylight", label: "12 // LET'S TALK", range: [0.92, 1.0], pos: [0, 4.5, -46], target: [0, 2.8, -62] },
];
