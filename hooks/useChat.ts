"use client";

import { useChat } from "@ai-sdk/react";
import {
  DefaultChatTransport,
  lastAssistantMessageIsCompleteWithToolCalls,
} from "ai";
import { useCallback, useEffect, useMemo, useRef } from "react";
import { executeClientTool } from "@/lib/tools/client-executor";
import {
  clientToolNames,
  type PortfolioToolName,
} from "@/lib/tools/portfolio-tools";
import {
  useConversationStore,
  useConversationHydrated,
} from "@/hooks/useChatStore";
import { getCompanionContext } from "@/hooks/useCompanionStore";
import { useMemoryStore } from "@/hooks/useMemoryStore";
import type { SuggestedQuestion } from "@/types/chat";

export const SUGGESTED_QUESTIONS: SuggestedQuestion[] = [
  {
    id: "about",
    label: "Tell me about yourself",
    prompt: "Tell me about yourself",
  },
  {
    id: "tech",
    label: "What technologies do you use?",
    prompt: "What technologies and skills do you use?",
  },
  {
    id: "projects",
    label: "Show your projects",
    prompt: "Show me your projects with links",
  },
  {
    id: "education",
    label: "What is your education?",
    prompt: "What is your education background?",
  },
  {
    id: "certs",
    label: "What certificates do you have?",
    prompt: "What certificates and English scores do you have?",
  },
  {
    id: "cv",
    label: "Download your CV",
    prompt: "Please download your CV for me",
  },
  {
    id: "github",
    label: "Open GitHub",
    prompt: "Open your GitHub profile",
  },
  {
    id: "contact",
    label: "Contact you",
    prompt: "How can I contact you? Open contact options",
  },
  {
    id: "gallery",
    label: "Show photo gallery",
    prompt: "Tell me about your photography and creative work",
  },
];

const PERSIST_DEBOUNCE_MS = 400;

export function usePortfolioChat() {
  const hydrated = useConversationHydrated();
  const persistedMessages = useConversationStore((s) => s.persistedMessages);
  const sessions = useConversationStore((s) => s.sessions);
  const activeSessionId = useConversationStore((s) => s.activeSessionId);
  const chatId = useConversationStore((s) => s.chatId);
  const setPersistedMessages = useConversationStore(
    (s) => s.setPersistedMessages
  );
  const archiveAndClear = useConversationStore((s) => s.archiveAndClear);
  const loadSession = useConversationStore((s) => s.loadSession);
  const syncFromConversation = useMemoryStore((s) => s.syncFromConversation);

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
    stop,
    clearError,
    setMessages,
    addToolOutput,
    status,
    error,
  } = useChat({
    id: chatId,
    messages: hydrated ? persistedMessages : [],
    transport,
    sendAutomaticallyWhen: lastAssistantMessageIsCompleteWithToolCalls,
    // Batch token paints ~30fps for smoother streaming UI
    experimental_throttle: 32,
    onFinish: ({ messages: finished }) => {
      setPersistedMessages(finished);
      useMemoryStore
        .getState()
        .syncFromConversation(
          finished,
          useConversationStore.getState().activeSessionId
        );
    },
    onToolCall({ toolCall }) {
      const name = toolCall.toolName as PortfolioToolName;
      if (!clientToolNames.includes(name)) return;

      void executeClientTool(
        name,
        toolCall.input as Record<string, unknown>
      ).then((result) => {
        addToolOutput({
          tool: name,
          toolCallId: toolCall.toolCallId,
          output: result,
        });
      });
    },
  });

  const messagesRef = useRef(messages);
  messagesRef.current = messages;

  useEffect(() => {
    if (!hydrated) return;
    if (persistedMessages.length > 0 && messages.length === 0) {
      setMessages(persistedMessages);
    }
  }, [hydrated, persistedMessages, messages.length, setMessages]);

  const persistTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (status !== "ready" || messages.length === 0) return;

    if (persistTimerRef.current) clearTimeout(persistTimerRef.current);
    persistTimerRef.current = setTimeout(() => {
      setPersistedMessages(messages);
      syncFromConversation(messages, activeSessionId);
    }, PERSIST_DEBOUNCE_MS);

    return () => {
      if (persistTimerRef.current) clearTimeout(persistTimerRef.current);
    };
  }, [
    messages,
    status,
    setPersistedMessages,
    syncFromConversation,
    activeSessionId,
  ]);

  const send = useCallback(
    async (text: string) => {
      clearError();
      await sendMessage({ text });
    },
    [sendMessage, clearError]
  );

  const stopGeneration = useCallback(() => {
    stop();
  }, [stop]);

  const regenerateLast = useCallback(async () => {
    clearError();
    await regenerate();
  }, [regenerate, clearError]);

  const retry = useCallback(async () => {
    clearError();
    await regenerate();
  }, [regenerate, clearError]);

  const clear = useCallback(() => {
    stop();
    clearError();
    archiveAndClear(messagesRef.current);
    setMessages([]);
  }, [archiveAndClear, setMessages, stop, clearError]);

  const openSession = useCallback(
    (sessionId: string) => {
      stop();
      clearError();
      const loaded = loadSession(sessionId);
      if (loaded) setMessages(loaded);
    },
    [loadSession, setMessages, stop, clearError]
  );

  const isLoading = status === "streaming" || status === "submitted";
  const isStreaming = status === "streaming";
  const isThinking = status === "submitted";
  const hasError = status === "error" || Boolean(error);

  return {
    messages,
    sessions,
    activeSessionId,
    send,
    stop: stopGeneration,
    regenerate: regenerateLast,
    retry,
    clear,
    clearError,
    openSession,
    isLoading,
    isStreaming,
    isThinking,
    hasError,
    error,
    status,
    hydrated,
  };
}
