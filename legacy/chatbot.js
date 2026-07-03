// woojimin — Mini chatbot FAQ về WooJiMin

const WOOJIMIN_KB = {
  name: 'WooJiMin',
  school: 'Mokwon University',
  location: 'Daejeon, Hàn Quốc',
  major: 'Khoa học Máy tính & Tiếng Anh',
  objective: 'Full-stack Developer kết hợp AI & Content Creation',
  email: 'your.email@example.com',
  github: 'github.com/yourusername',
  linkedin: 'linkedin.com/in/yourprofile',
  skills: 'Python, JavaScript, React, Node.js, Git, Docker',
  aiSkills: 'Prompt Engineering, LLM workflows, ChatGPT, Cursor, Claude',
  projects: 'Portfolio Website, AI Study Assistant, Campus Event Tracker',
  hobbies: 'Nhiếp ảnh, video ngắn, content creation',
};

const FAQ_RULES = [
  {
    patterns: [/^(xin chào|chào|hello|hi|hey|yo)\b/i, /bạn là ai|who are you|what is woojimin/i],
    reply: () =>
      `Xin chào! Mình là **woojimin** 🤖 — trợ lý mini của ${WOOJIMIN_KB.name}. Mình có thể trả lời các câu hỏi đơn giản về ${WOOJIMIN_KB.name}: học vấn, kỹ năng, dự án, kinh nghiệm, liên hệ... Bạn muốn biết gì?`,
  },
  {
    patterns: [/tên|tên gì|name/i, /woojimin là ai|woo ji min/i],
    reply: () =>
      `${WOOJIMIN_KB.name} là du học sinh tại **${WOOJIMIN_KB.school}** (${WOOJIMIN_KB.location}), học ngành **${WOOJIMIN_KB.major}**. Định hướng trở thành ${WOOJIMIN_KB.objective}.`,
  },
  {
    patterns: [/học|trường|university|mokwon|đại học|education/i],
    reply: () =>
      `${WOOJIMIN_KB.name} đang học tại **${WOOJIMIN_KB.school}**, ${WOOJIMIN_KB.location}.\n\n📚 Ngành: ${WOOJIMIN_KB.major}\n📅 Từ 2023 — hiện tại\n🎯 Tham gia CLB Lập trình, hackathon`,
  },
  {
    patterns: [/ngành|major|chuyên ngành|cs|computer science|tiếng anh|english/i],
    reply: () =>
      `Ngành học: **${WOOJIMIN_KB.major}** — kết hợp nền tảng kỹ thuật lập trình với kỹ năng giao tiếp tiếng Anh trong môi trường quốc tế.`,
  },
  {
    patterns: [/kỹ năng|skill|tech|lập trình|programming|biết gì|stack/i],
    reply: () =>
      `**Technical Skills:**\n${WOOJIMIN_KB.skills}\n\n**AI Skills:**\n${WOOJIMIN_KB.aiSkills}`,
  },
  {
    patterns: [/ai|trí tuệ nhân tạo|llm|chatgpt|cursor|prompt/i],
    reply: () =>
      `${WOOJIMIN_KB.name} có kinh nghiệm với AI:\n\n• ${WOOJIMIN_KB.aiSkills}\n• Ứng dụng: code generation, automation, content creation, phân tích dữ liệu`,
  },
  {
    patterns: [/dự án|project|làm gì|portfolio/i],
    reply: () =>
      `**Dự án nổi bật:**\n\n1. **Portfolio Website** — HTML/CSS/JS, responsive, dark mode\n2. **AI Study Assistant** — Flask + LLM, hỗ trợ học tập\n3. **Campus Event Tracker** — Web app sự kiện Mokwon\n\n👉 Cuộn xuống mục Projects trên website để xem chi tiết!`,
  },
  {
    patterns: [/kinh nghiệm|experience|làm việc|intern|freelance|việc làm/i],
    reply: () =>
      `**Kinh nghiệm:**\n\n• Freelance Web Developer (2025 — nay)\n• Teaching Assistant — Programming Lab tại Mokwon (2024 — 2025)\n• Content Creator Intern (2024)`,
  },
  {
    patterns: [/ảnh|photo|video|content|sáng tạo|creative|instagram/i],
    reply: () =>
      `${WOOJIMIN_KB.name} còn đam mê **${WOOJIMIN_KB.hobbies}** — portrait, lifestyle, campus vlog. Dùng Lightroom, CapCut, Premiere Pro. Xem mục Creative trên website nhé!`,
  },
  {
    patterns: [/mục tiêu|định hướng|career|objective|tương lai|muốn làm/i],
    reply: () =>
      `Mục tiêu: trở thành **${WOOJIMIN_KB.objective}**. Đang tìm cơ hội thực tập và collaboration!`,
  },
  {
    patterns: [/liên hệ|contact|email|github|linkedin|nhắn|kết nối/i],
    reply: () =>
      `**Liên hệ ${WOOJIMIN_KB.name}:**\n\n✉️ ${WOOJIMIN_KB.email}\n💼 ${WOOJIMIN_KB.linkedin}\n💻 ${WOOJIMIN_KB.github}\n\nHoặc dùng form ở mục Contact trên website!`,
  },
  {
    patterns: [/chứng chỉ|certification|toeic|ielts|topik/i],
    reply: () =>
      `${WOOJIMIN_KB.name} có các chứng chỉ: TOEIC/IELTS/TOPIK, Google IT Support, AWS Cloud (cập nhật trong mục Education).`,
  },
  {
    patterns: [/du học|hàn quốc|korea|daejeon|ở đâu|where/i],
    reply: () =>
      `${WOOJIMIN_KB.name} đang du học tại **${WOOJIMIN_KB.location}**, học tại ${WOOJIMIN_KB.school}.`,
  },
  {
    patterns: [/cảm ơn|thank|thanks|tks/i],
    reply: () => `Không có gì! Chúc bạn một ngày tốt lành 😊`,
  },
  {
    patterns: [/tạm biệt|bye|goodbye|see you/i],
    reply: () => `Tạm biệt! Hẹn gặp lại — cứ hỏi woojimin bất cứ lúc nào nhé 👋`,
  },
  {
    patterns: [/giúp|help|hỏi gì|làm được gì|commands/i],
    reply: () =>
      `Mình trả lời được các câu hỏi về:\n\n• Giới thiệu bản thân\n• Học vấn & Mokwon University\n• Kỹ năng kỹ thuật & AI\n• Dự án & kinh nghiệm\n• Nhiếp ảnh & content\n• Liên hệ\n\nThử hỏi: "Bạn học ở đâu?" hoặc bấm gợi ý bên dưới!`,
  },
];

