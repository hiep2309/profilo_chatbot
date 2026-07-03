"use client";

import { motion } from "framer-motion";

export default function StreamingCursor() {
  return (
    <motion.span
      className="ml-0.5 inline-block h-4 w-0.5 translate-y-0.5 rounded-full bg-blue-400"
      animate={{ opacity: [1, 0.2, 1] }}
      transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
      aria-hidden
    />
  );
}
