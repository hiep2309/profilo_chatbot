"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ChatEmptyStateProps {
  avatar?: ReactNode;
  title: string;
  subtitle?: string;
  children?: ReactNode;
  className?: string;
}

export function ChatEmptyState({
  avatar,
  title,
  subtitle,
  children,
  className,
}: ChatEmptyStateProps) {
  return (
    <div
      className={cn(
        "flex min-h-[220px] flex-1 flex-col items-center justify-center gap-5 px-4 py-10 text-center sm:min-h-[280px]",
        className
      )}
    >
      {avatar && (
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 320, damping: 26 }}
        >
          {avatar}
        </motion.div>
      )}
      <div className="max-w-md space-y-2">
        <p className="text-[15px] font-medium leading-snug tracking-[-0.01em] text-[var(--chat-text)]">
          {title}
        </p>
        {subtitle && (
          <p className="text-sm leading-relaxed text-[var(--chat-muted)]">{subtitle}</p>
        )}
      </div>
      {children}
    </div>
  );
}
