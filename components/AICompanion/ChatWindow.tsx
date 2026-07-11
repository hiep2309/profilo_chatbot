"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Trash2, Volume2, VolumeX, Hand } from "lucide-react";
import type { UIMessage } from "ai";
import CompanionMessage from "./CompanionMessage";
import ChatSidebar from "./ChatSidebar";
import QuickPrompts from "./QuickPrompts";
import ThinkingWave from "./ThinkingWave";
import RobotFace from "./RobotFace";
import VoiceBubble from "./VoiceBubble";
import PortfolioModals from "@/components/AIChat/PortfolioModals";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { usePortfolioChat } from "@/hooks/useChat";
import { useEmotion } from "@/hooks/useEmotion";
import { useFriendship } from "@/hooks/useFriendship";
import { useRobotMemoryActions } from "@/hooks/useRobotMemory";
import { useCompanionStore } from "@/hooks/useCompanionStore";
import { useLongPress } from "@/hooks/useLongPress";
import { emotionLabels } from "@/components/AICompanion/tokens";
import { chatWindowVariants } from "@/components/AICompanion/Animations";
import { cn } from "@/lib/utils";
import type { SuggestedQuestion } from "@/types/chat";

interface ChatWindowProps {
  onClose: () => void;
  onOpenMenu: () => void;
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
  const scrollRef = useRef<HTMLDivElement>(null);
  const { messages, send, regenerate, clear, openSession, sessions, activeSessionId, isLoading, isStreaming, error, hydrated } = usePortfolioChat();
  const { emotion, isBlinking, setThinking, setHappy } = useEmotion();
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

  const scrollToBottom = useCallback(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, []);

  useEffect(() => scrollToBottom(), [messages, isLoading, scrollToBottom]);

  useEffect(() => {
    if (isLoading) setThinking();
    else if (messages.length > 0) setHappy();
  }, [isLoading, messages.length, setThinking, setHappy]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const handleSubmit = async () => {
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
  };

  const handleSuggestion = async (q: SuggestedQuestion) => {
    if (isLoading || !canChat()) return;
    await send(q.prompt);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void handleSubmit();
    }
  };

  const lastAssistantId = [...messages].reverse().find((m) => m.role === "assistant")?.id;

