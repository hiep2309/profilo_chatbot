"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { useFriendship } from "@/hooks/useFriendship";
import { cn } from "@/lib/utils";

interface FriendshipCardProps {
  compact?: boolean;
  className?: string;
}

export default function FriendshipCard({ compact, className }: FriendshipCardProps) {
  const { friendship, mood } = useFriendship();

  const level = Math.max(1, Math.floor(friendship / 10));
  const message =
    mood === "bestie"
      ? "You're making me really happy! 💙"
      : mood === "cold"
        ? "Hmm… be nicer to me."
        : mood === "friendly"
          ? "We're getting closer!"
          : "Let's become friends!";

  if (compact) {
    return (
      <div className={cn("flex items-center gap-2", className)}>
        <motion.div
          animate={mood === "bestie" ? { scale: [1, 1.15, 1] } : {}}
          transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <Heart className={cn("h-3.5 w-3.5", mood === "bestie" ? "text-pink-400" : "text-[var(--accent)]")} />
        </motion.div>
        <div className="min-w-0 flex-1">
          <div className="mb-1 flex items-center justify-between text-[10px] text-[var(--text-muted)]">
            <span>Lv.{level}</span>
            <motion.span
              key={friendship}
              initial={{ scale: 1.2, color: "var(--accent)" }}
              animate={{ scale: 1, color: "var(--text-muted)" }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            >
              {friendship}/100
            </motion.span>
          </div>
          <Progress value={friendship} className="h-1" />
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "rounded-2xl border border-white/[0.08] bg-gradient-to-br from-blue-500/10 via-transparent to-pink-500/5 p-4",
        className
      )}
    >
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-pink-500/15">
            <Heart className="h-4 w-4 text-pink-400" />
          </div>
          <div>
            <p className="text-xs text-slate-400">Friendship</p>
            <p className="text-sm font-semibold text-white">Level {level}</p>
          </div>
        </div>
        <Badge variant={mood === "bestie" ? "heart" : "default"}>{friendship}/100</Badge>
      </div>
      <Progress value={friendship} className="mb-2" />
      <p className="text-xs leading-relaxed text-slate-400">{message}</p>
    </motion.div>
  );
}
