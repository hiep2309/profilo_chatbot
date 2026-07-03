"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { INTERACTIONS_CONFIG, menuItemVariants, springSnappy } from "@/components/AICompanion/Animations";
import { useCompanionStore } from "@/hooks/useCompanionStore";
import { playSound } from "@/components/AICompanion/Sounds";
import { Button } from "@/components/ui/button";
import RobotFace from "./RobotFace";
import { useEmotion } from "@/hooks/useEmotion";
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
  const { emotion, isBlinking } = useEmotion();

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

  const radius = 118;
  const count = INTERACTIONS_CONFIG.length;

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-[350] bg-[#050810]/70 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Mobile: bottom sheet grid */}
          <motion.div
            className="fixed inset-x-0 bottom-0 z-[360] rounded-t-3xl border-t border-white/[0.08] bg-[#0d1220]/98 p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] backdrop-blur-2xl md:hidden"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={springSnappy}
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-white">Interact with Hiệp AI</h3>
              <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close">
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {INTERACTIONS_CONFIG.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  disabled={isDisabled(item.id)}
                  onClick={() => handleSelect(item.id)}
                  className={cn(
                    "flex flex-col items-center gap-1 rounded-2xl border border-white/[0.06] bg-white/[0.04] p-3 transition",
                    "hover:border-blue-500/30 hover:bg-blue-500/10 active:scale-95",
                    "disabled:opacity-30"
                  )}
                >
                  <span className="text-xl">{item.emoji}</span>
                  <span className="text-[9px] text-slate-400">{item.labelVi}</span>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Desktop: radial menu centered */}
          <motion.div
            className="fixed left-1/2 top-1/2 z-[360] hidden -translate-x-1/2 -translate-y-1/2 md:block"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.85, opacity: 0 }}
            transition={springSnappy}
          >
            <div className="relative h-[340px] w-[340px]">
              <motion.div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.05, ...springSnappy }}
              >
                <div className="flex flex-col items-center rounded-3xl border border-white/[0.08] bg-[#111827]/95 p-4 shadow-2xl backdrop-blur-xl">
                  <RobotFace emotion={emotion} isBlinking={isBlinking} size="sm" />
                  <p className="mt-2 text-xs font-medium text-slate-400">Choose an action</p>
                </div>
              </motion.div>

              {INTERACTIONS_CONFIG.map((item, i) => {
                const angle = (i / count) * 2 * Math.PI - Math.PI / 2;
                const x = Math.cos(angle) * radius;
                const y = Math.sin(angle) * radius;
                const disabled = isDisabled(item.id);

                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    custom={i}
                    variants={menuItemVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    disabled={disabled}
                    onClick={() => handleSelect(item.id)}
                    title={item.label}
                    className={cn(
                      "absolute flex h-[52px] w-[52px] flex-col items-center justify-center rounded-2xl",
                      "border border-white/[0.08] bg-[#1a2236]/95 text-base shadow-lg backdrop-blur-xl",
                      "transition hover:scale-110 hover:border-blue-500/40 hover:shadow-blue-500/20",
                      "disabled:opacity-30"
                    )}
                    style={{
                      left: `calc(50% + ${x}px - 26px)`,
                      top: `calc(50% + ${y}px - 26px)`,
                    }}
                  >
                    <span>{item.emoji}</span>
                  </motion.button>
                );
              })}
            </div>

            <div className="mt-4 flex justify-center">
              <Button variant="secondary" size="sm" onClick={onClose}>
                <X className="mr-1 h-3.5 w-3.5" />
                Cancel
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
