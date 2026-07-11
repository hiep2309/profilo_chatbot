"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import {
  MessageCircle,
  Heart,
  Cookie,
  Coffee,
  Moon,
  Zap,
  Volume2,
  VolumeX,
  Settings2,
  Plus,
  Gift,
} from "lucide-react";
import RobotFace from "./RobotFace";
import VoiceBubble from "./VoiceBubble";
import FriendshipCard from "./FriendshipCard";
import { dockEntrance, springApple, springSnappy } from "@/components/AICompanion/Animations";
import { useEmotionState, useEmotionActions } from "@/hooks/useEmotion";
import { useCompanionStore } from "@/hooks/useCompanionStore";
import { playSound } from "@/components/AICompanion/Sounds";
import type { InteractionId } from "@/types/companion";
import { cn } from "@/lib/utils";

interface FloatingRobotProps {
  onOpenChat: () => void;
  onOpenMenu: () => void;
}

type DockAction = {
  id: string;
  label: string;
  icon: ReactNode;
  onClick: () => void;
  pin?: boolean;
  mobile?: boolean;
};

function useIsCompact() {
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 640px)");
    const update = () => setCompact(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return compact;
}

export default function FloatingRobot({ onOpenChat, onOpenMenu }: FloatingRobotProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduceMotion = useReducedMotion();
  const isCompact = useIsCompact();
  const [menuOpen, setMenuOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const { emotion, isBlinking, isWaving, lookAt } = useEmotionState();
  const { setLookAt } = useEmotionActions();

  const voiceBubble = useCompanionStore((s) => s.voiceBubble);
  const isIgnoring = useCompanionStore((s) => s.isIgnoring);
  const isSleeping = useCompanionStore((s) => s.isSleeping);
  const soundMuted = useCompanionStore((s) => s.soundMuted);
  const setSoundMuted = useCompanionStore((s) => s.setSoundMuted);
  const triggerInteraction = useCompanionStore((s) => s.triggerInteraction);
  const wave = useCompanionStore((s) => s.wave);

  useEffect(() => {
    setHydrated(true);
  }, []);

  useEffect(() => {
    return () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);

  const openMenu = useCallback(() => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setMenuOpen(true);
  }, []);

  const scheduleCloseMenu = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMenuOpen(false), 180);
  }, []);

  const closeMenuNow = useCallback(() => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setMenuOpen(false);
  }, []);

  const runInteraction = useCallback(
    (id: InteractionId) => {
      playSound("pop", soundMuted);
      triggerInteraction(id);
    },
    [soundMuted, triggerInteraction]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (isCompact) return;
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      setLookAt({
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
      });
    },
    [setLookAt, isCompact]
  );

  const allActions: DockAction[] = [
    {
      id: "chat",
      label: "Chat với Hiệp",
      icon: <MessageCircle className="h-4 w-4" />,
      onClick: () => {
        wave();
        closeMenuNow();
        onOpenChat();
      },
      pin: true,
      mobile: true,
    },
    {
      id: "pet",
      label: "Xoa đầu",
      icon: <Heart className="h-4 w-4" />,
      onClick: () => runInteraction("pet"),
      pin: true,
      mobile: true,
    },
    {
      id: "cookie",
      label: "Cho bánh",
      icon: <Cookie className="h-4 w-4" />,
      onClick: () => runInteraction("feed_cookie"),
      pin: true,
      mobile: true,
    },
    {
      id: "coffee",
      label: "Cho cà phê",
      icon: <Coffee className="h-4 w-4" />,
      onClick: () => runInteraction("give_coffee"),
    },
    {
      id: "gift",
      label: "Tặng quà",
      icon: <Gift className="h-4 w-4" />,
      onClick: () => runInteraction("give_gift"),
    },
    {
      id: "sleep",
      label: isSleeping ? "Đánh thức" : "Ru ngủ",
      icon: isSleeping ? <Zap className="h-4 w-4" /> : <Moon className="h-4 w-4" />,
      onClick: () => runInteraction(isSleeping ? "wake_up" : "sleep"),
      mobile: true,
    },
    {
      id: "more",
      label: "Thêm tương tác",
      icon: <Settings2 className="h-4 w-4" />,
      onClick: () => {
        closeMenuNow();
        onOpenMenu();
      },
      mobile: true,
    },
    {
      id: "sound",
      label: soundMuted ? "Bật âm thanh" : "Tắt âm thanh",
      icon: soundMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />,
      onClick: () => setSoundMuted(!soundMuted),
    },
  ];

  const actions = isCompact ? allActions.filter((a) => a.mobile) : allActions;

  if (!hydrated) return null;

  return (
    <>
      {/* Mobile backdrop — tap outside closes menu */}
      <AnimatePresence>
        {menuOpen && isCompact && (
          <motion.button
            type="button"
            key="dock-backdrop"
            aria-label="Đóng menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[290] bg-black/20 backdrop-blur-[1px]"
            onClick={closeMenuNow}
          />
        )}
      </AnimatePresence>

      <motion.div
        ref={containerRef}
        variants={dockEntrance}
        initial="hidden"
        animate="visible"
        className={cn(
          "companion-root companion-dock fixed z-[300]",
          "bottom-[max(0.75rem,env(safe-area-inset-bottom))] right-[max(0.75rem,env(safe-area-inset-right))]",
          menuOpen ? "w-[min(220px,calc(100vw-1.25rem))]" : "w-auto"
        )}
        onPointerMove={handlePointerMove}
        onPointerEnter={() => {
          if (!isCompact) openMenu();
        }}
        onPointerLeave={() => {
          setLookAt(null);
          if (!isCompact) scheduleCloseMenu();
        }}
      >
        <VoiceBubble text={voiceBubble} className="!mb-1" />

        <div className={cn("relative z-20 flex justify-center", menuOpen && "-mb-6 sm:-mb-7")}>
          <motion.button
            type="button"
            aria-label={isCompact ? "Mở menu companion" : "Chat với Hiệp"}
            aria-expanded={menuOpen}
            className={cn(
              "relative touch-manipulation outline-none focus-visible:ring-2 focus-visible:ring-orange-400/40",
              isIgnoring && "opacity-60 grayscale"
            )}
            whileHover={reduceMotion || isCompact ? undefined : { y: -4, transition: springApple }}
            whileTap={{ scale: 0.96 }}
            onClick={() => {
              if (isCompact) {
                setMenuOpen((v) => !v);
                wave();
                return;
              }
              wave();
              closeMenuNow();
              onOpenChat();
            }}
          >
            <RobotFace
              emotion={emotion}
              isBlinking={isBlinking}
              isWaving={isWaving}
              lookAt={isCompact || !menuOpen ? null : lookAt}
              size={isCompact || !menuOpen ? "sm" : "md"}
              interactive
            />
          </motion.button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              key="dock-menu"
              initial={{ opacity: 0, y: 12, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={springSnappy}
              className={cn(
                "companion-dock-menu relative z-10 flex max-h-[min(420px,calc(100dvh-9rem))] flex-col overflow-hidden rounded-[20px] sm:rounded-[22px]",
                "border border-[var(--border)]",
                "bg-[color-mix(in_srgb,var(--bg-card)_92%,transparent)]",
                "shadow-[var(--shadow-lg)] backdrop-blur-2xl"
              )}
              onPointerEnter={() => {
                if (!isCompact) openMenu();
              }}
            >
              <div className="shrink-0 border-b border-[var(--border)] px-3 pb-2 pt-7 sm:pb-2.5 sm:pt-8">
                <FriendshipCard compact />
              </div>

              <nav
                className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain py-1 [-webkit-overflow-scrolling:touch]"
                aria-label="Companion menu"
              >
                {actions.map((action, i) => (
                  <motion.button
                    key={action.id}
                    type="button"
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: Math.min(i * 0.025, 0.2), ...springSnappy }}
                    onClick={action.onClick}
                    className={cn(
                      "group flex min-h-[44px] w-full items-center gap-2.5 px-3 py-2 text-left transition sm:px-3.5 sm:py-2.5",
                      "text-[var(--text)] hover:bg-[var(--bg-alt)] active:opacity-90",
                      "touch-manipulation"
                    )}
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-alt)] text-[var(--text-muted)] transition group-hover:text-[var(--accent)]">
                      {action.icon}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-[13px] font-medium">
                      {action.label}
                    </span>
                    {action.pin && !isCompact && (
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-muted)] transition group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]">
                        <Plus className="h-3 w-3" />
                      </span>
                    )}
                  </motion.button>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
