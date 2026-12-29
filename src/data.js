export const PERSONAL_INFO = {
  name: "Kumpatla Charan Teja",
  monogram: "CT",
  roleTitle: "AI Engineer | Full-Stack Developer",
  intro:
    "I build intelligent applications and scalable software experiences by combining AI engineering, full-stack development, and practical problem-solving.",
  location: "Andhra Pradesh, India",
  email: "charannaidukumpatla104@gmail.com",
  phone: "+91 9182242104",
  githubUrl: "https://github.com/charannaidukumpatla",
  linkedinUrl: "https://linkedin.com/in/charannaidukumpatla",
  resumePath: "/assets/Charan_Teja_Resume.pdf",
  profileImg: "/assets/profile.jpg",
};

export const ABOUT_CONTENT = {
  paragraphs: [
    "I am a final-year B.Tech student specializing in Computer Science and Artificial Intelligence at KIET, affiliated with JNTUK.",
    "I have practical experience in full-stack application development, backend engineering, API integration, and AI-powered application development through my work with KHUB / RCTS Lab at IIIT Hyderabad.",
    "I enjoy building real-world applications, exploring emerging AI technologies, collaborating with development teams, and transforming ideas into working software.",
  ],
  highlights: [
    {
      label: "Academic Standing",
      value: "7.79 / 10",
      detail: "B.Tech CSE (AI) · KIET (JNTUK)",
    },
    {
      label: "Team Leadership",
      value: "8 Members",
      detail: "Leading student developers at KHUB",
    },
    {
      label: "Engineering Projects",
      value: "3 Core Builds",
      detail: "AI Tutoring, Campus Platform & CV",
    },
  ],
};

export const EXPERIENCES = [
  {
    id: "khub-lead",
    role: "Team Lead",
    organization: "KHUB / RCTS Lab, IIIT Hyderabad",
    period: "August 2026 – Present",
    current: true,
    summary: "Leading an 8-member student engineering team across planning, technical discussions, and delivery.",
    points: [
      "Leading a development team of 8 members.",
      "Coordinating tasks and project planning.",
      "Facilitating technical discussions.",
      "Supporting team collaboration and execution.",
    ],
  },
  {
    id: "khub-junior-dev",
    role: "Junior Developer",
    organization: "KHUB / RCTS Lab, IIIT Hyderabad",
    period: "August 2025 – April 2026",
    current: false,
    summary: "Contributed to ProxMeet frontend architecture, API integration, and iterative debugging.",
    points: [
      "Contributed to the development of ProxMeet.",
      "Worked on frontend development and API integration.",
      "Participated in debugging and testing.",
      "Collaborated with the development team.",
    ],
  },
  {
    id: "rcts-winter-intern",
    role: "Winter Intern",
    organization: "RCTS Lab",
    period: "December 2024 – January 2025",
    current: false,
    summary: "Hands-on software development, testing, and debugging under RCTS Lab mentorship.",
    points: [
      "Participated in software development activities.",
      "Worked on testing, debugging, and development tasks.",
    ],
  },
];

