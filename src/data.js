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
  
  summary: "Final-year B.Tech student specializing in Computer Science and Engineering (Artificial Intelligence) with hands-on experience in full-stack web development and AI application development. Proficient in Python, JavaScript, React.js, FastAPI, Node.js, Express.js, and MongoDB. Experienced in developing web applications, integrating backend APIs, and building a local AI-powered Student Learning Assistant using Ollama, Qwen, and LoRA fine-tuning. Interested in building practical AI and software solutions.",

  stats: [
    { label: "B.Tech CGPA", value: "7.79", subtext: "out of 10.0" },
    { label: "Team Led", value: "8", subtext: "student developers at KHUB" },
    { label: "Internship Experience", value: "8", subtext: "months (IIIT Hyderabad)" },
    { label: "Key Projects", value: "3", subtext: "Full-Stack, AI & CV" }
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
    category: "AI / LLM",
    color: "#F472B6",
    skills: ["Machine Learning", "LLMs", "RAG", "Ollama", "Qwen", "LoRA"]
  },
  {
    category: "Tools",
    color: "#FFB86B",
    skills: ["Git", "GitHub", "Docker"]
  }
];

export const EXPERIENCES = [
  {
    role: "Team Lead",
    organization: "KHUB (Under RCTS Lab, IIIT Hyderabad)",
    period: "Aug 2026 - Present",
    current: true,
    points: [
      "Lead a team of 8 student developers in project planning, task allocation, technical discussions, and development coordination.",
      "Coordinate team activities and support collaboration across project development tasks."
    ]
  },
  {
    role: "Junior Developer",
    organization: "KHUB (Under RCTS Lab, IIIT Hyderabad)",
    period: "Aug 2025 - Apr 2026",
    current: false,
    points: [
      "Contributed to ProxMeet, a real-time communication and collaboration web application developed as part of Team 09.",
      "Developed frontend components using React.js and integrated them with REST APIs and backend services.",
      "Collaborated with team members on feature implementation, debugging, testing, and resolving application issues."
    ]
  },
  {
    role: "Winter Intern",
    organization: "RCTS Lab, IIIT Hyderabad",
    period: "Dec 2024 - Jan 2025",
    current: false,
    points: [
      "Participated in software development activities, application testing, debugging, and issue resolution with mentors and team members."
    ]
  }
];

export const PROJECTS = [
  {
    id: "student-learning-assistant",
    title: "Student Learning Assistant",
    subtitle: "Local AI Tutoring System",
    category: "AI & Full-Stack",
    tech: ["Python", "FastAPI", "React.js", "Ollama", "Qwen2.5-3B-Instruct", "LoRA"],
    description: [
      "Built an AI-powered learning assistant with a React chat interface and FastAPI backend to support explanations across programming and core computer science subjects.",
      "Integrated Qwen2.5-3B-Instruct through Ollama for locally hosted model inference without depending on third-party cloud LLM APIs.",
      "Completed LoRA fine-tuning to specialize the language model for educational responses."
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
    tech: ["React.js", "Vite", "Tailwind CSS", "Node.js", "Express.js", "MongoDB Atlas"],
    description: [
      "Contributed to a full-stack web application designed for real-time communication and collaboration.",
      "Developed frontend interfaces and integrated them with backend APIs and services.",
      "Worked with a team on features involving JWT-based authentication and real-time communication using Socket.IO."
    ],
    github: "https://github.com/charannaidukumpatla/ProxMeet",
    demo: "#",
    featuredBadge: "Real-time & WebSockets"
  },
  {
    id: "hand-gesture-recognition",
    title: "Hand Gesture Recognition System",
    subtitle: "Computer Vision & Gesture Control",
    category: "Computer Vision",
    tech: ["Python", "OpenCV"],
    description: [
      "Developed a computer vision project for recognizing predefined hand gestures using Python and OpenCV."
    ],
    github: "https://github.com/charannaidukumpatla/Hand-Gesture-Recognition",
    demo: "#",
    featuredBadge: "Computer Vision"
  }
];

export const EDUCATION = {
  institution: "Kakinada Institute of Engineering and Technology (KIET)",
  degree: "Bachelor of Technology in Computer Science and Engineering",
  specialization: "Specialization in Artificial Intelligence",
  period: "Aug 2023 - Apr 2027",
  cgpa: "7.79 / 10"
};

export const ACHIEVEMENTS_CERTIFICATIONS = {
  achievements: [
    {
      title: "Best Performer at KHUB",
      description: "Recognized for exemplary contributions, leadership, and technical quality across RCTS Lab projects.",
      badge: "KHUB Honors"
    },
    {
      title: "Rank 1552 in TCS CodeVita Season 13",
      description: "Secured top national rank among thousands of engineering competitive programmers across India.",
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
      title: "Junior Developer Internship Experience (8 Months)",
      issuer: "KHUB, under RCTS Lab, IIIT Hyderabad",
      details: "Certified 8 months of professional software engineering and real-time application development."
    }
  ]
};
