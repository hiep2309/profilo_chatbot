import { tool } from "ai";
import { z } from "zod";
import { searchPortfolio } from "@/lib/rag/retriever";
import {
  openGithubTool,
  openInstagramTool,
  openLinkedinTool,
  openContactPopupTool,
  openPhonePopupTool,
  downloadCvTool,
  scrollToProjectsTool,
  scrollToGalleryTool,
  scrollToAboutTool,
  scrollToContactTool,
  scrollToSkillsTool,
  openFacebookTool,
  sendEmailTool,
  navigateToSectionTool,
} from "@/lib/tools/definitions/website-tools";

/** Server-executed: knowledge base search */
export const searchPortfolioTool = tool({
  description:
    "Search Hiệp's portfolio knowledge base (about, skills, projects, education, experience, contact, gallery, faq, blog, certificates). Use when you need specific facts. Never guess.",
  inputSchema: z.object({
    query: z.string().describe("Search query in the user's language"),
    topK: z
      .number()
      .min(1)
      .max(10)
      .optional()
      .describe("Number of results, default 5"),
  }),
  execute: async ({ query, topK }) => searchPortfolio(query, topK ?? 5),
});

/**
 * All tools exposed to the model.
 * Website control tools are client-executed via onToolCall.
 */
export const portfolioTools = {
  search_portfolio: searchPortfolioTool,

  // Required website controls
  open_github: openGithubTool,
  open_instagram: openInstagramTool,
  open_linkedin: openLinkedinTool,
  open_contact_popup: openContactPopupTool,
  open_phone_popup: openPhonePopupTool,
  download_cv: downloadCvTool,
  scroll_to_projects: scrollToProjectsTool,
  scroll_to_gallery: scrollToGalleryTool,
  scroll_to_about: scrollToAboutTool,
  scroll_to_contact: scrollToContactTool,
  scroll_to_skills: scrollToSkillsTool,

  // Extra controls
  open_facebook: openFacebookTool,
  send_email: sendEmailTool,
  navigate_to_section: navigateToSectionTool,

  // Back-compat aliases (same client handlers)
  open_contact_modal: openContactPopupTool,
  open_instagram_modal: openInstagramTool,
  open_phone_modal: openPhonePopupTool,
} as const;

export type PortfolioToolName = keyof typeof portfolioTools;

/** Tools that must run in the browser */
export const clientToolNames: PortfolioToolName[] = [
  "open_github",
  "open_instagram",
  "open_linkedin",
  "open_contact_popup",
  "open_phone_popup",
  "download_cv",
  "scroll_to_projects",
  "scroll_to_gallery",
  "scroll_to_about",
  "scroll_to_contact",
  "scroll_to_skills",
  "open_facebook",
  "send_email",
  "navigate_to_section",
  "open_contact_modal",
  "open_instagram_modal",
  "open_phone_modal",
];

export {
  openGithubTool,
  openInstagramTool,
  openLinkedinTool,
  openContactPopupTool,
  openPhonePopupTool,
  downloadCvTool,
  scrollToProjectsTool,
  scrollToGalleryTool,
  scrollToAboutTool,
  scrollToContactTool,
  scrollToSkillsTool,
};
