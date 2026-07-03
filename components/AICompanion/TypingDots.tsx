"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface TypingDotsProps {
  className?: string;
  label?: string;
}

export default function TypingDots({ className, label }: TypingDotsProps) {
  return (
    <div className={cn("flex items-center gap-2", className)} aria-label={label ?? "AI is typing"}>
      <div className="flex items-center gap-1">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="h-1.5 w-1.5 rounded-full bg-blue-400"
            animate={{ opacity: [0.25, 1, 0.25], y: [0, -3, 0] }}
            transition={{ duration: 0.85, repeat: Infinity, delay: i * 0.14, ease: "easeInOut" }}
          />
        ))}
      </div>
      {label && <span className="text-xs text-slate-500">{label}</span>}
    </div>
  );
}
