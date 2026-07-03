"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Trash2, Moon, Sun, Bot } from "lucide-react";
import type { UIMessage } from "ai";
import Message from "./Message";
import ChatInput from "./ChatInput";
import SuggestedQuestions from "./SuggestedQuestions";
import PortfolioModals from "./PortfolioModals";
import { usePortfolioChat, SUGGESTED_QUESTIONS } from "@/hooks/useChat";
import { useChatUI } from "@/hooks/useChatStore";
import { cn } from "@/lib/utils";
import type { SuggestedQuestion } from "@/types/chat";

interface ChatWindowProps {
  onClose: () => void;
}

export default function ChatWindow({ onClose }: ChatWindowProps) {
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const { isDark, setDark, estimatedMs, setEstimatedMs } = useChatUI();
  const { messages, send, regenerate, clear, isLoading, error } = usePortfolioChat();

  const scrollToBottom = useCallback(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading, scrollToBottom]);

  useEffect(() => {
    if (isLoading) {
      setEstimatedMs(1500 + Math.floor(Math.random() * 2000));
    } else {
      setEstimatedMs(null);
    }
  }, [isLoading, setEstimatedMs]);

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
    setInput("");
    await send(text);
  };

  const handleSuggestion = async (q: SuggestedQuestion) => {
    if (isLoading) return;
    await send(q.prompt);
  };

  const lastAssistantId = [...messages].reverse().find((m) => m.role === "assistant")?.id;

  return (
    <>
      <PortfolioModals isDark={isDark} />
      <motion.div
        role="dialog"
        aria-label="Hiệp AI Assistant"
        aria-modal="true"
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.96 }}
        transition={{ type: "spring", stiffness: 380, damping: 32 }}
        className={cn(
          "fixed z-[300] flex flex-col overflow-hidden rounded-3xl border shadow-ai backdrop-blur-2xl",
          "bottom-[calc(1rem+env(safe-area-inset-bottom))] right-[calc(1rem+env(safe-area-inset-right))]",
          "h-[min(640px,calc(100dvh-2rem))] w-[min(420px,calc(100vw-2rem))]",
          isDark
            ? "border-white/10 bg-zinc-950/85 text-zinc-100 shadow-ai-dark"
            : "border-black/8 bg-white/75 text-zinc-900"
        )}
      >
        <div className="flex items-center justify-between border-b border-black/5 px-4 py-3 dark:border-white/10">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#c45d3e]/15 text-[#c45d3e]">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-sm font-semibold">Hiệp AI Assistant</h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                RAG-powered · Portfolio only
                {estimatedMs && isLoading ? ` · ~${Math.round(estimatedMs / 1000)}s` : ""}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button type="button" onClick={() => setDark(!isDark)} className="rounded-xl p-2 text-zinc-500 hover:bg-black/5 dark:hover:bg-white/10" aria-label="Toggle theme">
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button type="button" onClick={clear} className="rounded-xl p-2 text-zinc-500 hover:bg-black/5 dark:hover:bg-white/10" aria-label="Clear conversation">
              <Trash2 className="h-4 w-4" />
            </button>
            <button type="button" onClick={onClose} className="rounded-xl p-2 text-zinc-500 hover:bg-black/5 dark:hover:bg-white/10" aria-label="Close chat">
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-4" tabIndex={0}>
          {messages.length === 0 && (
            <div className="space-y-4">
              <div className="rounded-2xl border border-dashed border-black/10 p-4 text-center text-sm text-zinc-500 dark:border-white/10 dark:text-zinc-400">
                👋 Real AI + RAG — answers come from portfolio data only. Ask in Vietnamese, English, or Korean.
              </div>
              <SuggestedQuestions questions={SUGGESTED_QUESTIONS} onSelect={handleSuggestion} disabled={isLoading} />
            </div>
          )}

          {messages.map((message: UIMessage) => (
            <Message
              key={message.id}
              message={message}
              isStreaming={isLoading && message.role === "assistant" && message.id === messages[messages.length - 1]?.id}
              showRegenerate={message.role === "assistant" && message.id === lastAssistantId}
              onRegenerate={regenerate}
            />
          ))}

          {error && (
            <p className="rounded-xl bg-red-500/10 px-3 py-2 text-xs text-red-600 dark:text-red-400">
              {error.message || "Check OPENAI_API_KEY in .env.local"}
            </p>
          )}
        </div>

        <div className="border-t border-black/5 p-3 dark:border-white/10">
          <ChatInput value={input} onChange={setInput} onSubmit={handleSubmit} disabled={isLoading} />
        </div>
      </motion.div>
    </>
  );
}
