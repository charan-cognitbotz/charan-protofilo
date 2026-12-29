import { PERSONAL_INFO, PROJECTS, EXPERIENCES, SKILL_GROUPS, EDUCATION, ACHIEVEMENTS } from '../data';

export function generateCharanResponse(rawInput, history = []) {
  const q = rawInput.toLowerCase().trim();
  const lastAssistant = [...history].reverse().find((m) => m.role === 'assistant');

  if (/^(hi|hello|hey|who are you|what is charan_ai|introduce)/.test(q)) {
    return (
      `I am CHARAN_AI, the portfolio assistant for ${PERSONAL_INFO.name} — ${PERSONAL_INFO.role}.\n\n` +
      `Ask me about his technical skills, projects (Student Learning Assistant, ProxMeet, Hand Gesture Recognition), experience at KHUB / RCTS Lab (IIIT Hyderabad), education at KIET, achievements, or contact details.`
    );
  }

  if (/(skill|stack|tech|language|framework|database|ai|ml|llm|rag|lora|docker|aws|python|react|fastapi|node)/.test(q)) {
    const lines = SKILL_GROUPS.map((g) => `• ${g.group}: ${g.items.join(', ')}`).join('\n');
    return `Charan Teja's technical stack:\n\n${lines}`;
  }

  if (/(student|learning assistant|tutor|qwen|ollama|team18)/.test(q)) {
    const p = PROJECTS[0];
    return (
      `01 — ${p.title}\n${p.overview}\n\n` +
      `• Contribution: ${p.contribution}\n` +
      `• Stack: ${p.tech.join(', ')}\n` +
      `• Architecture: ${p.architectureFlow.join(' → ')}\n` +
      `• GitHub: ${p.githubUrl}`
    );
  }

  if (/(proxmeet|campus|peer|socket|team 09|demo)/.test(q)) {
    const p = PROJECTS[1];
    return (
      `02 — ${p.title}\n${p.overview}\n\n` +
      `• Contribution: ${p.contribution}\n` +
      `• Stack: ${p.tech.join(', ')}\n` +
      `• Architecture: ${p.architectureFlow.join(' → ')}\n` +
      `• Live Demo: ${p.demoUrl}\n` +
      `• GitHub: ${p.githubUrl}`
    );
  }

  if (/(gesture|opencv|computer vision|hand)/.test(q)) {
    const p = PROJECTS[2];
    return (
      `03 — ${p.title}\n${p.overview}\n\n` +
      `• Stack: ${p.tech.join(', ')}\n` +
      `• Architecture: ${p.architectureFlow.join(' → ')}\n` +
      `• GitHub: ${p.githubUrl}`
    );
  }

  if (/(project|work|build|built|portfolio)/.test(q)) {
    return (
      `Charan Teja's 3 featured projects:\n\n` +
      `01. ${PROJECTS[0].title} — ${PROJECTS[0].subtitle}\n` +
      `02. ${PROJECTS[1].title} — ${PROJECTS[1].subtitle} (Live: ${PROJECTS[1].demoUrl})\n` +
      `03. ${PROJECTS[2].title} — ${PROJECTS[2].subtitle}\n\n` +
      `Ask about any project by name for full architecture and links.`
    );
  }

  if (/(experience|intern|khub|rcts|iiit|lead|junior|work history|journey)/.test(q)) {
    const expText = EXPERIENCES.map((e) => `• ${e.role} — ${e.org} (${e.period}): ${e.summary}`).join('\n');
    return `Professional Experience:\n\n${expText}`;
  }

  if (/(education|college|degree|cgpa|gpa|kiet|jntuk|b\.tech|btech|study)/.test(q)) {
    return (
      `Education:\n` +
      `• ${EDUCATION.degree}\n` +
      `• ${EDUCATION.institution} (${EDUCATION.affiliation})\n` +
      `• Duration: ${EDUCATION.period}\n` +
      `• CGPA: ${EDUCATION.cgpa}`
    );
  }

  if (/(achieve|award|honor|codevita|tcs|cisco|certif|rank)/.test(q)) {
    const achText = ACHIEVEMENTS.map((a) => `• ${a.title} (${a.label})`).join('\n');
    return `Achievements & Certifications:\n\n${achText}`;
  }

  if (/(hire|open|available|job|role|opportunity|recruit|contact|email|phone|github|linkedin|resume|cv)/.test(q)) {
    return (
      `Connect with ${PERSONAL_INFO.name}:\n` +
      `• Email: ${PERSONAL_INFO.email}\n` +
      `• Phone: ${PERSONAL_INFO.phone}\n` +
      `• GitHub: ${PERSONAL_INFO.githubUrl}\n` +
      `• LinkedIn: ${PERSONAL_INFO.linkedinUrl}\n` +
      `• Resume: ${PERSONAL_INFO.resumePath}`
    );
  }

  if (/(more|detail|link)/.test(q) && lastAssistant) {
    if (lastAssistant.text.includes('Student Learning Assistant')) {
      return `Repository: ${PROJECTS[0].githubUrl}`;
    }
    if (lastAssistant.text.includes('ProxMeet')) {
      return `• Source: ${PROJECTS[1].githubUrl}\n• Live Demo: ${PROJECTS[1].demoUrl}`;
    }
  }

  return (
    `I can answer questions about Charan Teja's:\n` +
    `• Technical skills (Python, React, FastAPI, Node.js, LLMs, RAG, Docker, AWS)\n` +
    `• Projects (Student Learning Assistant, ProxMeet, Hand Gesture Recognition)\n` +
    `• Experience (Team Lead & Junior Developer at KHUB / RCTS Lab, IIIT Hyderabad)\n` +
    `• Education (KIET, CGPA 7.79/10) & Achievements\n` +
    `• Contact, GitHub, LinkedIn, and Resume`
  );
}
