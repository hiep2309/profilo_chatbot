import type { PortfolioAction, PortfolioActionType } from "@/types/chat";
import contact from "@/data/contact.json";
import about from "@/data/about.json";

const ACTION_PATTERN = /\[\[ACTION:([a-z_]+)\]\]/gi;

export function parseActionsFromContent(content: string): {
  text: string;
  actions: PortfolioAction[];
} {
  const actions: PortfolioAction[] = [];
  let match: RegExpExecArray | null;

  while ((match = ACTION_PATTERN.exec(content)) !== null) {
    const type = match[1] as PortfolioActionType;
    const action = buildAction(type);
    if (action) actions.push(action);
  }

  const text = content.replace(ACTION_PATTERN, "").trim();
  return { text, actions };
}

function buildAction(type: PortfolioActionType): PortfolioAction | null {
  const map: Record<PortfolioActionType, PortfolioAction | null> = {
    navigate_projects: { type, label: "View Projects" },
    navigate_contact: { type, label: "Contact" },
    navigate_gallery: { type, label: "Gallery" },
    navigate_education: { type, label: "Education" },
    navigate_about: { type, label: "About" },
    open_github: contact.github
      ? { type, label: "GitHub", payload: contact.github }
      : null,
    open_facebook: contact.facebook
      ? { type, label: "Facebook", payload: contact.facebook }
      : null,
    open_linkedin: contact.linkedin
      ? { type, label: "LinkedIn", payload: contact.linkedin }
      : null,
    open_email: contact.email
      ? { type, label: "Email", payload: `mailto:${contact.email}` }
      : null,
    download_cv: about.cvUrl
      ? { type, label: "Download CV", payload: about.cvUrl }
      : null,
    open_phone: contact.phone
      ? { type, label: "Call", payload: `tel:${contact.phone}` }
      : null,
    open_instagram: contact.instagram
      ? { type, label: "Instagram", payload: contact.instagram }
      : null,
  };

  return map[type] ?? null;
}

export function executePortfolioAction(type: PortfolioActionType, payload?: string) {
  switch (type) {
    case "navigate_projects":
      scrollTo("#projects");
      break;
    case "navigate_contact":
      scrollTo("#contact");
      break;
    case "navigate_gallery":
      scrollTo("#photography");
      break;
    case "navigate_education":
      scrollTo("#education");
      break;
    case "navigate_about":
      scrollTo("#about");
      break;
    case "download_cv":
      if (payload) window.open(payload, "_blank");
      break;
    case "open_github":
    case "open_facebook":
    case "open_linkedin":
    case "open_email":
    case "open_phone":
    case "open_instagram":
      if (payload) window.open(payload, payload.startsWith("mailto:") || payload.startsWith("tel:") ? "_self" : "_blank");
      break;
  }
}

function scrollTo(selector: string) {
  const el = document.querySelector(selector);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function extractSources(text: string): { body: string; sources: string[] } {
  const sourcesMatch = text.match(/Sources:\s*(.+)$/im);
  if (!sourcesMatch) return { body: text, sources: [] };

  const sources = sourcesMatch[1]
    .split(/[,;]/)
    .map((s) => s.trim())
    .filter(Boolean);

  const body = text.replace(/Sources:\s*.+$/im, "").trim();
  return { body, sources };
}
