"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface MessageBubbleProps {
  role: "user" | "assistant";
  children: ReactNode;
  className?: string;
}

export function MessageBubble({ role, children, className }: MessageBubbleProps) {
  const isUser = role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 420, damping: 34, mass: 0.8 }}
      className={cn(
        "chat-bubble max-w-[min(100%,34rem)] px-4 py-3 text-[15px] leading-[1.55] tracking-[-0.01em]",
        isUser ? "chat-bubble--user" : "chat-bubble--assistant",
        className
      )}
    >
      {children}
    </motion.div>
  );
}
