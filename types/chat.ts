import type { UIMessage } from "ai";

export type ChatRole = "user" | "assistant" | "system";

export type PortfolioActionType =
  | "navigate_projects"
  | "navigate_contact"
  | "navigate_gallery"
  | "navigate_education"
  | "navigate_about"
  | "open_github"
  | "open_facebook"
  | "open_linkedin"
  | "open_email"
  | "download_cv"
  | "open_phone"
  | "open_instagram";

export interface PortfolioAction {
  type: PortfolioActionType;
  label: string;
  payload?: string;
}

export interface ChatMessageMeta {
  timestamp: number;
  sources?: string[];
  estimatedMs?: number;
}

export interface StoredMessage {
  id: string;
  role: ChatRole;
  content: string;
  meta?: ChatMessageMeta;
  actions?: PortfolioAction[];
}

export interface SuggestedQuestion {
  id: string;
  label: string;
  prompt: string;
  action?: PortfolioActionType;
}

export interface ConversationSession {
  id: string;
  title: string;
  updatedAt: number;
  messages: UIMessage[];
}
