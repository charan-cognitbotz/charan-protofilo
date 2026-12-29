export const PERSONAL_INFO = {
  name: "Kumpatla Charan Teja",
  shortName: "Charan Teja",
  monogram: "CT",
  role: "AI Engineer & Full-Stack Developer",
  location: "Andhra Pradesh, India",
  email: "charannaidukumpatla104@gmail.com",
  phone: "+91 9182242104",
  githubUsername: "Charan4311",
  githubUrl: "https://github.com/Charan4311",
  linkedinUrl: "https://www.linkedin.com/in/charan-teja-kumpatla-350141302/",
  resumePath: "/assets/Charan_Teja_Resume.pdf",
  profileImg: "/assets/profile.jpg",
  statement:
    "Helping turn ideas into intelligent applications and scalable full-stack software. Combining AI engineering with clean product execution.",
  aboutDetail:
    "Final-year B.Tech Computer Science and Engineering (Artificial Intelligence) student at KIET (affiliated with JNTUK), with practical full-stack, backend API, and AI application experience through KHUB / RCTS Lab at IIIT Hyderabad.",
};

export const PROJECTS = [
  {
    id: "student-learning-assistant",
    index: "01",
    title: "Student Learning Assistant",
    category: "AI Engineering & Full-Stack",
    year: "2026",
    subtitle: "Local AI Tutoring System",
    overview:
      "An AI-powered learning assistant supporting students through intelligent question answering and locally hosted LLM inference without depending on third-party cloud APIs.",
    problem:
      "Students studying programming and core CS concepts need immediate, contextual explanations without costly cloud LLM dependencies.",
    architecture:
      "React chat interface connected to a FastAPI backend serving a locally hosted Qwen2.5-3B-Instruct model via Ollama.",
    architectureFlow: ["React Chat UI", "FastAPI Backend", "Ollama Runtime", "Qwen2.5-3B (LoRA)"],
    contribution:
      "Contributed to application development and LoRA fine-tuning dataset preparation for CS educational responses.",
    tech: ["React", "FastAPI", "Ollama", "Qwen2.5-3B-Instruct", "LoRA"],
    image: "/assets/projects/student-learning-assistant.jpg",
    githubUrl: "https://github.com/RCTS-K-Hub/Team18_cohort_2026",
    color: "#1C1D20",
  },
  {
    id: "proxmeet",
    index: "02",
    title: "ProxMeet",
    category: "Full-Stack & Real-Time",
    year: "2025–2026",
    subtitle: "Smart Campus Networking & Peer Learning Platform",
    overview:
      "A real-time campus networking and peer learning platform built by Team 09 at KHUB / RCTS Lab, IIIT Hyderabad to connect students for collaboration and messaging.",
    problem:
      "Campus peers needed a unified real-time platform to discover study collaborators, communicate, and share resources smoothly.",
    architecture:
      "React + Vite + Tailwind CSS frontend integrated with a Node.js and Express.js backend, MongoDB Atlas, JWT authentication, and Socket.IO.",
    architectureFlow: ["React + Vite UI", "JWT Auth", "Express + Socket.IO", "MongoDB Atlas"],
    contribution:
      "Developed responsive frontend interfaces, integrated REST APIs, and participated in debugging, testing, and collaborative execution.",
    tech: ["React.js", "Vite", "Tailwind CSS", "Node.js", "Express.js", "MongoDB Atlas", "Socket.IO", "JWT"],
    image: "/assets/projects/proxmeet.jpg",
    githubUrl: "https://github.com/Charan4311/proxmeet_9",
    demoUrl: "https://proxmeet9.vercel.app/",
    color: "#222634",
  },
  {
    id: "hand-gesture-recognition",
    index: "03",
    title: "Hand Gesture Recognition",
    category: "Computer Vision",
    year: "2025",
    subtitle: "Image Processing & Gesture Pipeline",
    overview:
      "A computer vision application designed to detect and recognize predefined hand gestures from live camera frames using classical image processing in OpenCV.",
    problem:
      "Lightweight, camera-based touchless gesture recognition without requiring heavy deep-learning compute.",
    architecture:
      "Video capture piped through preprocessing, color-space filtering, contour detection, and gesture classification in Python + OpenCV.",
    architectureFlow: ["Camera Input", "Preprocessing", "Contour Detection", "Gesture Output"],
    contribution:
      "Designed and implemented the Python and OpenCV image processing pipeline for hand movement and gesture identification.",
    tech: ["Python", "OpenCV"],
    image: "/assets/projects/hand-gesture.jpg",
    githubUrl: "https://github.com/charannaidukumpatla/Hand-Gesture-Recognition",
    color: "#1B1E24",
  },
];

export const EXPERIENCES = [
  {
    id: "team-lead",
    role: "Team Lead",
    org: "KHUB / RCTS Lab, IIIT Hyderabad",
    period: "Aug 2026 – Present",
    current: true,
    summary: "Leading a development team of 8 members across planning, task coordination, and delivery.",
    points: [
      "Leading a development team of 8 members.",
      "Coordinating tasks and project planning.",
      "Facilitating technical discussions and supporting team execution.",
    ],
  },
  {
    id: "junior-dev",
    role: "Junior Developer",
    org: "KHUB / RCTS Lab, IIIT Hyderabad",
    period: "Aug 2025 – Apr 2026",
    current: false,
    summary: "Contributed to ProxMeet frontend development, REST API integration, and debugging.",
    points: [
      "Contributed to the development of ProxMeet (Team 09).",
      "Worked on frontend development and API integration.",
      "Participated in debugging, testing, and team collaboration.",
    ],
  },
  {
    id: "winter-intern",
    role: "Winter Intern",
    org: "RCTS Lab",
    period: "Dec 2024 – Jan 2025",
    current: false,
    summary: "Software development, testing, and debugging under RCTS Lab mentorship.",
    points: [
      "Participated in software development activities.",
      "Worked on testing, debugging, and mentored development tasks.",
    ],
  },
];

export const SKILL_GROUPS = [
  {
    group: "Programming",
    items: ["Python", "JavaScript", "SQL"],
  },
  {
    group: "Frontend",
    items: ["React.js"],
  },
  {
    group: "Backend",
    items: ["Node.js", "Express.js", "FastAPI", "REST APIs"],
  },
  {
    group: "Databases",
    items: ["MongoDB", "MySQL"],
  },
  {
    group: "Artificial Intelligence",
    items: ["Machine Learning", "Large Language Models", "Retrieval-Augmented Generation"],
  },
  {
    group: "Tools & Cloud",
    items: ["Git", "GitHub", "Docker", "AWS (Exploring)"],
  },
];

export const EDUCATION = {
  institution: "Kakinada Institute of Engineering and Technology (KIET)",
  affiliation: "Affiliated with JNTUK",
  degree: "B.Tech — Computer Science and Engineering (Artificial Intelligence)",
  period: "2023 – 2027",
  cgpa: "7.79 / 10",
};

export const ACHIEVEMENTS = [
  {
    title: "Best Performer of KHUB",
    label: "Recognition",
    detail: "Recognized for technical execution, leadership, and collaboration within KHUB / RCTS Lab.",
  },
  {
    title: "TCS CodeVita Season 13 — Rank 1552",
    label: "Competitive Coding",
    detail: "Achieved global Rank 1552 in TCS CodeVita Season 13.",
  },
  {
    title: "Cisco Networking Basics",
    label: "Certification",
    detail: "Foundational certification in networking protocols, topologies, and architecture.",
  },
];
