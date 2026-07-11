"use client";

import { motion } from "framer-motion";

/** Blinking caret shown while assistant tokens stream in */
export default function StreamingCursor() {
  return (
    <motion.span
      className="chat-stream-cursor ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[0.15em] rounded-full align-baseline"
      animate={{ opacity: [1, 0.15, 1] }}
      transition={{ duration: 0.85, repeat: Infinity, ease: "easeInOut" }}
      aria-hidden
    />
  );
}
