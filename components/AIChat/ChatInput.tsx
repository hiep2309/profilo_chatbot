"use client";

import { ArrowUp, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChatInputProps {
  value: string;
  onChange: (v: string) => void;
  onSubmit: () => void;
  disabled?: boolean;
  placeholder?: string;
  variant?: "light" | "dark";
}

export default function ChatInput({
  value,
  onChange,
  onSubmit,
  disabled,
  placeholder = "Ask something...",
  variant = "light",
}: ChatInputProps) {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (!disabled && value.trim()) onSubmit();
    }
  };

  return (
    <div
      className={cn(
        "flex items-end gap-2 rounded-2xl border p-2 shadow-sm backdrop-blur-xl",
        variant === "dark"
          ? "border-white/10 bg-slate-800/80"
          : "border-black/8 bg-white/80 dark:border-white/10 dark:bg-zinc-900/80"
      )}
    >
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        rows={1}
        placeholder={placeholder}
        disabled={disabled}
        aria-label="Chat message input"
        className={cn(
          "max-h-28 min-h-[44px] flex-1 resize-none bg-transparent px-2 py-2.5 text-sm outline-none",
          variant === "dark"
            ? "text-slate-100 placeholder:text-slate-500"
            : "text-zinc-800 placeholder:text-zinc-400 dark:text-zinc-100 dark:placeholder:text-zinc-500"
        )}
      />
      <button
        type="button"
        onClick={onSubmit}
        disabled={disabled || !value.trim()}
        aria-label="Send message"
        className={cn(
          "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white transition",
          variant === "dark"
            ? "bg-cyan-500 hover:bg-cyan-400"
            : "bg-[#c45d3e] hover:bg-[#9a3f24]",
          "disabled:cursor-not-allowed disabled:opacity-40"
        )}
      >
        {disabled ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowUp className="h-4 w-4" />}
      </button>
    </div>
  );
}
