// Vercel Serverless Function: /api/chat
// Uses server-side GEMINI_API_KEY if configured; otherwise returns a clean 501
// so the client gracefully falls back to its verified local knowledge engine.

const PORTFOLIO_CONTEXT = `
You are CHARAN_AI, the portfolio assistant for Kumpatla Charan Teja (AI Engineer | Full-Stack Developer).
Only answer using these verified facts. Do not invent metrics, roles, or links.
- Location: Andhra Pradesh, India
- Email: charannaidukumpatla104@gmail.com | Phone: +91 9182242104
- GitHub: https://github.com/Charan4311
- LinkedIn: https://www.linkedin.com/in/charan-teja-kumpatla-350141302/
- Education: B.Tech in Computer Science and Engineering (Artificial Intelligence), Kakinada Institute of Engineering and Technology (KIET), affiliated with JNTUK, 2023-2027, CGPA 7.79/10.
- Experience:
  1. Team Lead — KHUB / RCTS Lab, IIIT Hyderabad (August 2026 - Present): Leading 8 members, task coordination, project planning, technical discussions, team collaboration.
  2. Junior Developer — KHUB / RCTS Lab, IIIT Hyderabad (August 2025 - April 2026): ProxMeet frontend development, REST API integration, debugging, testing.
  3. Winter Intern — RCTS Lab (December 2024 - January 2025): Software development activities, testing, debugging.
- Projects:
  1. Student Learning Assistant (https://github.com/RCTS-K-Hub/Team18_cohort_2026): React, FastAPI, Ollama, Qwen2.5-3B-Instruct, LoRA fine-tuning (contributed to application development and LoRA dataset preparation).
  2. ProxMeet (https://github.com/Charan4311/proxmeet_9 | Live: https://proxmeet9.vercel.app/): React, Vite, Tailwind CSS, Node.js, Express.js, MongoDB Atlas, Socket.IO, JWT.
  3. Hand Gesture Recognition (https://github.com/charannaidukumpatla/Hand-Gesture-Recognition): Python, OpenCV.
- Skills: Python, JavaScript, SQL, React.js, Node.js, Express.js, FastAPI, REST APIs, MongoDB, MySQL, Machine Learning, LLMs, RAG, Git, GitHub, Docker, AWS (currently exploring).
- Achievements: Best Performer of KHUB; TCS CodeVita Season 13 — Rank 1552; Cisco Networking Basics certification.
`.trim();

const rateMap = new Map();

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const ip = (req.headers['x-forwarded-for'] || 'local').toString().split(',')[0].trim();
  const now = Date.now();
  const entry = rateMap.get(ip) || { count: 0, start: now };
  if (now - entry.start > 60_000) {
    entry.count = 0;
    entry.start = now;
  }
  entry.count += 1;
  rateMap.set(ip, entry);
  if (entry.count > 20) {
    return res.status(429).json({ error: 'Too many requests. Please wait a minute.' });
  }

  const { message, history = [] } = req.body || {};
  if (typeof message !== 'string' || !message.trim() || message.length > 600) {
    return res.status(400).json({ error: 'Invalid message payload.' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(501).json({ fallback: true, error: 'GEMINI_API_KEY not configured' });
  }

  try {
    const safeHistory = Array.isArray(history) ? history.slice(-6) : [];
    const contents = [
      { role: 'user', parts: [{ text: PORTFOLIO_CONTEXT }] },
      { role: 'model', parts: [{ text: 'Understood. I will answer strictly using Charan Teja’s verified portfolio information.' }] },
      ...safeHistory
        .filter((m) => m && typeof m.text === 'string' && (m.role === 'user' || m.role === 'assistant'))
        .map((m) => ({
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: m.text.slice(0, 600) }],
        })),
      { role: 'user', parts: [{ text: message.trim() }] },
    ];

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents }),
      }
    );

    if (!response.ok) {
      return res.status(502).json({ fallback: true, error: 'Upstream LLM request failed' });
    }

    const data = await response.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!reply) {
      return res.status(502).json({ fallback: true, error: 'Empty model response' });
    }

    return res.status(200).json({ reply });
  } catch {
    return res.status(500).json({ fallback: true, error: 'Assistant service error' });
  }
}
