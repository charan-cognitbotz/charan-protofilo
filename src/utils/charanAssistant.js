import { PERSONAL_INFO, PROJECTS, JOURNEY_ITEMS, SKILLS_LIST } from '../data';

/**
 * Context-aware conversational assistant grounded strictly in Kumpatla Charan Teja's
 * verified portfolio data. Supports natural-language queries and follow-ups without
 * inventing unverified claims or incurring paid client-side API charges.
 */
export function generateCharanResponse(rawInput, history = []) {
  const q = rawInput.toLowerCase().trim();
  const lastAssistant = [...history].reverse().find((m) => m.role === 'assistant');

  // Greeting / identity
  if (/^(hi|hello|hey|who are you|what is charan_ai|introduce)/.test(q)) {
    return (
      `I am CHARAN_AI, the portfolio assistant for ${PERSONAL_INFO.name} — an AI Engineer & Full-Stack Developer.\n\n` +
      `You can ask me about his technical skills, projects (Student Learning Assistant, ProxMeet, Hand Gesture Recognition), experience at KHUB / RCTS Lab (IIIT Hyderabad), education at KIET, achievements, or contact details.`
    );
  }

  // Tech stack / skills
  if (/(skill|stack|tech|language|framework|database|ai|ml|llm|rag|lora|docker|aws|python|react|fastapi|node)/.test(q)) {
    const names = SKILLS_LIST.map((s) => s.name.replace(' (EXPLORING)', '')).join(', ');
    return (
      `Charan Teja's technical stack spans:\n` +
      `• Programming: Python, JavaScript, SQL\n` +
      `• Frontend: React.js, HTML5, CSS3, Tailwind CSS\n` +
      `• Backend: Node.js, Express.js, FastAPI, REST APIs\n` +
      `• Databases: MongoDB, MySQL\n` +
      `• AI / ML: Machine Learning, LLMs, RAG, LoRA fine-tuning workflow\n` +
      `• Tools & Infra: Git, GitHub, Docker, and actively exploring AWS\n\n` +
      `Full list: ${names}.`
    );
  }

  // Specific project: Student Learning Assistant
  if (/(student|learning assistant|tutor|qwen|ollama|team18)/.test(q)) {
    const p = PROJECTS[0];
    return (
      `01 // ${p.title}\n` +
      `${p.description}\n\n` +
      `• Stack: ${p.tech.join(', ')}\n` +
      `• Architecture: ${p.architecture.join(' → ')}\n` +
      `• GitHub: ${p.githubUrl}`
    );
  }

  // Specific project: ProxMeet
  if (/(proxmeet|campus|peer|socket|team 09|demo)/.test(q)) {
    const p = PROJECTS[1];
    return (
      `02 // ${p.title}\n` +
      `${p.description}\n\n` +
      `• Stack: ${p.tech.join(', ')}\n` +
      `• Architecture: ${p.architecture.join(' → ')}\n` +
      `• Live Demo: ${p.demoUrl}\n` +
      `• GitHub: ${p.githubUrl}`
    );
  }

  // Specific project: Hand Gesture Recognition
  if (/(gesture|opencv|computer vision|hand)/.test(q)) {
    const p = PROJECTS[2];
    return (
      `03 // ${p.title}\n` +
      `${p.description}\n\n` +
      `• Stack: ${p.tech.join(', ')}\n` +
      `• Architecture: ${p.architecture.join(' → ')}\n` +
      `• GitHub: ${p.githubUrl}`
    );
  }

  // General projects
  if (/(project|work|build|built|portfolio)/.test(q)) {
    return (
      `Charan Teja has built 3 core engineering projects:\n\n` +
      `01. Student Learning Assistant — React, FastAPI, Ollama, Qwen2.5-3B-Instruct (contributed to app development & LoRA dataset preparation).\n` +
      `02. ProxMeet — Smart Campus Networking & Peer Learning Platform (React, Vite, Tailwind, Node.js, Express, MongoDB Atlas, Socket.IO, JWT) · Live: ${PROJECTS[1].demoUrl}\n` +
      `03. Hand Gesture Recognition — Computer vision pipeline in Python & OpenCV.\n\n` +
      `Ask about any project by name for its architecture and repository link.`
    );
  }

  // Experience / KHUB / RCTS / Internship / Team Lead
  if (/(experience|intern|khub|rcts|iiit|lead|junior|work history|journey)/.test(q)) {
    const expItems = JOURNEY_ITEMS.slice(0, 3)
      .map((e) => `• ${e.title} (${e.badge}) — ${e.description}`)
      .join('\n');
    return `Experience at KHUB / RCTS Lab, IIIT Hyderabad:\n\n${expItems}`;
  }

  // Education / CGPA / KIET
  if (/(education|college|degree|cgpa|gpa|kiet|jntuk|b\.tech|btech|study)/.test(q)) {
    return (
      `Education:\n` +
      `• Degree: B.Tech in Computer Science and Engineering (Artificial Intelligence)\n` +
      `• Institution: Kakinada Institute of Engineering and Technology (KIET), affiliated with JNTUK\n` +
      `• Duration: 2023–2027\n` +
      `• CGPA: 7.79 / 10`
    );
  }

  // Achievements & Certifications
  if (/(achieve|award|honor|codevita|tcs|cisco|certif|rank)/.test(q)) {
    return (
      `Achievements & Certifications:\n` +
      `• Best Performer of KHUB\n` +
      `• TCS CodeVita Season 13 — Rank 1552\n` +
      `• Cisco Networking Basics certification`
    );
  }

  // Availability / Hire / Open to work
  if (/(hire|open|available|job|role|opportunity|recruit)/.test(q)) {
    return (
      `Yes — Kumpatla Charan Teja is open to AI Engineering and Full-Stack Developer opportunities, internships, and collaborative engineering builds.\n\n` +
      `• Email: ${PERSONAL_INFO.email}\n` +
      `• Phone: ${PERSONAL_INFO.phone}\n` +
      `• LinkedIn: ${PERSONAL_INFO.linkedinUrl}`
    );
  }

  // Contact / GitHub / LinkedIn / Resume
  if (/(contact|email|phone|github|linkedin|resume|cv|reach)/.test(q)) {
    return (
      `Verified Links & Contact:\n` +
      `• Email: ${PERSONAL_INFO.email}\n` +
      `• Phone: ${PERSONAL_INFO.phone}\n` +
      `• GitHub: ${PERSONAL_INFO.githubUrl}\n` +
      `• LinkedIn: ${PERSONAL_INFO.linkedinUrl}\n` +
      `• Resume PDF: ${PERSONAL_INFO.resumePath}`
    );
  }

  // Contextual follow-up support
  if (/(more|detail|link|github|tell me more)/.test(q) && lastAssistant) {
    if (lastAssistant.text.includes('Student Learning Assistant')) {
      return `Repository for Student Learning Assistant: ${PROJECTS[0].githubUrl}`;
    }
    if (lastAssistant.text.includes('ProxMeet')) {
      return `ProxMeet Links:\n• Source: ${PROJECTS[1].githubUrl}\n• Live Demo: ${PROJECTS[1].demoUrl}`;
    }
  }

  return (
    `Command received: "${rawInput}".\n\n` +
    `I can provide verified details on Charan Teja's:\n` +
    `• Technical Skills (Python, React, FastAPI, Node.js, LLMs, RAG, Docker, AWS)\n` +
    `• Projects (Student Learning Assistant, ProxMeet, Hand Gesture Recognition)\n` +
    `• Experience (Team Lead & Junior Developer at KHUB / RCTS Lab, IIIT Hyderabad)\n` +
    `• Education (B.Tech CSE-AI at KIET, CGPA 7.79/10) & Achievements\n` +
    `• Contact, GitHub, LinkedIn, and Resume`
  );
}
