"use client";

import { SUGGESTED_QUESTIONS } from "@/hooks/useChat";
import { SuggestedQuestions } from "@/features/companion/components/chat";
import type { SuggestedQuestion } from "@/types/chat";

interface QuickPromptsProps {
  onSelect: (q: SuggestedQuestion) => void;
  disabled?: boolean;
  className?: string;
}

/** @deprecated Prefer SuggestedQuestions — kept as thin wrapper for existing imports */
export default function QuickPrompts({ onSelect, disabled, className }: QuickPromptsProps) {
  return (
    <SuggestedQuestions
      items={SUGGESTED_QUESTIONS.slice(0, 4)}
      onSelect={onSelect}
      disabled={disabled}
      className={className}
    />
  );
}
