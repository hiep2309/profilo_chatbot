"use client";

import type { PortfolioToolName } from "@/lib/tools/portfolio-tools";
import {
  type PortfolioSection,
  type SiteActionResult,
  openGitHub,
  openInstagramPopup,
  openLinkedIn,
  openContactPopup,
  openPhonePopup,
  downloadCV,
  scrollToProjects,
  scrollToGallery,
  scrollToAbout,
  scrollToContact,
  scrollToSkills,
  scrollToSection,
  openFacebook,
  sendEmail,
} from "@/lib/tools/actions/site-actions";

/**
 * Execute a client-side portfolio tool by name.
 * Thin dispatcher over reusable site actions.
 */
export async function executeClientTool(
  toolName: PortfolioToolName,
  input: Record<string, unknown> = {}
): Promise<SiteActionResult> {
  switch (toolName) {
    case "open_github":
      return openGitHub();
    case "open_instagram":
    case "open_instagram_modal":
      return openInstagramPopup();
    case "open_linkedin":
      return openLinkedIn();
    case "open_contact_popup":
    case "open_contact_modal":
      return openContactPopup();
    case "open_phone_popup":
    case "open_phone_modal":
      return openPhonePopup();
    case "download_cv":
      return downloadCV();
    case "scroll_to_projects":
      return scrollToProjects();
    case "scroll_to_gallery":
      return scrollToGallery();
    case "scroll_to_about":
      return scrollToAbout();
    case "scroll_to_contact":
      return scrollToContact();
    case "scroll_to_skills":
      return scrollToSkills();
    case "navigate_to_section": {
      const section = input.section as PortfolioSection | undefined;
      if (!section) {
        return {
          success: false,
          message: "Missing section",
          action: "navigate_to_section",
        };
      }
      return scrollToSection(section);
    }
    case "open_facebook":
      return openFacebook();
    case "send_email":
      return sendEmail();
    default:
      return {
        success: false,
        message: `Unknown client tool: ${toolName}`,
        action: String(toolName),
      };
  }
}
