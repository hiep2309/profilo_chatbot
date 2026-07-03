"use client";

import { motion, AnimatePresence } from "framer-motion";
import { voiceBubbleVariants } from "@/components/AICompanion/Animations";
import { cn } from "@/lib/utils";

interface VoiceBubbleProps {
  text: string | null;
  className?: string;
}

export default function VoiceBubble({ text, className }: VoiceBubbleProps) {
  return (
    <AnimatePresence>
      {text && (
        <motion.div
          key={text}
          variants={voiceBubbleVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className={cn(
            "pointer-events-none absolute bottom-full left-1/2 z-20 mb-3 max-w-[220px] -translate-x-1/2",
            className
          )}
        >
          <div className="relative rounded-2xl border border-blue-500/20 bg-[#1a2236]/95 px-4 py-2.5 text-center text-sm font-medium text-slate-100 shadow-xl shadow-blue-500/10 backdrop-blur-xl">
            {text}
            <span className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-b border-r border-blue-500/20 bg-[#1a2236]/95" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