export const SKILL_CATEGORIES = [
  {
    id: "programming",
    category: "Programming",
    accent: "#3B82F6",
    summary: "Core languages for backend logic, web applications, and relational queries.",
    skills: [
      { name: "Python", status: "Applied", context: "FastAPI backends, OpenCV pipelines & AI workflows" },
      { name: "JavaScript", status: "Applied", context: "Interactive React frontends & Node.js services" },
      { name: "SQL", status: "Applied", context: "Relational schema design & MySQL querying" },
    ],
  },
  {
    id: "frontend",
    category: "Frontend",
    accent: "#06B6D4",
    summary: "Component-driven interfaces with responsive layouts and modern CSS systems.",
    skills: [
      { name: "React.js", status: "Applied", context: "SPAs, chat interfaces & collaborative web apps" },
      { name: "HTML", status: "Applied", context: "Semantic, accessible document structure" },
      { name: "CSS", status: "Applied", context: "Responsive layouts, transitions & custom styling" },
      { name: "Tailwind CSS", status: "Applied", context: "Utility-first design systems & rapid UI" },
    ],
  },
  {
    id: "backend",
    category: "Backend",
    accent: "#6366F1",
    summary: "RESTful services, real-time endpoints, and AI inference APIs.",
    skills: [
      { name: "Node.js", status: "Applied", context: "Event-driven server runtime for web apps" },
      { name: "Express.js", status: "Applied", context: "Middleware, routing & JWT-secured APIs" },
      { name: "FastAPI", status: "Applied", context: "High-performance Python APIs for AI systems" },
      { name: "REST APIs", status: "Applied", context: "Client-server integration & structured endpoints" },
    ],
  },
  {
    id: "databases",
    category: "Databases",
    accent: "#8B5CF6",
    summary: "Document and relational persistence for full-stack applications.",
    skills: [
      { name: "MongoDB", status: "Applied", context: "NoSQL data modeling & MongoDB Atlas integration" },
      { name: "MySQL", status: "Applied", context: "Structured relational tables & SQL queries" },
    ],
  },
  {
    id: "ai-ml",
    category: "AI / Machine Learning",
    accent: "#0EA5E9",
    summary: "Applied AI workflows spanning local LLM serving, RAG concepts, and LoRA dataset prep.",
    skills: [
      { name: "Machine Learning", status: "Applied", context: "Foundational ML modeling & evaluation" },
      { name: "Large Language Models", status: "Applied", context: "Local inference with Qwen2.5-3B-Instruct & Ollama" },
      { name: "Retrieval-Augmented Generation (RAG)", status: "Exploring", context: "Grounded retrieval pipelines for domain Q&A" },
      { name: "LoRA fine-tuning workflow", status: "Applied", context: "Dataset preparation & customization workflow" },
    ],
  },
  {
    id: "tools-infra",
    category: "Tools and Infrastructure",
    accent: "#14B8A6",
    summary: "Version control, containerization, and cloud fundamentals in active exploration.",
    skills: [
      { name: "Git", status: "Applied", context: "Branching, code reviews & collaborative workflows" },
      { name: "GitHub", status: "Applied", context: "Repository management & team coordination" },
      { name: "Docker", status: "Exploring", context: "Containerized environments for reproducible builds" },
      { name: "AWS", status: "Exploring", context: "Currently exploring cloud fundamentals & deployment" },
    ],
  },
];

