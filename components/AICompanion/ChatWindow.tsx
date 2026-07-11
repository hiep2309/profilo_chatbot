"use client";

import { useEffect, useState, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Trash2, Volume2, VolumeX, Hand } from "lucide-react";
import type { UIMessage } from "ai";
import CompanionMessage from "./CompanionMessage";
import ChatSidebar from "./ChatSidebar";
import RobotFace from "./RobotFace";
import VoiceBubble from "./VoiceBubble";
import PortfolioModals from "@/components/AIChat/PortfolioModals";
import {
  ChatShell,
  ChatMessageList,
  ChatEmptyState,
  ChatInputToolbar,
  SuggestedQuestions,
  ThinkingIndicator,
  StreamErrorBanner,
  TypingIndicator,
} from "@/features/companion/components/chat";
import { Badge } from "@/components/ui/badge";
import { usePortfolioChat, SUGGESTED_QUESTIONS } from "@/hooks/useChat";
import { useEmotion } from "@/hooks/useEmotion";
import { useFriendship } from "@/hooks/useFriendship";
import { useRobotMemoryActions } from "@/hooks/useRobotMemory";
import { useCompanionStore } from "@/hooks/useCompanionStore";
import { useLongPress } from "@/hooks/useLongPress";
import { getMessageText } from "@/lib/message-utils";
import { emotionLabels } from "@/components/AICompanion/tokens";
import { chatWindowVariants } from "@/components/AICompanion/Animations";
import { cn } from "@/lib/utils";
import type { SuggestedQuestion } from "@/types/chat";

interface ChatWindowProps {
  onClose: () => void;
  onOpenMenu: () => void;
}

function formatStreamError(error: Error | undefined): string {
  const msg = error?.message?.trim();
  if (!msg) return "Something went wrong. You can retry the last reply.";
  if (/GEMINI_API_KEY|not configured/i.test(msg)) {
    return "Gemini API key is missing. Add GEMINI_API_KEY to .env.local and restart the server.";
  }
  if (/rate limit|too many/i.test(msg)) {
    return "Rate limited. Wait a moment, then retry.";
  }
  if (/timeout|timed out/i.test(msg)) {
    return "The request timed out. Retry to continue.";
  }
  return msg;
}

