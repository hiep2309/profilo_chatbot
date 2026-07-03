import { z } from "zod";
import { tool } from "ai";
import { searchPortfolio } from "@/lib/rag/retriever";

/** Server-executed: RAG search over portfolio knowledge base */
export const searchPortfolioTool = tool({
  description:
    "Search Hiệp's portfolio knowledge base. Use this when you need specific facts about education, projects, skills, experience, certificates, contact, gallery, or FAQ. Always prefer this over guessing.",
  inputSchema: z.object({
    query: z.string().describe("Search query in the user's language"),
    topK: z.number().min(1).max(10).optional().describe("Number of results, default 5"),
  }),
  execute: async ({ query, topK }) => searchPortfolio(query, topK ?? 5),
});

/** Client-executed tools — no execute function; handled via onToolCall */
export const navigateToSectionTool = tool({
  description: "Scroll the portfolio page to a section",
  inputSchema: z.object({
    section: z.enum([
      "about",
      "skills",
      "projects",
      "experience",
      "education",
      "contact",
      "gallery",
    ]),
  }),
});

export const openContactModalTool = tool({
  description: "Open the contact modal with email and social links",
  inputSchema: z.object({}),
});

export const openInstagramModalTool = tool({
  description: "Open Instagram contact popup",
  inputSchema: z.object({}),
});

export const openPhoneModalTool = tool({
  description: "Open phone contact popup",
  inputSchema: z.object({}),
});

export const downloadCvTool = tool({
  description: "Download Hiệp's CV/resume PDF",
  inputSchema: z.object({}),
});

export const openGithubTool = tool({
  description: "Open GitHub profile in a new tab",
  inputSchema: z.object({}),
});

export const openLinkedinTool = tool({
  description: "Open LinkedIn profile in a new tab",
  inputSchema: z.object({}),
});

export const openFacebookTool = tool({
  description: "Open Facebook profile in a new tab",
  inputSchema: z.object({}),
});

export const sendEmailTool = tool({
  description: "Open email client to contact Hiệp",
  inputSchema: z.object({}),
});

export const portfolioTools = {
  search_portfolio: searchPortfolioTool,
  navigate_to_section: navigateToSectionTool,
  open_contact_modal: openContactModalTool,
  open_instagram_modal: openInstagramModalTool,
  open_phone_modal: openPhoneModalTool,
  download_cv: downloadCvTool,
  open_github: openGithubTool,
  open_linkedin: openLinkedinTool,
  open_facebook: openFacebookTool,
  send_email: sendEmailTool,
} as const;

export type PortfolioToolName = keyof typeof portfolioTools;

export const clientToolNames: PortfolioToolName[] = [
  "navigate_to_section",
  "open_contact_modal",
  "open_instagram_modal",
  "open_phone_modal",
  "download_cv",
  "open_github",
  "open_linkedin",
  "open_facebook",
  "send_email",
];
