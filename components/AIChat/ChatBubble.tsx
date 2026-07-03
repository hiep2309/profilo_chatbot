"use client";

import { motion } from "framer-motion";
import { Bot, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChatBubbleProps {
  onClick: () => void;
  isOpen: boolean;
}

export default function ChatBubble({ onClick, isOpen }: ChatBubbleProps) {
  if (isOpen) return null;

  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label="Open Hiệp AI Assistant"
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
      className={cn(
        "fixed z-[300] flex items-center justify-center gap-2 rounded-full bg-[#c45d3e] text-white shadow-ai",
        "bottom-[calc(1rem+env(safe-area-inset-bottom))] right-[calc(1rem+env(safe-area-inset-right))]",
        "h-14 w-14 sm:h-auto sm:w-auto sm:px-5 sm:py-3.5",
        "dark:shadow-ai-dark"
      )}
    >
      <span className="hidden text-sm font-semibold sm:inline">Hiệp AI</span>
      <span className="sm:hidden" aria-hidden>
        <MessageCircle className="h-6 w-6" />
      </span>
      <Bot className="hidden h-5 w-5 sm:block" />
    </motion.button>
  );
}
