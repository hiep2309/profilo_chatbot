"use client";

import dynamic from "next/dynamic";
import { AnimatePresence } from "framer-motion";
import FloatingRobot from "./FloatingRobot";
import InteractionMenu from "./InteractionMenu";
import { useCompanionStore } from "@/hooks/useCompanionStore";
import { useEmotionScheduler } from "@/hooks/useEmotion";
import { useRobotMemoryInit } from "@/hooks/useRobotMemory";
import { usePageMemory } from "@/hooks/usePageMemory";

const ChatWindow = dynamic(() => import("./ChatWindow"), { ssr: false });

export default function AICompanion() {
  useEmotionScheduler();
  useRobotMemoryInit();
  usePageMemory();

  const isChatOpen = useCompanionStore((s) => s.isChatOpen);
  const menuOpen = useCompanionStore((s) => s.menuOpen);
  const setChatOpen = useCompanionStore((s) => s.setChatOpen);
  const setMenuOpen = useCompanionStore((s) => s.setMenuOpen);
  const wave = useCompanionStore((s) => s.wave);

  const openChat = () => {
    wave();
    setChatOpen(true);
  };

  const closeChat = () => setChatOpen(false);

  return (
    <>
      {!isChatOpen && (
        <FloatingRobot onOpenChat={openChat} onOpenMenu={() => setMenuOpen(true)} />
      )}

      <AnimatePresence>
        {isChatOpen && (
          <ChatWindow onClose={closeChat} onOpenMenu={() => setMenuOpen(true)} />
        )}
      </AnimatePresence>

      <InteractionMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
