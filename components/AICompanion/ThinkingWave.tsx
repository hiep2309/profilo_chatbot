"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ThinkingWaveProps {
  label?: string;
  className?: string;
}

export default function ThinkingWave({ label = "Thinking…", className }: ThinkingWaveProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="flex h-8 items-end gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <motion.div
            key={i}
            className="w-1 rounded-full bg-blue-400"
            animate={{ height: [6, 16, 8, 20, 6] }}
            transition={{
              duration: 0.9,
              repeat: Infinity,
              delay: i * 0.1,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
      <span className="text-xs font-medium text-blue-300/80">{label}</span>
    </div>
  );
}
