"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Check, RefreshCw, User, Wrench } from "lucide-react";
import type { UIMessage } from "ai";
import { isToolUIPart, getToolName } from "ai";
import {
  MessageBubble,
  MarkdownBody,
  ThinkingIndicator,
} from "@/features/companion/components/chat";
import MessageAvatar from "./MessageAvatar";
import StreamingCursor from "./StreamingCursor";
import { getMessageText, extractSources } from "@/lib/message-utils";
import { cn } from "@/lib/utils";

interface CompanionMessageProps {
  message: UIMessage;
  isStreaming?: boolean;
  isThinking?: boolean;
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
  isThinking,
  onRegenerate,
  showRegenerate,
}: CompanionMessageProps) {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === "user";
  const rawText = getMessageText(message);
  const { body, sources: parsedSources } = extractSources(rawText);
  const metaSources = getMetadataSources(message);
  const sources = [...new Set([...metaSources, ...parsedSources])];
  const displayText = body || rawText;
  const toolLabels = message.parts
    .filter(isToolUIPart)
    .map((p) => getToolName(p));

  const handleCopy = async () => {
    await navigator.clipboard.writeText(displayText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!isUser && !displayText && (isStreaming || isThinking) && toolLabels.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-end gap-3"
      >
        <div className="shrink-0 self-end pb-0.5">
          <MessageAvatar isStreaming />
        </div>
        <ThinkingIndicator label="Thinking" />
      </motion.div>
    );
  }

  return (
    <div className={cn("flex gap-3", isUser ? "flex-row-reverse" : "flex-row")}>
      <div className="shrink-0 self-end pb-0.5">
        {isUser ? (
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[color-mix(in_srgb,var(--chat-user-bg)_12%,transparent)] text-[var(--chat-text)]">
            <User className="h-3.5 w-3.5" />
          </div>
        ) : (
          <MessageAvatar isStreaming={isStreaming} />
        )}
      </div>

      <div
        className={cn(
          "flex min-w-0 flex-1 flex-col gap-1.5",
          isUser ? "items-end" : "items-start"
        )}
      >
        {displayText && (
          <MessageBubble role={isUser ? "user" : "assistant"}>
            {isUser ? (
              <p className="whitespace-pre-wrap">{displayText}</p>
            ) : (
              <>
                <MarkdownBody content={displayText} streaming={isStreaming} />
                {isStreaming && <StreamingCursor />}
              </>
            )}
          </MessageBubble>
        )}

        {!isUser && toolLabels.length > 0 && (
          <div className="flex flex-wrap gap-1.5 px-1">
            {toolLabels.map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-1 rounded-full border border-[var(--chat-border)] bg-[var(--chat-elevated)] px-2 py-0.5 text-[10px] text-[var(--chat-muted)]"
              >
                <Wrench className="h-3 w-3" />
                {t.replace(/_/g, " ")}
              </span>
            ))}
          </div>
        )}

        {!isUser && !isStreaming && displayText && (
          <div className="flex items-center gap-0.5 px-0.5">
            <button
              type="button"
              onClick={() => void handleCopy()}
              className="chat-action-btn"
            >
              {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
              {copied ? "Copied" : "Copy"}
            </button>
            {showRegenerate && onRegenerate && (
              <button
                type="button"
                onClick={onRegenerate}
                className="chat-action-btn"
                aria-label="Regenerate"
              >
                <RefreshCw className="h-3 w-3" />
                Regenerate
              </button>
            )}
          </div>
        )}

        {!isUser && sources.length > 0 && !isStreaming && (
          <p className="px-1 text-[10px] text-[var(--chat-muted)] opacity-70">
            Sources: {sources.join(", ")}
          </p>
        )}
      </div>
    </div>
  );
}
