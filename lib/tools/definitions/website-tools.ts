import { z } from "zod";
import { tool } from "ai";

/**
 * Website control tools for AI function calling.
 * Descriptions are written so the model auto-invokes them when the user intent matches.
 * Client-executed (no server execute) — handled in useChat onToolCall.
 */

const emptyInput = z.object({});

export const openGithubTool = tool({
  description:
    "Open Hiệp's GitHub profile in a new browser tab. Call automatically when the user asks to open/see/visit GitHub, source code, or repositories.",
  inputSchema: emptyInput,
});

export const openInstagramTool = tool({
  description:
    "Open Instagram (popup or profile). Call automatically when the user asks for Instagram, IG, or social photos.",
  inputSchema: emptyInput,
});

export const openLinkedinTool = tool({
  description:
    "Open Hiệp's LinkedIn profile (or contact popup if LinkedIn is unavailable). Call automatically when the user asks for LinkedIn or professional network.",
  inputSchema: emptyInput,
});

export const openContactPopupTool = tool({
  description:
    "Open the contact popup with email and social links. Call automatically when the user wants to contact Hiệp, see contact options, or get in touch.",
  inputSchema: emptyInput,
});

export const openPhonePopupTool = tool({
  description:
    "Open the phone contact popup. Call automatically when the user asks for a phone number or to call Hiệp.",
  inputSchema: emptyInput,
});

export const downloadCvTool = tool({
  description:
    "Download Hiệp's CV/resume PDF. Call automatically when the user asks to download, get, or save the CV/resume.",
  inputSchema: emptyInput,
});

export const scrollToProjectsTool = tool({
  description:
    "Scroll the portfolio page to the Projects section. Call automatically when the user asks to see/show/go to projects, work, or portfolio pieces.",
  inputSchema: emptyInput,
});

export const scrollToGalleryTool = tool({
  description:
    "Scroll the portfolio page to the Gallery / Photography section. Call automatically when the user asks about photos, gallery, creative work, or photography.",
  inputSchema: emptyInput,
});

export const scrollToAboutTool = tool({
  description:
    "Scroll the portfolio page to the About section. Call automatically when the user asks to go to About, bio, or introduction on the page.",
  inputSchema: emptyInput,
});

export const scrollToContactTool = tool({
  description:
    "Scroll the portfolio page to the Contact section. Call automatically when the user asks to go to the contact section on the page (not the popup).",
  inputSchema: emptyInput,
});

export const scrollToSkillsTool = tool({
  description:
    "Scroll the portfolio page to the Skills section. Call automatically when the user asks to see skills, tech stack, or technologies on the page.",
  inputSchema: emptyInput,
});

/** Optional extras kept for broader control */
export const openFacebookTool = tool({
  description:
    "Open Hiệp's Facebook profile in a new tab. Call when the user asks for Facebook.",
  inputSchema: emptyInput,
});

export const sendEmailTool = tool({
  description:
    "Open the user's email client to email Hiệp. Call when the user wants to send an email.",
  inputSchema: emptyInput,
});

export const navigateToSectionTool = tool({
  description:
    "Scroll to any portfolio section. Prefer the dedicated scroll_to_* tools when the section is known.",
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
