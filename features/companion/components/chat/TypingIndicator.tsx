"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface TypingIndicatorProps {
  className?: string;
  label?: string;
}

export function TypingIndicator({ className, label = "Thinking" }: TypingIndicatorProps) {
  return (
    <div
      className={cn("chat-typing inline-flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5", className)}
      aria-live="polite"
      aria-label={label}
    >
      <div className="flex items-center gap-1">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="chat-typing__dot h-1.5 w-1.5 rounded-full"
            animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
            transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15, ease: "easeInOut" }}
          />
        ))}
      </div>
      <span className="text-xs font-medium tracking-wide opacity-70">{label}</span>
    </div>
  );
}
