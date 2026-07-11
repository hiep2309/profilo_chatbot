"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ThinkingIndicatorProps {
  className?: string;
  label?: string;
}

/** ChatGPT-style thinking state before the first streamed token */
export function ThinkingIndicator({
  className,
  label = "Thinking",
}: ThinkingIndicatorProps) {
  return (
    <div
      className={cn(
        "chat-thinking inline-flex items-center gap-3 rounded-2xl px-3.5 py-2.5",
        className
      )}
      aria-live="polite"
      aria-label={label}
    >
      <div className="flex h-5 items-end gap-[3px]" aria-hidden>
        {[0, 1, 2, 3, 4].map((i) => (
          <motion.span
            key={i}
            className="chat-thinking__bar w-[3px] rounded-full"
            animate={{ height: [5, 14, 7, 16, 5], opacity: [0.45, 1, 0.55, 1, 0.45] }}
            transition={{
              duration: 1.05,
              repeat: Infinity,
              delay: i * 0.08,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
      <span className="chat-thinking__label text-xs font-medium tracking-wide">
        {label}
        <motion.span
          animate={{ opacity: [0.2, 1, 0.2] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
        >
          …
        </motion.span>
      </span>
    </div>
  );
}
