"use client";

import type { ReactNode } from "react";
import { useEffect, useRef } from "react";
import { ArrowUp, Square } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChatInputToolbarProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  disabled?: boolean;
  placeholder?: string;
  className?: string;
  isLoading?: boolean;
  onStop?: () => void;
  leading?: ReactNode;
  trailing?: ReactNode;
}

export function ChatInputToolbar({
  value,
  onChange,
  onSubmit,
  disabled,
  placeholder = "Message…",
  className,
  isLoading,
  onStop,
  leading,
  trailing,
}: ChatInputToolbarProps) {
  const ref = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 140)}px`;
  }, [value]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (!disabled && !isLoading && value.trim()) onSubmit();
    }
  };

  const canSend = Boolean(value.trim()) && !disabled && !isLoading;
  const showStop = Boolean(isLoading && onStop);

  return (
    <div className={cn("chat-input", className)}>
      {leading}
      <textarea
        ref={ref}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        rows={1}
        placeholder={placeholder}
        disabled={disabled || isLoading}
        className="chat-input__field"
      />
      {trailing}
      {showStop ? (
        <button
          type="button"
          onClick={onStop}
          className="chat-input__send chat-input__send--stop"
          aria-label="Stop generating"
          title="Stop"
        >
          <Square className="h-3.5 w-3.5 fill-current" />
        </button>
      ) : (
        <button
          type="button"
          onClick={onSubmit}
          disabled={!canSend}
          className="chat-input__send"
          aria-label="Send"
          title="Send"
        >
          <ArrowUp className="h-4 w-4" strokeWidth={2.5} />
        </button>
      )}
    </div>
  );
}
