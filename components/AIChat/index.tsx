"use client";

import dynamic from "next/dynamic";
import { AnimatePresence } from "framer-motion";
import ChatBubble from "./ChatBubble";
import { useChatUI } from "@/hooks/useChatStore";

const ChatWindow = dynamic(() => import("./ChatWindow"), { ssr: false });

export default function AIChat() {
  const { isOpen, setOpen } = useChatUI();

  return (
    <>
      <ChatBubble onClick={() => setOpen(true)} isOpen={isOpen} />
      <AnimatePresence>
        {isOpen && <ChatWindow onClose={() => setOpen(false)} />}
      </AnimatePresence>
    </>
  );
}
