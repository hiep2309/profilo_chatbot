"use client";

import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import type { SuggestedQuestion } from "@/types/chat";

interface SuggestedQuestionsProps {
  questions: SuggestedQuestion[];
  onSelect: (q: SuggestedQuestion) => void;
  disabled?: boolean;
}

export default function SuggestedQuestions({
  questions,
  onSelect,
  disabled,
}: SuggestedQuestionsProps) {
  return (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
      {questions.map((q) => (
        <button
          key={q.id}
          type="button"
          disabled={disabled}
          onClick={() => onSelect(q)}
          className={cn(
            "group flex items-start gap-2 rounded-2xl border border-black/5 bg-white/60 p-3 text-left text-xs font-medium text-zinc-700",
            "transition hover:border-[#c45d3e]/30 hover:bg-white hover:shadow-sm",
            "disabled:cursor-not-allowed disabled:opacity-50",
            "dark:border-white/10 dark:bg-white/5 dark:text-zinc-200 dark:hover:bg-white/10"
          )}
        >
          <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#c45d3e]" />
          <span>{q.label}</span>
        </button>
      ))}
    </div>
  );
}
