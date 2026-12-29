export const PERSONAL_INFO = {
  name: "Kumpatla Charan Teja",
  roles: [
    "Full-Stack Developer",
    "AI Application Developer",
    "Team Lead"
  ],
  location: "Andhra Pradesh, India",
  email: "charannaidukumpatla104@gmail.com",
  phone: "+91 9182242104",
  // Edit these URLs easily:
  githubUrl: "https://github.com/charannaidukumpatla",
  linkedinUrl: "https://linkedin.com/in/charannaidukumpatla",
  resumePath: "/assets/Charan_Teja_Resume.pdf",
  profileImg: "/assets/profile.jpg",

  summary:
    "Final-year B.Tech Computer Science and Engineering student specializing in Artificial Intelligence, with hands-on experience in full-stack development and AI-powered application development. Skilled in Python, JavaScript, React.js, FastAPI, Node.js, and MongoDB, with practical exposure to Machine Learning, LLMs, and Retrieval-Augmented Generation (RAG). Interested in building scalable AI solutions, integrating intelligent systems, and developing end-to-end software applications.",

  stats: [
    { label: "B.Tech CGPA", value: "7.79", subtext: "out of 10.0" },
    { label: "Team Led", value: "8", subtext: "members at KHUB" },
    { label: "IIIT-H Tenure", value: "1+ yr", subtext: "RCTS Lab & KHUB" },
    { label: "Key Projects", value: "4", subtext: "AI, Full-Stack, OSS & CV" }
  ]
};

export const SKILL_CATEGORIES = [
  {
    category: "Programming Languages",
    color: "#7C5CFF",
    skills: ["Python", "JavaScript", "SQL"]
  },
  {
    category: "Frontend Development",
    color: "#22D3EE",
    skills: ["HTML", "CSS", "React.js", "Tailwind CSS"]
  },
  {
    category: "Backend Development",
    color: "#38BDF8",
    skills: ["Node.js", "Express.js", "FastAPI", "REST APIs"]
  },
  {
    category: "Databases",
    color: "#A78BFA",
    skills: ["MongoDB", "MySQL"]
  },
  {
    category: "AI / Machine Learning",
    color: "#F472B6",
    skills: ["Machine Learning", "LLMs", "RAG", "Ollama", "Qwen", "LoRA"]
  },
  {
    category: "Tools & Technologies",
    color: "#FFB86B",
    skills: ["Git", "GitHub", "Docker"]
  }
];

export const EXPERIENCES = [
  {
    role: "Team Lead – KHUB",
    organization: "Under RCTS Lab, IIIT Hyderabad",
    period: "Aug 2026 – Present",
    current: true,
    points: [
      "Lead a team of 8 members, coordinating project development, task allocation, and technical discussions.",
      "Plan development activities, monitor progress, and support the team in delivering project milestones.",
      "Guide team members on development practices, collaboration, and version control using Git and GitHub.",
      "Coordinate implementation activities and contribute to maintaining code quality across projects."
    ]
  },
  {
    role: "Junior Developer – KHUB",
    organization: "Under RCTS Lab, IIIT Hyderabad | Team 09 | Project: ProxMeet",
    period: "Aug 2025 – Apr 2026",
    current: false,
    points: [
      "Contributed to the development of ProxMeet, a real-time communication and collaboration platform.",
      "Developed and enhanced responsive frontend interfaces using React.js, Vite, and Tailwind CSS.",
      "Integrated frontend components with backend APIs and supported application functionality.",
      "Participated in debugging, testing, and resolving development issues to improve application usability."
    ]
  },
  {
    role: "Winter Intern",
    organization: "RCTS Lab, IIIT Hyderabad",
    period: "Dec 2025 – Jan 2026",
    current: false,
    points: [
      "Worked on software development activities under the guidance of technical mentors.",
      "Implemented assigned application features and improved existing software components.",
      "Performed debugging, testing, and validation to ensure the reliability of developed features.",
      "Collaborated with team members to understand requirements and complete assigned tasks."
    ]
  }
];

