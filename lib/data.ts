export const profile = {
  name: "Trần Xuân Hiệp (WooJiMin)",
  school: "Mokwon University",
  location: "Daejeon, Hàn Quốc",
  major: "Khoa học Máy tính & Tiếng Anh",
  objective:
    "Sinh viên Khoa học Máy tính & Tiếng Anh tại Mokwon University, định hướng trở thành Full-stack Developer kết hợp AI & Content Creation.",
  email: "lavahiep@gmail.com",
  github: "https://github.com/hiep2309",
  linkedin: "https://linkedin.com/in/yourprofile",
  facebook: "https://www.facebook.com/GhostDider",
  certifications: {
    ielts: { score: "6.0", year: "2020" },
    toeic: { score: "640", year: "2026" },
  },
};

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#photography", label: "Creative" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export const aboutHighlights = [
  { num: "2", label: "Ngành học" },
  { num: "KR", label: "Du học Hàn Quốc" },
  { num: "AI", label: "Định hướng" },
];

export const technicalSkills = {
  languages: [
    { name: "Python", level: "Proficient" },
    { name: "JavaScript", level: "Proficient" },
    { name: "Java", level: "Intermediate" },
    { name: "C/C++", level: "Intermediate" },
    { name: "SQL", level: "Familiar" },
  ],
  frameworks: [
    { name: "React", level: "Intermediate" },
    { name: "Node.js", level: "Intermediate" },
    { name: "Next.js", level: "Intermediate" },
    { name: "Flask", level: "Familiar" },
    { name: "HTML/CSS", level: "Proficient" },
  ],
  tools: [
    { name: "Git", level: "Proficient" },
    { name: "Vercel", level: "Intermediate" },
    { name: "Docker", level: "Intermediate" },
    { name: "VS Code", level: "Proficient" },
    { name: "Linux", level: "Familiar" },
  ],
};

export const aiSkills = {
  core: ["Prompt Engineering", "LLM Workflows", "AI Automation"],
  tools: ["ChatGPT", "Cursor", "Claude", "GitHub Copilot"],
  useCases: ["Code generation", "Content creation", "Data analysis", "Workflow automation"],
};

export const projects = [
  {
    num: "01",
    visual: "project-card__visual--1",
    image: "/projects/vn-insight.png",
    tags: ["Next.js", "AI", "Vercel"],
    title: "VN Insight — Du lịch Việt Nam",
    description:
      "Nền tảng khám phá du lịch Việt Nam: điểm đến, tour cộng đồng, cẩm nang du lịch, bản đồ GPS, thời tiết thời gian thực. Tích hợp AI Trip Planner và AI Food Explorer.",
    results: [
      "Deploy production trên Vercel, hỗ trợ đa ngôn ngữ (vi/en)",
      "AI ước tính quãng đường, lộ trình từ vị trí người dùng",
      "Tour & bài viết do cộng đồng chia sẻ",
    ],
    demo: "https://vninsight.vercel.app/vi",
    github: "#",
  },
  {
    num: "02",
    visual: "project-card__visual--2",
    image: "/projects/thanh-nga-profilo.png",
    tags: ["Next.js", "React", "Vercel"],
    title: "Thanh Nga Profilo",
    description:
      "Website portfolio cá nhân cho Thanh Nga — thiết kế hiện đại, responsive, tối ưu trải nghiệm người dùng. Deploy production trên Vercel.",
    results: [
      "Giao diện portfolio chuyên nghiệp, mobile-first",
      "Deploy & quản lý trên Vercel",
      "Dự án freelance / cộng tác thực tế",
    ],
    demo: "https://thanhnga-profilo.vercel.app",
    github: "#",
  },
  {
    num: "03",
    visual: "project-card__visual--3",
    image: "/projects/profilo.png",
    tags: ["Next.js", "React", "TypeScript"],
    title: "Trần Xuân Hiệp Portfolio",
    description:
      "Website portfolio cá nhân — responsive, dark mode, scroll animation và chatbot woojimin trả lời FAQ về bản thân.",
    results: ["100% responsive trên mobile/tablet/desktop", "Chatbot AI mini tích hợp sẵn"],
    demo: "#",
    github: "#",
  },
];

export const experiences = [
  {
    date: "2025 — Hiện tại",
    title: "Freelance Web Developer",
    company: "Tự do · Remote",
    items: [
      "Phát triển **VN Insight** — nền tảng du lịch Việt Nam với AI Trip Planner, deploy Vercel",
      "Xây dựng **Thanh Nga Profilo** — website portfolio cá nhân, deploy Vercel",
      "Phát triển landing page và portfolio cho khách hàng cá nhân",
      "Tích hợp AI chatbot vào website sử dụng OpenAI API",
    ],
  },
  {
    date: "2024 — 2025",
    title: "Teaching Assistant — Programming Lab",
    company: "Mokwon University · Daejeon, Korea",
    items: [
      "Hỗ trợ sinh viên năm 1 trong lab C/C++ và Python",
      "Chấm bài và tổ chức buổi review code hàng tuần",
      "Hỗ trợ 30+ sinh viên mỗi học kỳ",
    ],
  },
  {
    date: "2024",
    title: "Content Creator Intern",
    company: "[Tên công ty/CLB] · Remote",
    items: [
      "Sản xuất nội dung ảnh & video ngắn cho social media",
      "Tăng engagement 25% trong 3 tháng",
      "Quản lý lịch đăng bài và phân tích metrics",
    ],
  },
];

export const creativeProjects = [
  { title: "Life in Daejeon", desc: "Series ảnh ghi lại cuộc sống du học tại Mokwon, 50+ ảnh" },
  { title: "Tech Talk Shorts", desc: "Video ngắn giải thích khái niệm CS, 10+ episodes" },
  { title: "Portfolio Shoot", desc: "Chụp portrait chuyên nghiệp cho sinh viên" },
];

export const certifications = [
  {
    name: "TOEIC Listening & Reading",
    org: `ETS · ${profile.certifications.toeic.year} · Score: ${profile.certifications.toeic.score}`,
    link: "#",
  },
  {
    name: "IELTS Academic",
    org: `British Council / IDP · ${profile.certifications.ielts.year} · Band: ${profile.certifications.ielts.score}`,
    link: "#",
  },
];

export const contactLinks = [
  {
    id: "email",
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    id: "facebook",
    label: "Facebook",
    value: "facebook.com/GhostDider",
    href: profile.facebook,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "linkedin.com/in/yourprofile",
    href: profile.linkedin,
  },
  {
    id: "github",
    label: "GitHub",
    value: "github.com/hiep2309",
    href: profile.github,
  },
] as const;
