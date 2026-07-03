"use client";

import { Button } from "@/components/ui/button";
import { SUGGESTED_QUESTIONS } from "@/hooks/useChat";
import type { SuggestedQuestion } from "@/types/chat";
import { cn } from "@/lib/utils";

const QUICK = SUGGESTED_QUESTIONS.slice(0, 4);

interface QuickPromptsProps {
  onSelect: (q: SuggestedQuestion) => void;
  disabled?: boolean;
  className?: string;
}

export default function QuickPrompts({ onSelect, disabled, className }: QuickPromptsProps) {
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {QUICK.map((q) => (
        <Button
          key={q.id}
          type="button"
          variant="secondary"
          size="sm"
          disabled={disabled}
          onClick={() => onSelect(q)}
          className="rounded-full border-white/10 bg-white/[0.04] text-xs font-normal text-slate-300 hover:border-blue-500/30 hover:bg-blue-500/10 hover:text-blue-100"
        >
          {q.label}
        </Button>
      ))}
    </div>
  );
}