export const PROJECTS = [
  {
    id: "student-learning-assistant",
    title: "Student Learning Assistant",
    subtitle: "Local AI Tutoring System",
    category: "AI & Full-Stack",
    tech: ["Python", "FastAPI", "React.js", "Ollama", "Qwen2.5-3B", "LoRA"],
    description: [
      "Developed an AI-powered learning assistant to help students understand programming concepts and core computer science subjects.",
      "Built a React-based chat interface and FastAPI backend for handling user queries and responses.",
      "Integrated locally hosted Qwen models through Ollama to support AI-powered interactions.",
      "Applied LoRA fine-tuning to customize the language model for the learning assistant."
    ],
    github: "https://github.com/charannaidukumpatla/Team18_cohort_2026",
    demo: "#",
    featuredBadge: "AI & LoRA Fine-Tuning"
  },
  {
    id: "proxmeet",
    title: "ProxMeet",
    subtitle: "Real-Time Communication and Collaboration Platform",
    category: "Full-Stack Web",
    tech: ["React.js", "Vite", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "JWT", "Socket.IO"],
    description: [
      "Contributed to the development of a real-time communication and collaboration platform.",
      "Developed responsive frontend interfaces using React.js, Vite, and Tailwind CSS.",
      "Worked with backend APIs, JWT-based authentication, and Socket.IO-based real-time communication.",
      "Collaborated with team members to integrate frontend and backend functionality."
    ],
    github: "https://github.com/charannaidukumpatla/ProxMeet",
    demo: "#",
    featuredBadge: "Real-Time & Socket.IO"
  },
  {
    id: "sugar-ai",
    title: "Sugar-AI",
    subtitle: "AI Optimization & Multi-Model Support · Sugar Labs (DMP 2026 / C4GT)",
    category: "Open Source & AI",
    tech: ["Python", "AI", "Large Language Models"],
    description: [
      "Contributing to Sugar-AI, an AI backend used in educational applications, with a focus on improving multi-model support and model interoperability.",
      "Exploring model abstraction and plug-and-play integration to support different open-source language models through a common interface.",
      "Working on understanding model inference workflows, output normalization, and token optimization to improve maintainability and efficiency."
    ],
    github: "https://github.com/sugarlabs/sugar-ai/issues/129",
    demo: "#",
    featuredBadge: "Open Source · Sugar Labs #129"
  },
  {
    id: "hand-gesture-recognition",
    title: "Hand Gesture Recognition System",
    subtitle: "Computer Vision & Gesture Control",
    category: "Computer Vision",
    tech: ["Python", "OpenCV"],
    description: [
      "Developed a computer vision application to recognize predefined hand gestures using OpenCV.",
      "Applied image processing techniques to detect and identify hand movements."
    ],
    github: "https://github.com/charannaidukumpatla/Hand-Gesture-Recognition",
    demo: "#",
    featuredBadge: "Computer Vision"
  }
];

export const EDUCATION = {
  institution: "Kakinada Institute of Engineering and Technology (KIET)",
  degree: "B.Tech – Computer Science and Engineering",
  specialization: "Specialization: Artificial Intelligence",
  period: "Aug 2023 – Apr 2027",
  cgpa: "7.79 / 10"
};

export const ACHIEVEMENTS_CERTIFICATIONS = {
  achievements: [
    {
      title: "Best Performer at KHUB",
      description: "Recognized as Best Performer at KHUB for exemplary contributions, leadership, and technical quality across RCTS Lab projects.",
      badge: "KHUB Honors"
    },
    {
      title: "Rank 1552 in TCS CodeVita Season 13",
      description: "Secured Rank 1552 in TCS CodeVita Season 13 among competitive programmers nationwide.",
      badge: "Competitive Coding"
    }
  ],
  certifications: [
    {
      title: "Cisco Networking Basics",
      issuer: "Cisco Networking Academy",
      details: "Comprehensive foundational knowledge of computer networks, protocols, and architecture."
    },
    {
      title: "Junior Developer Internship Experience",
      issuer: "KHUB, under RCTS Lab, IIIT Hyderabad",
      details: "Hands-on software engineering and real-time web application development on ProxMeet (Team 09)."
    }
  ]
};
