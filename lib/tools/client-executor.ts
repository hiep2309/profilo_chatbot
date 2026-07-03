"use client";

import contact from "@/data/contact.json";
import about from "@/data/about.json";
import type { PortfolioToolName } from "@/lib/tools/portfolio-tools";
import { downloadCv } from "@/components/AIChat/PortfolioModals";
import { useModalStore } from "@/hooks/useChatStore";

const SECTION_MAP: Record<string, string> = {
  about: "#about",
  skills: "#skills",
  projects: "#projects",
  experience: "#experience",
  education: "#education",
  contact: "#contact",
  gallery: "#photography",
};

function scrollTo(selector: string) {
  document.querySelector(selector)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function openUrl(url: string, sameTab = false) {
  window.open(url, sameTab ? "_self" : "_blank", "noopener,noreferrer");
}

export async function executeClientTool(
  toolName: PortfolioToolName,
  input: Record<string, unknown>
): Promise<{ success: boolean; message: string }> {
  const { openModal } = useModalStore.getState();

  switch (toolName) {
    case "navigate_to_section": {
      const section = input.section as string;
      const selector = SECTION_MAP[section];
      if (!selector) return { success: false, message: `Unknown section: ${section}` };
      scrollTo(selector);
      return { success: true, message: `Navigated to ${section}` };
    }
    case "open_contact_modal":
      openModal("contact");
      return { success: true, message: "Contact modal opened" };
    case "open_instagram_modal":
      openModal("instagram");
      return { success: true, message: "Instagram modal opened" };
    case "open_phone_modal":
      openModal("phone");
      return { success: true, message: "Phone modal opened" };
    case "download_cv":
      downloadCv();
      return { success: true, message: `CV download started (${about.cvUrl})` };
    case "open_github":
      if (!contact.github || contact.github.includes("yourusername")) {
        return { success: false, message: "GitHub URL not configured in portfolio" };
      }
      openUrl(contact.github);
      return { success: true, message: "Opened GitHub" };
    case "open_linkedin":
      if (!contact.linkedin || contact.linkedin.includes("yourprofile")) {
        return { success: false, message: "LinkedIn URL not configured in portfolio" };
      }
      openUrl(contact.linkedin);
      return { success: true, message: "Opened LinkedIn" };
    case "open_facebook":
      openUrl(contact.facebook);
      return { success: true, message: "Opened Facebook" };
    case "send_email":
      openUrl(`mailto:${contact.email}`, true);
      return { success: true, message: `Opened email to ${contact.email}` };
    default:
      return { success: false, message: `Unknown client tool: ${toolName}` };
  }
}
