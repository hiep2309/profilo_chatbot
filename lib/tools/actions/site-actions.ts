/**
 * Reusable website control actions.
 * Used by AI function calling and can be called from UI buttons too.
 */

import contact from "@/data/contact.json";
import about from "@/data/about.json";
import { downloadCv as triggerCvDownload } from "@/components/AIChat/PortfolioModals";
import { useModalStore } from "@/hooks/useChatStore";
import { useMemoryStore } from "@/hooks/useMemoryStore";
import { normalizePageId, type PortfolioPageId } from "@/lib/memory";

export type SiteActionResult = {
  success: boolean;
  message: string;
  action: string;
};

export type PortfolioSection =
  | "about"
  | "skills"
  | "projects"
  | "experience"
  | "education"
  | "contact"
  | "gallery";

const SECTION_SELECTOR: Record<PortfolioSection, string> = {
  about: "#about",
  skills: "#skills",
  projects: "#projects",
  experience: "#experience",
  education: "#education",
  contact: "#contact",
  gallery: "#photography",
};

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof document !== "undefined";
}

function rememberPage(section: PortfolioSection) {
  const page = normalizePageId(section) as PortfolioPageId;
  useMemoryStore.getState().setCurrentPage(page);
}

/** Smooth-scroll to a portfolio section */
export function scrollToSection(section: PortfolioSection): SiteActionResult {
  if (!isBrowser()) {
    return { success: false, message: "Scroll requires the browser", action: "scroll_to_section" };
  }

  const selector = SECTION_SELECTOR[section];
  const el = document.querySelector(selector);
  if (!el) {
    return {
      success: false,
      message: `Section not found: ${section}`,
      action: `scroll_to_${section}`,
    };
  }

  el.scrollIntoView({ behavior: "smooth", block: "start" });
  window.history.replaceState(null, "", selector === "#photography" ? "#photography" : selector);
  rememberPage(section);

  return {
    success: true,
    message: `Scrolled to ${section}`,
    action: `scroll_to_${section}`,
  };
}

export const scrollToAbout = () => scrollToSection("about");
export const scrollToSkills = () => scrollToSection("skills");
export const scrollToProjects = () => scrollToSection("projects");
export const scrollToGallery = () => scrollToSection("gallery");
export const scrollToContact = () => scrollToSection("contact");
export const scrollToExperience = () => scrollToSection("experience");
export const scrollToEducation = () => scrollToSection("education");

function openExternalUrl(url: string | null | undefined, label: string): SiteActionResult {
  if (!isBrowser()) {
    return { success: false, message: "Open URL requires the browser", action: `open_${label}` };
  }
  if (!url || !url.startsWith("http")) {
    return {
      success: false,
      message: `${label} URL is not available in the portfolio`,
      action: `open_${label}`,
    };
  }
  window.open(url, "_blank", "noopener,noreferrer");
  return { success: true, message: `Opened ${label}`, action: `open_${label}` };
}

export function openGitHub(): SiteActionResult {
  return openExternalUrl(contact.github, "github");
}

export function openLinkedIn(): SiteActionResult {
  const url = contact.linkedin;
  if (!url || url.includes("yourprofile")) {
    // Fallback: show contact popup so the user can still reach Hiệp
    const modal = openContactPopup();
    return {
      success: modal.success,
      message: modal.success
        ? "LinkedIn URL is not configured yet — opened contact popup instead"
        : "LinkedIn URL is not configured",
      action: "open_linkedin",
    };
  }
  return openExternalUrl(url, "linkedin");
}

export function openFacebook(): SiteActionResult {
  return openExternalUrl(contact.facebook, "facebook");
}

export function openContactPopup(): SiteActionResult {
  if (!isBrowser()) {
    return { success: false, message: "Modal requires the browser", action: "open_contact_popup" };
  }
  useModalStore.getState().openModal("contact");
  return { success: true, message: "Opened contact popup", action: "open_contact_popup" };
}

export function openInstagramPopup(): SiteActionResult {
  if (!isBrowser()) {
    return { success: false, message: "Modal requires the browser", action: "open_instagram" };
  }
  // Prefer external Instagram if configured; otherwise show popup
  if (contact.instagram && String(contact.instagram).startsWith("http")) {
    return openExternalUrl(contact.instagram, "instagram");
  }
  useModalStore.getState().openModal("instagram");
  return { success: true, message: "Opened Instagram popup", action: "open_instagram" };
}

export function openPhonePopup(): SiteActionResult {
  if (!isBrowser()) {
    return { success: false, message: "Modal requires the browser", action: "open_phone_popup" };
  }
  useModalStore.getState().openModal("phone");
  return { success: true, message: "Opened phone popup", action: "open_phone_popup" };
}

export function downloadCV(): SiteActionResult {
  if (!isBrowser()) {
    return { success: false, message: "Download requires the browser", action: "download_cv" };
  }
  triggerCvDownload();
  return {
    success: true,
    message: `Started CV download (${about.cvUrl})`,
    action: "download_cv",
  };
}

export function sendEmail(): SiteActionResult {
  if (!isBrowser()) {
    return { success: false, message: "Email requires the browser", action: "send_email" };
  }
  window.open(`mailto:${contact.email}`, "_self");
  return {
    success: true,
    message: `Opened email to ${contact.email}`,
    action: "send_email",
  };
}

/** Registry of reusable actions — UI or AI can call by name */
export const siteActions = {
  open_github: openGitHub,
  open_instagram: openInstagramPopup,
  open_linkedin: openLinkedIn,
  open_contact_popup: openContactPopup,
  open_phone_popup: openPhonePopup,
  download_cv: downloadCV,
  scroll_to_projects: scrollToProjects,
  scroll_to_gallery: scrollToGallery,
  scroll_to_about: scrollToAbout,
  scroll_to_contact: scrollToContact,
  scroll_to_skills: scrollToSkills,
  scroll_to_experience: scrollToExperience,
  scroll_to_education: scrollToEducation,
  open_facebook: openFacebook,
  send_email: sendEmail,
  scroll_to_section: scrollToSection,
} as const;

export type SiteActionName = keyof typeof siteActions;
