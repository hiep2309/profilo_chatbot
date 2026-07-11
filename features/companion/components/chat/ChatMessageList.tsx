"use client";

import {
  useCallback,
  useEffect,
  useRef,
  type ReactNode,
  type UIEvent,
} from "react";
import { cn } from "@/lib/utils";

interface ChatMessageListProps {
  children: ReactNode;
  className?: string;
  /** Bumps when content should re-stick to bottom (e.g. token length / status) */
  scrollKey?: unknown;
  /** Prefer instant follow while tokens stream */
  follow?: boolean;
}

const NEAR_BOTTOM_PX = 96;

export function ChatMessageList({
  children,
  className,
  scrollKey,
  follow = false,
}: ChatMessageListProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const stickRef = useRef(true);
  const rafRef = useRef<number | null>(null);

  const scrollToEnd = useCallback(
    (behavior: ScrollBehavior) => {
      const scroller = scrollerRef.current;
      const end = endRef.current;
      if (!scroller || !end || !stickRef.current) return;

      if (behavior === "smooth") {
        end.scrollIntoView({ behavior: "smooth", block: "end" });
        return;
      }

      scroller.scrollTop = scroller.scrollHeight;
    },
    []
  );

  const onScroll = (e: UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const distance = el.scrollHeight - el.scrollTop - el.clientHeight;
    stickRef.current = distance <= NEAR_BOTTOM_PX;
  };

  useEffect(() => {
    scrollToEnd(follow ? "auto" : "smooth");
  }, [scrollKey, follow, scrollToEnd]);

  // Keep pinned while streaming content grows (ResizeObserver)
  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller || !follow) return;

    const content = scroller.firstElementChild;
    if (!content) return;

    const ro = new ResizeObserver(() => {
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => scrollToEnd("auto"));
    });

    ro.observe(content);
    return () => {
      ro.disconnect();
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    };
  }, [follow, scrollToEnd]);

  return (
    <div
      ref={scrollerRef}
      onScroll={onScroll}
      className={cn(
        "chat-messages min-h-0 flex-1 overflow-y-auto overscroll-contain scroll-smooth",
        "[-webkit-overflow-scrolling:touch]",
        className
      )}
    >
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-5 px-4 py-5 sm:px-6 sm:py-6">
        {children}
        <div ref={endRef} className="h-px w-full shrink-0" aria-hidden />
      </div>
    </div>
  );
}
