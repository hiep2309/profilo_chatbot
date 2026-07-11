"use client";

import { motion, AnimatePresence } from "framer-motion";
import { voiceBubbleVariants } from "@/components/AICompanion/Animations";
import { EmotionEngine } from "@/lib/companion/emotion";
import type { EmotionType } from "@/types/companion";
import { cn } from "@/lib/utils";

interface VoiceBubbleProps {
  text: string | null;
  emotion?: EmotionType | string;
  className?: string;
}

export default function VoiceBubble({
  text,
  emotion = "idle",
  className,
}: VoiceBubbleProps) {
  const bubble = EmotionEngine.speechBubble(emotion);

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
          <div
            className="relative rounded-2xl border px-4 py-2.5 text-center text-sm font-medium backdrop-blur-xl"
            style={{
              borderColor: bubble.borderColor,
              background: bubble.background,
              color: bubble.textColor,
              boxShadow: `0 12px 32px ${bubble.shadowColor}`,
            }}
          >
            {text}
            <span
              className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-b border-r"
              style={{
                borderColor: bubble.borderColor,
                background: bubble.background,
              }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