export default function ChatWindow({ onClose, onOpenMenu }: ChatWindowProps) {
  const [input, setInput] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    setSidebarOpen(mq.matches);
    const onChange = () => setSidebarOpen(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const {
    messages,
    send,
    stop,
    regenerate,
    retry,
    clear,
    openSession,
    sessions,
    activeSessionId,
    isLoading,
    isStreaming,
    isThinking,
    hasError,
    error,
    hydrated,
  } = usePortfolioChat();
  const { emotion, isBlinking, syncFromChat } = useEmotion();
  const { rememberLanguage, extractName } = useRobotMemoryActions();
  const { mood, friendship } = useFriendship();
  const voiceBubble = useCompanionStore((s) => s.voiceBubble);
  const soundMuted = useCompanionStore((s) => s.soundMuted);
  const setSoundMuted = useCompanionStore((s) => s.setSoundMuted);
  const canChat = useCompanionStore((s) => s.canChat);
  const isIgnoring = useCompanionStore((s) => s.isIgnoring);
  const showVoiceBubble = useCompanionStore((s) => s.showVoiceBubble);

  const { handlers: robotHandlers } = useLongPress({
    onLongPress: onOpenMenu,
    threshold: 600,
  });

  useEffect(() => {
    syncFromChat({
      isThinking,
      isStreaming,
      hasMessages: messages.length > 0,
    });
  }, [isThinking, isStreaming, messages.length, syncFromChat]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (isLoading) {
          e.preventDefault();
          stop();
          return;
        }
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, isLoading, stop]);

  const handleSubmit = useCallback(async () => {
    const text = input.trim();
    if (!text || isLoading) return;
    if (!canChat()) {
      showVoiceBubble("I'm still upset...");
      return;
    }
    setInput("");
    rememberLanguage(text);
    extractName(text);
    await send(text);
  }, [
    input,
    isLoading,
    canChat,
    showVoiceBubble,
    rememberLanguage,
    extractName,
    send,
  ]);

  const handleSuggestion = async (q: SuggestedQuestion) => {
    if (isLoading || !canChat()) return;
    await send(q.prompt);
  };

  const lastAssistantId = [...messages]
    .reverse()
    .find((m) => m.role === "assistant")?.id;

  const lastMessageTextLen = useMemo(() => {
    const last = messages[messages.length - 1];
    return last ? getMessageText(last).length : 0;
  }, [messages]);

  const greeting =
    mood === "bestie"
      ? "Hey bestie! What would you like to know about Hiệp?"
      : mood === "cold"
        ? "…What do you need?"
        : "Hi — I'm Hiệp's AI companion. Ask me anything about the portfolio.";

  const scrollKey = `${messages.length}-${lastMessageTextLen}-${isStreaming}-${isThinking}-${hasError}`;
  // Only when waiting before an assistant bubble exists; empty assistant uses CompanionMessage
  const showStandaloneThinking =
    isThinking &&
    (messages.length === 0 || messages[messages.length - 1]?.role === "user");

  return (
    <>
      <PortfolioModals isDark />
      <motion.div
        role="dialog"
        aria-label="Hiệp AI Companion"
        aria-modal="true"
        variants={chatWindowVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className={cn(
          "fixed z-[450] flex overflow-hidden",
          "inset-x-0 bottom-0 top-[var(--header-h)] rounded-t-2xl rounded-b-none",
          "sm:inset-x-auto sm:bottom-[max(1rem,env(safe-area-inset-bottom))] sm:right-[max(1rem,env(safe-area-inset-right))] sm:top-auto",
          "sm:z-[300] sm:h-[min(720px,calc(100dvh-2rem))] sm:w-[min(880px,calc(100vw-2rem))] sm:rounded-[1.5rem]",
          "max-sm:pb-[env(safe-area-inset-bottom)]",
          "border border-[var(--border)] shadow-[var(--shadow-lg)]"
        )}
      >
        <ChatShell className="flex min-h-0 min-w-0 flex-1 overflow-hidden">
          <div className={cn("hidden md:flex", !sidebarOpen && "md:flex")}>
            <ChatSidebar
              collapsed={!sidebarOpen}
              onToggle={() => setSidebarOpen((v) => !v)}
              onNewChat={clear}
              onPrompt={handleSuggestion}
              onOpenSession={openSession}
              sessions={sessions}
              activeSessionId={activeSessionId}
            />
          </div>

          <div className="flex min-w-0 flex-1 flex-col">
            <header className="chat-header flex shrink-0 items-center justify-between gap-2 px-3 py-2.5 sm:px-4 sm:py-3">
              <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                <div
                  className="relative shrink-0 cursor-pointer touch-none"
                  {...robotHandlers}
                >
                  <VoiceBubble text={voiceBubble} emotion={emotion} />
                  <RobotFace emotion={emotion} isBlinking={isBlinking} size="sm" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 className="truncate text-sm font-semibold tracking-[-0.02em] text-[var(--chat-text)]">
                      Hiệp AI
                    </h2>
                    <Badge variant="success" className="shrink-0 text-[10px]">
                      {isThinking
                        ? "Thinking"
                        : isStreaming
                          ? "Streaming"
                          : (emotionLabels[emotion] ?? "Online")}
                    </Badge>
                  </div>
                  <p className="hidden truncate text-xs text-[var(--chat-muted)] sm:block">
                    Portfolio companion · {friendship}/100
                  </p>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-0.5">
                <button
                  type="button"
                  onClick={onOpenMenu}
                  className="chat-icon-btn"
                  aria-label="Interactions"
                >
                  <Hand className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSoundMuted(!soundMuted)}
                  className="chat-icon-btn"
                  aria-label="Toggle sound"
                >
                  {soundMuted ? (
                    <VolumeX className="h-4 w-4" />
                  ) : (
                    <Volume2 className="h-4 w-4" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={clear}
                  className="chat-icon-btn"
                  aria-label="Clear"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="chat-icon-btn"
                  aria-label="Close"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </header>

            {!hydrated ? (
              <div className="flex flex-1 items-center justify-center">
                <TypingIndicator label="Loading" />
              </div>
            ) : messages.length === 0 && !isLoading ? (
              <ChatEmptyState
                avatar={
                  <RobotFace emotion={emotion} isBlinking={isBlinking} size="md" />
                }
                title={isIgnoring ? "I'm ignoring you right now…" : greeting}
                subtitle="Ask about projects, skills, education — or long-press the robot to play."
              >
                <SuggestedQuestions
                  items={SUGGESTED_QUESTIONS.slice(0, 6)}
                  onSelect={handleSuggestion}
                  disabled={isLoading || isIgnoring}
                  className="mt-1 max-w-lg"
                />
              </ChatEmptyState>
            ) : (
              <ChatMessageList scrollKey={scrollKey} follow={isStreaming || isThinking}>
                {messages.map((message: UIMessage, index) => {
                  const isLast = index === messages.length - 1;
                  const streamingThis =
                    isStreaming && message.role === "assistant" && isLast;
                  const thinkingThis =
                    isThinking && message.role === "assistant" && isLast;

                  return (
                    <CompanionMessage
                      key={message.id}
                      message={message}
                      isStreaming={streamingThis}
                      isThinking={thinkingThis}
                      showRegenerate={
                        !isLoading &&
                        message.role === "assistant" &&
                        message.id === lastAssistantId
                      }
                      onRegenerate={() => void regenerate()}
                    />
                  );
                })}

                <AnimatePresence>
                  {showStandaloneThinking && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-end gap-3"
                    >
                      <div className="h-8 w-8 shrink-0" aria-hidden />
                      <ThinkingIndicator label="Thinking" />
                    </motion.div>
                  )}
                </AnimatePresence>

                {hasError && (
                  <StreamErrorBanner
                    message={formatStreamError(error)}
                    onRetry={() => void retry()}
                  />
                )}
              </ChatMessageList>
            )}

            <footer className="chat-footer shrink-0 p-3 sm:p-4">
              <div className="mx-auto w-full max-w-3xl">
                <ChatInputToolbar
                  value={input}
                  onChange={setInput}
                  onSubmit={() => void handleSubmit()}
                  disabled={isIgnoring}
                  isLoading={isLoading}
                  onStop={stop}
                  placeholder="Ask about projects, skills, contact…"
                />
                <p className="mt-2 text-center text-[10px] text-[var(--chat-muted)] opacity-70">
                  {isLoading
                    ? "Esc to stop · Stop button cancels generation"
                    : "Enter to send · Shift+Enter for new line"}
                </p>
              </div>
            </footer>
          </div>
        </ChatShell>
      </motion.div>
    </>
  );
}
