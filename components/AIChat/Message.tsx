"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Bot, Copy, Check, RefreshCw, User, Wrench } from "lucide-react";
import type { UIMessage } from "ai";
import { isToolUIPart, getToolName } from "ai";
import MarkdownRenderer from "./MarkdownRenderer";
import TypingIndicator from "./TypingIndicator";
import { getMessageText } from "@/lib/message-utils";
import { extractSources } from "@/lib/actions";
import { cn } from "@/lib/utils";

interface MessageProps {
  message: UIMessage;
  isStreaming?: boolean;
  onRegenerate?: () => void;
  showRegenerate?: boolean;
}

function getMetadataSources(message: UIMessage): string[] {
  const meta = message.metadata as { sources?: string[] } | undefined;
  return meta?.sources ?? [];
}

function getToolLabels(message: UIMessage): string[] {
  return message.parts
    .filter(isToolUIPart)
    .map((part) => getToolName(part));
}

export default function Message({
  message,
  isStreaming,
  onRegenerate,
  showRegenerate,
}: MessageProps) {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === "user";
  const rawText = getMessageText(message);
  const { body, sources: parsedSources } = extractSources(rawText);
  const metaSources = getMetadataSources(message);
  const sources = [...new Set([...metaSources, ...parsedSources])];
  const displayText = body || rawText;
  const toolLabels = getToolLabels(message);
  const timestamp = (message.metadata as { retrievedAt?: number })?.retrievedAt;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(displayText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!isUser && !displayText && isStreaming && toolLabels.length === 0) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#c45d3e]/15 text-[#c45d3e]">
          <Bot className="h-4 w-4" />
        </div>
        <TypingIndicator />
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn("flex gap-3", isUser ? "flex-row-reverse" : "flex-row")}
    >
      <div
        className={cn(
          "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
          isUser ? "bg-zinc-200 dark:bg-zinc-700" : "bg-[#c45d3e]/15 text-[#c45d3e]"
        )}
      >
        {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
      </div>

      <div className={cn("flex max-w-[85%] flex-col gap-2", isUser ? "items-end" : "items-start")}>
        {displayText && (
          <div
            className={cn(
              "rounded-2xl px-4 py-3 text-sm shadow-sm",
              isUser
                ? "rounded-br-md bg-[#c45d3e] text-white"
                : "rounded-bl-md border border-black/5 bg-white/80 text-zinc-800 backdrop-blur dark:border-white/10 dark:bg-zinc-800/80 dark:text-zinc-100"
            )}
          >
            {isUser ? (
              <p className="whitespace-pre-wrap leading-relaxed">{displayText}</p>
            ) : isStreaming && !displayText ? (
              <TypingIndicator />
            ) : (
              <MarkdownRenderer content={displayText} />
            )}
          </div>
        )}

        {!isUser && toolLabels.length > 0 && (
          <div className="flex flex-wrap gap-1 px-1">
            {toolLabels.map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-1 rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
              >
                <Wrench className="h-3 w-3" />
                {t.replace(/_/g, " ")}
              </span>
            ))}
          </div>
        )}

        {!isUser && !isStreaming && displayText && (
          <div className="flex flex-wrap items-center gap-2 px-1">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs text-zinc-500 hover:bg-black/5 dark:hover:bg-white/10"
              aria-label="Copy message"
            >
              {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
              {copied ? "Copied" : "Copy"}
            </button>
            {showRegenerate && onRegenerate && (
              <button
                type="button"
                onClick={onRegenerate}
                className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs text-zinc-500 hover:bg-black/5 dark:hover:bg-white/10"
              >
                <RefreshCw className="h-3 w-3" />
                Regenerate
              </button>
            )}
          </div>
        )}

        {!isUser && sources.length > 0 && !isStreaming && (
          <p className="px-1 text-[10px] text-zinc-400">
            Sources: {sources.join(", ")}
            {timestamp ? ` · ${new Date(timestamp).toLocaleTimeString()}` : ""}
          </p>
        )}
      </div>
    </motion.div>
  );
}
