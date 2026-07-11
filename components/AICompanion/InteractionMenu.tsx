"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { INTERACTIONS_CONFIG, springSnappy } from "@/components/AICompanion/Animations";
import { useCompanionStore } from "@/hooks/useCompanionStore";
import { playSound } from "@/components/AICompanion/Sounds";
import { Button } from "@/components/ui/button";
import type { InteractionId } from "@/types/companion";
import { cn } from "@/lib/utils";

interface InteractionMenuProps {
  open: boolean;
  onClose: () => void;
}

export default function InteractionMenu({ open, onClose }: InteractionMenuProps) {
  const triggerInteraction = useCompanionStore((s) => s.triggerInteraction);
  const isSleeping = useCompanionStore((s) => s.isSleeping);
  const isFrozen = useCompanionStore((s) => s.isFrozen);
  const soundMuted = useCompanionStore((s) => s.soundMuted);

  const handleSelect = (id: InteractionId) => {
    playSound("pop", soundMuted);
    triggerInteraction(id);
    onClose();
  };

  const isDisabled = (id: InteractionId) => {
    const c = INTERACTIONS_CONFIG.find((i) => i.id === id) as (typeof INTERACTIONS_CONFIG)[number] & {
      disabledWhen?: "awake" | "asleep" | "frozen";
    };
    if (!c?.disabledWhen) return false;
    if (c.disabledWhen === "asleep") return isSleeping;
    if (c.disabledWhen === "awake") return !isSleeping;
    if (c.disabledWhen === "frozen") return isFrozen;
    return false;
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-[350] bg-black/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.div
            role="dialog"
            aria-label="Thêm tương tác"
            className={cn(
              "companion-root companion-dock-menu fixed z-[360] overflow-hidden",
              "border border-[var(--border)]",
              "bg-[color-mix(in_srgb,var(--bg-card)_94%,transparent)]",
              "shadow-[var(--shadow-lg)] backdrop-blur-2xl",
              "inset-x-0 bottom-0 max-h-[min(70dvh,520px)] rounded-t-3xl",
              "pb-[env(safe-area-inset-bottom)]",
              "sm:inset-x-auto sm:bottom-[max(1rem,env(safe-area-inset-bottom))] sm:right-[max(1rem,env(safe-area-inset-right))]",
              "sm:w-[min(240px,calc(100vw-2rem))] sm:max-h-[min(420px,55dvh)] sm:rounded-[22px] sm:pb-0"
            )}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={springSnappy}
          >
            <div className="mx-auto mt-2 h-1 w-10 rounded-full bg-[var(--border)] sm:hidden" aria-hidden />

            <div className="flex items-center justify-between border-b border-[var(--border)] px-3.5 py-3">
              <h3 className="text-sm font-semibold text-[var(--text)]">Thêm tương tác</h3>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                aria-label="Đóng"
                className="text-[var(--text-muted)] hover:text-[var(--text)]"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="max-h-[min(55dvh,400px)] overflow-y-auto overscroll-contain py-1.5 [-webkit-overflow-scrolling:touch] sm:max-h-[min(360px,50dvh)]">
              {INTERACTIONS_CONFIG.map((item, i) => {
                const disabled = isDisabled(item.id);
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    disabled={disabled}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: Math.min(i * 0.02, 0.2), ...springSnappy }}
                    onClick={() => handleSelect(item.id)}
                    className={cn(
                      "flex min-h-[48px] w-full items-center gap-2.5 px-3.5 py-2.5 text-left transition",
                      "text-[var(--text)] hover:bg-[var(--bg-alt)] active:opacity-90 touch-manipulation",
                      "disabled:pointer-events-none disabled:opacity-30"
                    )}
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-alt)] text-base sm:h-7 sm:w-7 sm:text-sm">
                      {item.emoji}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-[14px] font-medium sm:text-[13px]">
                      {item.labelVi}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
