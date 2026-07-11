"use client";

import { Bot } from "lucide-react";
import { EmotionEngine } from "@/lib/companion/emotion";
import type { EmotionType } from "@/types/companion";
import { cn } from "@/lib/utils";

interface MessageAvatarProps {
  emotion?: EmotionType;
  isStreaming?: boolean;
}

export default function MessageAvatar({
  emotion = "idle",
  isStreaming,
}: MessageAvatarProps) {
  const displayEmotion = isStreaming ? "typing" : emotion;
  const color = EmotionEngine.coreColor(displayEmotion);

  return (
    <div
      className={cn(
        "flex h-9 w-9 items-center justify-center rounded-full"
      )}
      style={{
        backgroundColor: `${color}22`,
        color,
      }}
      aria-hidden
    >
      <Bot className="h-4 w-4" />
    </div>
  );
}