export const PROJECTS = [
  {
    id: "student-learning-assistant",
    number: "01",
    title: "Student Learning Assistant",
    subtitle: "AI-Powered Local Tutoring & Q&A System",
    tech: ["React", "FastAPI", "Ollama", "Qwen2.5-3B-Instruct", "LoRA fine-tuning"],
    overview:
      "An AI-powered learning assistant designed to support students through intelligent question answering and personalized learning interactions.",
    problem:
      "Students learning programming and core computer science subjects often lack immediate, contextual explanations without relying on paid cloud LLM APIs.",
    architecture:
      "React chat interface communicating with a FastAPI backend, which routes student queries to a locally hosted Qwen2.5-3B-Instruct model served via Ollama.",
    implementation: [
      "Built a responsive React-based chat interface for interactive student Q&A.",
      "Implemented FastAPI endpoints to handle user prompts and stream/return model responses.",
      "Integrated locally hosted Qwen2.5-3B-Instruct inference through Ollama.",
    ],
    contribution:
      "Contributed to application development and LoRA fine-tuning dataset preparation to align responses with educational CS topics.",
    architectureFlow: ["React Chat UI", "FastAPI Backend", "Ollama Runtime", "Qwen2.5-3B (LoRA)"],
    githubUrl: "https://github.com/charannaidukumpatla/Team18_cohort_2026",
  },
  {
    id: "proxmeet",
    number: "02",
    title: "ProxMeet",
    subtitle: "Smart Campus Networking & Peer Learning Platform",
    tech: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
      "Socket.IO",
      "JWT",
    ],
    overview:
      "A Smart Campus Networking and Peer Learning Platform designed to improve student collaboration and campus networking.",
    problem:
      "Campus students need a unified, real-time space to discover peers, collaborate on learning, and communicate seamlessly.",
    architecture:
      "React + Vite + Tailwind CSS frontend paired with a Node.js and Express.js backend, MongoDB Atlas persistence, JWT authentication, and Socket.IO real-time messaging.",
    implementation: [
      "Developed responsive frontend interfaces and reusable UI components with React, Vite, and Tailwind CSS.",
      "Integrated frontend views with Express.js REST APIs, JWT-based authentication flows, and Socket.IO real-time events.",
      "Collaborated with Team 09 at KHUB / RCTS Lab on debugging, testing, and deployment readiness.",
    ],
    contribution:
      "Frontend development, REST API integration, and collaborative debugging/testing as Junior Developer in Team 09.",
    architectureFlow: ["React + Vite UI", "JWT Auth", "Express REST & Socket.IO", "MongoDB Atlas"],
    githubUrl: "https://github.com/charannaidukumpatla/ProxMeet",
  },
  {
    id: "hand-gesture-recognition",
    number: "03",
    title: "Hand Gesture Recognition",
    subtitle: "Computer Vision & Image Processing Pipeline",
    tech: ["Python", "OpenCV"],
    overview:
      "A computer vision project focused on recognizing hand gestures using image processing techniques.",
    problem:
      "Enabling touchless, camera-based recognition of predefined hand gestures using lightweight classical computer vision.",
    architecture:
      "Real-time video frame capture and preprocessing pipeline built in Python with OpenCV to isolate hand contours and classify predefined gestures.",
    implementation: [
      "Captured webcam frames and applied color-space filtering, thresholding, and contour detection in OpenCV.",
      "Mapped extracted hand geometry features to recognize predefined gestures.",
    ],
    contribution:
      "Designed and implemented the Python + OpenCV image processing and gesture recognition workflow.",
    architectureFlow: ["Camera Input", "Frame Preprocessing", "Contour Detection", "Gesture Classification"],
    githubUrl: "https://github.com/charannaidukumpatla/Hand-Gesture-Recognition",
  },
];

export const EDUCATION = {
  institution: "KIET (Kakinada Institute of Engineering and Technology)",
  affiliation: "Affiliated with JNTUK",
  degree: "B.Tech — Computer Science and Engineering (Artificial Intelligence)",
  period: "August 2023 – April 2027",
  cgpa: "7.79 / 10",
};

export const ACHIEVEMENTS = [
  {
    title: "Best Performer of KHUB",
    category: "Leadership & Recognition",
    description:
      "Recognized for consistent technical execution, collaboration, and contributions within KHUB / RCTS Lab.",
  },
  {
    title: "TCS CodeVita Season 13 — Rank 1552",
    category: "Competitive Programming",
    description:
      "Achieved Rank 1552 in TCS CodeVita Season 13 among global competitive programming participants.",
  },
  {
    title: "Cisco Networking Basics",
    category: "Technical Certification",
    description:
      "Completed foundational certification covering computer networking principles, protocols, and architecture.",
  },
];

export const CURRENT_FOCUS = [
  {
    title: "Artificial Intelligence Engineering",
    tag: "Core Focus",
    description: "Designing practical, reliable AI-powered software systems for real-world user workflows.",
  },
  {
    title: "Machine Learning & Deep Learning",
    tag: "Actively Exploring",
    description: "Strengthening mathematical foundations, model evaluation, and applied neural architectures.",
  },
  {
    title: "LLM Application Development",
    tag: "Building",
    description: "Local and API-backed LLM workflows, prompt structuring, and model integration.",
  },
  {
    title: "RAG Systems",
    tag: "Actively Exploring",
    description: "Retrieval-Augmented Generation pipelines for grounded, context-aware question answering.",
  },
  {
    title: "Backend Engineering",
    tag: "Core Focus",
    description: "Scalable REST APIs, authentication, database modeling, and clean service boundaries.",
  },
  {
    title: "Cloud Computing & AWS",
    tag: "Currently Learning",
    description: "Exploring AWS core services, cloud architecture patterns, and hosting workflows.",
  },
  {
    title: "Application Deployment & DevOps",
    tag: "Currently Learning",
    description: "Containerization with Docker, CI/CD pipelines, and production deployment practices.",
  },
];