const QUICK_REPLIES = [
  'Bạn là ai?',
  'Học ở đâu?',
  'Kỹ năng?',
  'Dự án?',
  'Liên hệ?',
];

const FALLBACK =
  'Hmm, mình chưa hiểu câu này 🤔 Thử hỏi về: học vấn, kỹ năng, dự án, kinh nghiệm, hoặc liên hệ. Gõ "giúp" để xem danh sách câu hỏi nhé!';

function normalize(text) {
  return text.trim().toLowerCase().replace(/\s+/g, ' ');
}

function findAnswer(input) {
  const q = normalize(input);
  if (!q) return null;

  for (const rule of FAQ_RULES) {
    if (rule.patterns.some(p => p.test(q))) {
      return rule.reply();
    }
  }
  return FALLBACK;
}

function formatMessage(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br>');
}

function initChatbot() {
  const toggle = document.getElementById('chatToggle');
  const panel = document.getElementById('chatPanel');
  const closeBtn = document.getElementById('chatClose');
  const messages = document.getElementById('chatMessages');
  const form = document.getElementById('chatForm');
  const input = document.getElementById('chatInput');
  const quickReplies = document.getElementById('chatQuickReplies');

  if (!toggle || !panel) return;

  let greeted = false;

  function openChat() {
    panel.classList.add('open');
    toggle.classList.add('hidden');
    input.focus();

    if (!greeted) {
      greeted = true;
      addBotMessage(
        `Chào bạn! Mình là **woojimin** — AI mini của WooJiMin. Hỏi mình bất cứ điều gì về WooJiMin nhé!`
      );
    }
  }

  function closeChat() {
    panel.classList.remove('open');
    toggle.classList.remove('hidden');
  }

  function addMessage(text, type) {
    const el = document.createElement('div');
    el.className = `chatbot__msg chatbot__msg--${type}`;
    el.innerHTML = type === 'bot' ? formatMessage(text) : escapeHtml(text);
    messages.appendChild(el);
    messages.scrollTop = messages.scrollHeight;
  }

  function addBotMessage(text) {
    addMessage(text, 'bot');
  }

  function addUserMessage(text) {
    addMessage(text, 'user');
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  function handleUserInput(text) {
    const trimmed = text.trim();
    if (!trimmed) return;

    addUserMessage(trimmed);
    input.value = '';

    setTimeout(() => {
      const typing = document.createElement('div');
      typing.className = 'chatbot__msg chatbot__msg--bot chatbot__msg--typing';
      typing.textContent = '...';
      messages.appendChild(typing);
      messages.scrollTop = messages.scrollHeight;

      setTimeout(() => {
        typing.remove();
        addBotMessage(findAnswer(trimmed));
      }, 400 + Math.random() * 300);
    }, 200);
  }

  toggle.addEventListener('click', openChat);
  closeBtn.addEventListener('click', closeChat);

  form.addEventListener('submit', e => {
    e.preventDefault();
    handleUserInput(input.value);
  });

  QUICK_REPLIES.forEach(label => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'chatbot__quick';
    btn.textContent = label;
    btn.addEventListener('click', () => {
      if (!panel.classList.contains('open')) openChat();
      handleUserInput(label);
    });
    quickReplies.appendChild(btn);
  });
}

document.addEventListener('DOMContentLoaded', initChatbot);
