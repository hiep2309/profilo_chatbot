"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Check, RefreshCw, User, Wrench } from "lucide-react";
import type { UIMessage } from "ai";
import { isToolUIPart, getToolName } from "ai";
import MarkdownRenderer from "@/components/AIChat/MarkdownRenderer";
import ThinkingWave from "./ThinkingWave";
import TypingDots from "./TypingDots";
import StreamingCursor from "./StreamingCursor";
import RobotFace from "./RobotFace";
import { getMessageText } from "@/lib/message-utils";
import { extractSources } from "@/lib/actions";
import { useEmotion } from "@/hooks/useEmotion";
import { cn } from "@/lib/utils";

interface CompanionMessageProps {
  message: UIMessage;
  isStreaming?: boolean;
  onRegenerate?: () => void;
  showRegenerate?: boolean;
}

function getMetadataSources(message: UIMessage): string[] {
  const meta = message.metadata as { sources?: string[] } | undefined;
  return meta?.sources ?? [];
}

export default function CompanionMessage({
  message,
  isStreaming,
  onRegenerate,
  showRegenerate,
}: CompanionMessageProps) {
  const [copied, setCopied] = useState(false);
  const { emotion, isBlinking } = useEmotion();
  const isUser = message.role === "user";
  const rawText = getMessageText(message);
  const { body, sources: parsedSources } = extractSources(rawText);
  const metaSources = getMetadataSources(message);
  const sources = [...new Set([...metaSources, ...parsedSources])];
  const displayText = body || rawText;
  const toolLabels = message.parts.filter(isToolUIPart).map((p) => getToolName(p));

  const handleCopy = async () => {
    await navigator.clipboard.writeText(displayText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!isUser && !displayText && isStreaming && toolLabels.length === 0) {
    return (
      <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="flex gap-3">
        <div className="shrink-0">
          <RobotFace emotion="thinking" isBlinking={isBlinking} size="sm" />
        </div>
        <div className="rounded-2xl rounded-tl-md border border-white/[0.06] bg-white/[0.04] px-4 py-3">
          <ThinkingWave label="Streaming from OpenAI…" />
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 380, damping: 32 }}
      className={cn("flex gap-3", isUser ? "flex-row-reverse" : "flex-row")}
    >
      <div className="shrink-0">
        {isUser ? (
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600/20 text-blue-300">
            <User className="h-4 w-4" />
          </div>
        ) : (
          <RobotFace emotion={isStreaming ? "thinking" : emotion} isBlinking={isBlinking} size="sm" />
        )}
      </div>

      <div className={cn("flex max-w-[82%] flex-col gap-1.5", isUser ? "items-end" : "items-start")}>
        {displayText && (
          <div
            className={cn(
              "rounded-2xl px-4 py-3 text-sm leading-relaxed",
              isUser
                ? "rounded-tr-md bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                : "rounded-tl-md border border-white/[0.06] bg-white/[0.04] text-slate-100"
            )}
          >
            {isUser ? (
              <p className="whitespace-pre-wrap">{displayText}</p>
            ) : (
              <div className="companion-markdown [&_a]:text-blue-300 [&_code]:bg-black/30 [&_pre]:bg-black/40">
                <MarkdownRenderer content={displayText} variant="companion" />
                {isStreaming && <StreamingCursor />}
              </div>
            )}
          </div>
        )}

        {!isUser && isStreaming && displayText && (
          <TypingDots className="px-1" />
        )}

        {!isUser && toolLabels.length > 0 && (
          <div className="flex flex-wrap gap-1 px-1">
            {toolLabels.map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-1 rounded-full bg-white/5 px-2 py-0.5 text-[10px] text-slate-500"
              >
                <Wrench className="h-3 w-3" />
                {t.replace(/_/g, " ")}
              </span>
            ))}
          </div>
        )}

        {!isUser && !isStreaming && displayText && (
          <div className="flex items-center gap-1 px-1">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[10px] text-slate-500 hover:bg-white/5 hover:text-slate-300"
            >
              {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
              {copied ? "Copied" : "Copy"}
            </button>
            {showRegenerate && onRegenerate && (
              <button
                type="button"
                onClick={onRegenerate}
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[10px] text-slate-500 hover:bg-white/5 hover:text-slate-300"
              >
                <RefreshCw className="h-3 w-3" />
                Retry
              </button>
            )}
          </div>
        )}

        {!isUser && sources.length > 0 && !isStreaming && (
          <p className="px-1 text-[10px] text-slate-600">Sources: {sources.join(", ")}</p>
        )}
      </div>
    </motion.div>
  );
}
