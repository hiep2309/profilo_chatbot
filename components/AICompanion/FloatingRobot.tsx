"use client";

import { useCallback, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MessageCircle, Hand } from "lucide-react";
import RobotFace from "./RobotFace";
import VoiceBubble from "./VoiceBubble";
import FriendshipCard from "./FriendshipCard";
import { dockEntrance, springApple } from "@/components/AICompanion/Animations";
import { useEmotion } from "@/hooks/useEmotion";
import { useLongPress } from "@/hooks/useLongPress";
import { useCompanionStore } from "@/hooks/useCompanionStore";
import { cn } from "@/lib/utils";

interface FloatingRobotProps {
  onOpenChat: () => void;
  onOpenMenu: () => void;
}

export default function FloatingRobot({ onOpenChat, onOpenMenu }: FloatingRobotProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { emotion, isBlinking, isWaving, lookAt, setLookAt } = useEmotion();
  const voiceBubble = useCompanionStore((s) => s.voiceBubble);
  const isIgnoring = useCompanionStore((s) => s.isIgnoring);

  const { progress, isHolding, handlers } = useLongPress({
    onLongPress: onOpenMenu,
    onClick: onOpenChat,
    threshold: 600,
  });

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      setLookAt({
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
      });
    },
    [setLookAt]
  );

  const handlePointerLeave = useCallback(() => {
    setLookAt(null);
    handlers.onPointerLeave();
  }, [setLookAt, handlers]);

  return (
    <motion.div
      ref={containerRef}
      variants={dockEntrance}
      initial="hidden"
      animate="visible"
      className={cn(
        "companion-root fixed z-[300] w-[min(280px,calc(100vw-2rem))]",
        "bottom-[calc(1rem+env(safe-area-inset-bottom))] right-[calc(1rem+env(safe-area-inset-right))]"
      )}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <motion.div
        className="overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0a0e1a]/95 shadow-[0_24px_80px_rgba(0,0,0,0.45),0_0_40px_rgba(59,130,246,0.08)] backdrop-blur-2xl"
        whileHover={reduceMotion ? undefined : { y: -3, transition: springApple }}
        layout
      >
        <div className="border-b border-white/[0.06] px-4 py-2.5">
          <FriendshipCard compact />
        </div>

        <div className="relative flex flex-col items-center px-4 pb-4 pt-5">
          <VoiceBubble text={voiceBubble} className="!mb-4" />

          <motion.button
            type="button"
            aria-label="Open chat. Long press for interactions."
            className={cn(
              "relative touch-none rounded-full outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50",
              isIgnoring && "opacity-60 grayscale"
            )}
            {...handlers}
          >
            <RobotFace
              emotion={emotion}
              isBlinking={isBlinking}
              isWaving={isWaving}
              lookAt={lookAt}
              size="lg"
              interactive
            />

            {(isHolding || progress > 0) && progress < 1 && (
              <motion.svg
                className="pointer-events-none absolute inset-0 -m-3 h-[calc(100%+24px)] w-[calc(100%+24px)]"
                viewBox="0 0 100 100"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.15 }}
              >
                <circle cx="50" cy="50" r="46" fill="none" stroke="rgba(59,130,246,0.15)" strokeWidth="2.5" />
                <motion.circle
                  cx="50"
                  cy="50"
                  r="46"
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray="289 289"
                  strokeDashoffset={289 - progress * 289}
                  transform="rotate(-90 50 50)"
                  style={{ willChange: "stroke-dashoffset" }}
                />
              </motion.svg>
            )}
          </motion.button>

          <motion.p
            className="mt-3 text-center text-xs text-slate-400"
            animate={{ opacity: isHolding ? 1 : 0.85 }}
            transition={{ duration: 0.2 }}
          >
            {isHolding ? (
              <motion.span
                className="text-blue-300"
                animate={{ opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                Hold for interactions…
              </motion.span>
            ) : (
              <>
                <MessageCircle className="mr-1 inline h-3 w-3" />
                Tap to chat ·{" "}
                <Hand className="mx-0.5 inline h-3 w-3" />
                Hold to play
              </>
            )}
          </motion.p>
        </div>
      </motion.div>
    </motion.div>
  );
}
