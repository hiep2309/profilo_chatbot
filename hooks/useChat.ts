"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, lastAssistantMessageIsCompleteWithToolCalls } from "ai";
import { useCallback, useEffect, useMemo } from "react";
import { executeClientTool } from "@/lib/tools/client-executor";
import { clientToolNames, type PortfolioToolName } from "@/lib/tools/portfolio-tools";
import { useConversationStore, useConversationHydrated } from "@/hooks/useChatStore";
import { getCompanionContext } from "@/hooks/useCompanionStore";
import type { SuggestedQuestion } from "@/types/chat";

export const SUGGESTED_QUESTIONS: SuggestedQuestion[] = [
  { id: "about", label: "Tell me about yourself", prompt: "Tell me about yourself" },
  { id: "tech", label: "What technologies do you use?", prompt: "What technologies and skills do you use?" },
  { id: "projects", label: "Show your projects", prompt: "Show me your projects with links" },
  { id: "education", label: "What is your education?", prompt: "What is your education background?" },
  { id: "certs", label: "What certificates do you have?", prompt: "What certificates and English scores do you have?" },
  { id: "cv", label: "Download your CV", prompt: "Please download your CV for me" },
  { id: "github", label: "Open GitHub", prompt: "Open your GitHub profile" },
  { id: "contact", label: "Contact you", prompt: "How can I contact you? Open contact options" },
  { id: "gallery", label: "Show photo gallery", prompt: "Tell me about your photography and creative work" },
];

export function usePortfolioChat() {
  const hydrated = useConversationHydrated();
  const {
    persistedMessages,
    sessions,
    activeSessionId,
    setPersistedMessages,
    archiveAndClear,
    loadSession,
    chatId,
  } = useConversationStore();

  useEffect(() => {
    const markHydrated = () => useConversationStore.getState().setHasHydrated(true);
    if (useConversationStore.persist.hasHydrated()) markHydrated();
    return useConversationStore.persist.onFinishHydration(markHydrated);
  }, []);

  const transport = useMemo(
    () =>
      new DefaultChatTransport({
        api: "/api/chat",
        body: () => ({ companion: getCompanionContext() }),
      }),
    []
  );

  const {
    messages,
    sendMessage,
    regenerate,
    setMessages,
    addToolOutput,
    status,
    error,
  } = useChat({
    id: chatId,
    messages: hydrated ? persistedMessages : [],
    transport,
    sendAutomaticallyWhen: lastAssistantMessageIsCompleteWithToolCalls,
    onFinish: ({ messages: finished }) => {
      setPersistedMessages(finished);
    },
    onToolCall({ toolCall }) {
      const name = toolCall.toolName as PortfolioToolName;
      if (!clientToolNames.includes(name)) return;

      void executeClientTool(name, toolCall.input as Record<string, unknown>).then(
        (result) => {
          addToolOutput({
            tool: name,
            toolCallId: toolCall.toolCallId,
            output: result,
          });
        }
      );
    },
  });

  // Sync hydrated store → chat when localStorage loads
  useEffect(() => {
    if (!hydrated) return;
    if (persistedMessages.length > 0 && messages.length === 0) {
      setMessages(persistedMessages);
    }
  }, [hydrated, persistedMessages, messages.length, setMessages]);

  // Persist while idle (covers edge cases outside onFinish)
  useEffect(() => {
    if (status === "ready" && messages.length > 0) {
      setPersistedMessages(messages);
    }
  }, [messages, status, setPersistedMessages]);

  const send = useCallback(
    async (text: string) => {
      await sendMessage({ text });
    },
    [sendMessage]
  );

  const clear = useCallback(() => {
    archiveAndClear(messages);
    setMessages([]);
  }, [archiveAndClear, messages, setMessages]);

  const openSession = useCallback(
    (sessionId: string) => {
      const loaded = loadSession(sessionId);
      if (loaded) setMessages(loaded);
    },
    [loadSession, setMessages]
  );

  return {
    messages,
    sessions,
    activeSessionId,
    send,
    regenerate,
    clear,
    openSession,
    isLoading: status === "streaming" || status === "submitted",
    isStreaming: status === "streaming",
    error,
    status,
    hydrated,
  };
}
