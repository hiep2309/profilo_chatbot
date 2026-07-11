"use client";

import { Bot } from "lucide-react";
import type { EmotionType } from "@/types/companion";
import { cn } from "@/lib/utils";

const emotionStyles: Partial<Record<EmotionType, string>> = {
  idle: "bg-blue-600/20 text-blue-300",
  happy: "bg-emerald-500/20 text-emerald-300",
  excited: "bg-emerald-500/20 text-emerald-300",
  thinking: "bg-violet-500/20 text-violet-300",
  curious: "bg-violet-500/20 text-violet-300",
  confused: "bg-violet-500/20 text-violet-300",
  sad: "bg-slate-500/20 text-slate-400",
  angry: "bg-red-500/20 text-red-300",
  sleepy: "bg-indigo-500/20 text-indigo-300",
  frozen: "bg-cyan-500/20 text-cyan-300",
  surprised: "bg-amber-500/20 text-amber-300",
  love: "bg-pink-500/20 text-pink-300",
  embarrassed: "bg-pink-500/20 text-pink-300",
  shy: "bg-pink-500/20 text-pink-300",
  proud: "bg-amber-500/20 text-amber-300",
};

interface MessageAvatarProps {
  emotion?: EmotionType;
  isStreaming?: boolean;
}

export default function MessageAvatar({ emotion = "idle", isStreaming }: MessageAvatarProps) {
  const displayEmotion = isStreaming ? "thinking" : emotion;

  return (
    <div
      className={cn(
        "flex h-9 w-9 items-center justify-center rounded-full",
        emotionStyles[displayEmotion] ?? emotionStyles.idle
      )}
      aria-hidden
    >
      <Bot className="h-4 w-4" />
    </div>
  );
}
