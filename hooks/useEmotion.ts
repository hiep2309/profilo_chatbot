"use client";

import { useCallback, useEffect, useRef } from "react";
import { useCompanionStore } from "@/hooks/useCompanionStore";
import type { EmotionType } from "@/types/companion";

export function useEmotionState() {
  const emotion = useCompanionStore((s) => s.emotion);
  const isBlinking = useCompanionStore((s) => s.isBlinking);
  const isWaving = useCompanionStore((s) => s.isWaving);
  const lookAt = useCompanionStore((s) => s.lookAt);
  return { emotion, isBlinking, isWaving, lookAt };
}

export function useEmotionActions() {
  const setEmotion = useCompanionStore((s) => s.setEmotion);
  const setBlinking = useCompanionStore((s) => s.setBlinking);
  const setLookAt = useCompanionStore((s) => s.setLookAt);
  const resetToIdle = useCompanionStore((s) => s.resetToIdle);

  const setThinking = useCallback(() => setEmotion("thinking"), [setEmotion]);
  const setHappy = useCallback(() => setEmotion("happy"), [setEmotion]);

  return {
    setEmotion: (e: EmotionType) => setEmotion(e),
    setBlinking,
    setLookAt,
    setThinking,
    setHappy,
    resetToIdle,
  };
}

/** Mount once at AICompanion root — avoids N blink timers per message. */
export function useEmotionScheduler() {
  const emotion = useCompanionStore((s) => s.emotion);
  const setBlinking = useCompanionStore((s) => s.setBlinking);
  const blinkTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const runBlink = useCallback(
    (double = false) => {
      if (emotion === "sleepy") return;
      setBlinking(true);
      if (blinkTimeout.current) clearTimeout(blinkTimeout.current);
      blinkTimeout.current = setTimeout(() => {
        setBlinking(false);
        if (double) {
          setTimeout(() => {
            setBlinking(true);
            blinkTimeout.current = setTimeout(() => setBlinking(false), 100);
          }, 120);
        }
      }, double ? 110 : 130);
    },
    [emotion, setBlinking]
  );

  useEffect(() => {
    const schedule = () => {
      const delay = 2400 + Math.random() * 2800;
      return setTimeout(() => {
        const double = Math.random() < 0.18;
        runBlink(double);
        intervalRef.current = schedule();
      }, delay);
    };
    const intervalRef = { current: schedule() as ReturnType<typeof setTimeout> };
    return () => {
      clearTimeout(intervalRef.current);
      if (blinkTimeout.current) clearTimeout(blinkTimeout.current);
    };
  }, [emotion, runBlink]);
}

export function useEmotion() {
  return { ...useEmotionState(), ...useEmotionActions() };
}