  const greeting =
    mood === "bestie"
      ? "Hey bestie! 💙 What would you like to know about Hiệp?"
      : mood === "cold"
        ? "…What do you need?"
        : "Hi! I'm Hiệp's AI companion. Ask me anything about the portfolio.";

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
          "companion-root fixed z-[300] flex overflow-hidden border border-white/[0.08]",
          "shadow-[0_32px_100px_rgba(0,0,0,0.55),0_0_0_1px_rgba(59,130,246,0.08)]",
          "bg-[#0a0e1a] text-slate-100 backdrop-blur-2xl",
          /* Mobile: near full-screen sheet */
          "inset-x-0 bottom-0 top-[max(0.5rem,env(safe-area-inset-top))] rounded-t-3xl rounded-b-none",
          /* Tablet+ */
          "sm:inset-x-auto sm:bottom-[max(1rem,env(safe-area-inset-bottom))] sm:right-[max(1rem,env(safe-area-inset-right))] sm:top-auto",
          "sm:h-[min(720px,calc(100dvh-2rem))] sm:w-[min(880px,calc(100vw-2rem))] sm:rounded-3xl",
          /* Small phones */
          "max-sm:pb-[env(safe-area-inset-bottom)]"
        )}
      >
        {/* Sidebar — hidden on small screens unless toggled */}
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

        {/* Main chat column */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Header */}
          <header className="flex shrink-0 items-center justify-between gap-2 border-b border-white/[0.06] px-3 py-2.5 sm:px-4 sm:py-3">
            <div className="flex min-w-0 items-center gap-2 sm:gap-3">
              <div className="relative shrink-0 cursor-pointer touch-none" {...robotHandlers}>
                <VoiceBubble text={voiceBubble} />
                <RobotFace emotion={emotion} isBlinking={isBlinking} size="sm" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h2 className="truncate text-sm font-semibold text-white">Hiệp AI</h2>
                  <Badge variant="success" className="shrink-0 text-[10px]">
                    {emotionLabels[emotion] ?? "Online"}
                  </Badge>
                </div>
                <p className="hidden truncate text-xs text-slate-500 sm:block">
                  RAG-powered · Friendship {friendship}
                </p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-0.5">
              <Button
                variant="ghost"
                size="icon"
                onClick={onOpenMenu}
                aria-label="Interactions"
                className="text-slate-400"
              >
                <Hand className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSoundMuted(!soundMuted)}
                aria-label="Toggle sound"
                className="text-slate-400"
              >
                {soundMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </Button>
              <Button variant="ghost" size="icon" onClick={clear} aria-label="Clear" className="text-slate-400">
                <Trash2 className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close" className="text-slate-400">
                <X className="h-4 w-4" />
              </Button>
            </div>
          </header>

          {/* Messages */}
          <ScrollArea ref={scrollRef} className="min-h-0 flex-1 px-3 py-3 sm:px-4 sm:py-4">
            {!hydrated ? (
              <div className="flex h-full min-h-[160px] items-center justify-center sm:min-h-[200px]">
                <ThinkingWave label="Loading conversation…" />
              </div>
            ) : messages.length === 0 ? (
              <div className="flex h-full min-h-[160px] flex-col items-center justify-center gap-4 py-6 text-center sm:min-h-[200px] sm:gap-6 sm:py-8">
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 24 }}
                >
                  <RobotFace emotion={emotion} isBlinking={isBlinking} size="md" className="max-sm:scale-90" />
                </motion.div>
                <div className="max-w-sm space-y-2 px-2">
                  <p className="text-sm text-slate-300">
                    {isIgnoring ? "😤 I'm ignoring you right now…" : greeting}
                  </p>
                  <p className="hidden text-xs text-slate-500 sm:block">
                    Long-press the robot for fun interactions
                  </p>
                </div>
                <QuickPrompts onSelect={handleSuggestion} disabled={isLoading} className="w-full max-w-sm px-1" />
              </div>
            ) : (
              <div className="space-y-5">
                {messages.map((message: UIMessage) => (
                  <CompanionMessage
                    key={message.id}
                    message={message}
                    isStreaming={
                      isStreaming &&
                      message.role === "assistant" &&
                      message.id === messages[messages.length - 1]?.id
                    }
                    showRegenerate={message.role === "assistant" && message.id === lastAssistantId}
                    onRegenerate={regenerate}
                  />
                ))}
              </div>
            )}

            <AnimatePresence>
              {isLoading && messages.length > 0 && !isStreaming && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 pl-12"
                >
                  <ThinkingWave />
                </motion.div>
              )}
            </AnimatePresence>

            {error && (
              <p className="mt-4 rounded-xl border border-red-500/20 bg-red-500/10 px-3 py-2 text-xs text-red-300">
                {error.message?.includes("OPENAI") || error.message?.includes("API")
                  ? error.message
                  : `${error.message || "Request failed"}. Add OPENAI_API_KEY to .env.local`}
              </p>
            )}
          </ScrollArea>

          {/* Input */}
          <footer className="shrink-0 border-t border-white/[0.06] p-2.5 sm:p-3">
            <div className="flex items-end gap-2 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-1.5 sm:p-2">
              <Textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                rows={1}
                placeholder="Hỏi về dự án, skills…"
                disabled={isLoading || isIgnoring}
                className="min-h-[44px] max-h-[120px] flex-1 resize-none border-0 bg-transparent text-base focus-visible:ring-0 sm:text-sm"
              />
              <Button
                onClick={() => void handleSubmit()}
                disabled={isLoading || isIgnoring || !input.trim()}
                size="icon"
                className="shrink-0 rounded-xl"
                aria-label="Send"
              >
                ↑
              </Button>
            </div>
          </footer>
        </div>
      </motion.div>
    </>
  );
}
