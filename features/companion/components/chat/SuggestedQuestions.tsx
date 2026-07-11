"use client";

import { motion } from "framer-motion";
import type { SuggestedQuestion } from "@/types/chat";
import { cn } from "@/lib/utils";

interface SuggestedQuestionsProps {
  items: SuggestedQuestion[];
  onSelect: (q: SuggestedQuestion) => void;
  disabled?: boolean;
  className?: string;
}

export function SuggestedQuestions({
  items,
  onSelect,
  disabled,
  className,
}: SuggestedQuestionsProps) {
  return (
    <div className={cn("flex flex-wrap justify-center gap-2", className)}>
      {items.map((q, i) => (
        <motion.button
          key={q.id}
          type="button"
          disabled={disabled}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.04, type: "spring", stiffness: 400, damping: 30 }}
          onClick={() => onSelect(q)}
          className="chat-suggestion disabled:pointer-events-none disabled:opacity-40"
        >
          {q.label}
        </motion.button>
      ))}
    </div>
  );
}
