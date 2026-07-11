"use client";

import { useCallback, useEffect, useRef } from "react";
import { useCompanionStore } from "@/hooks/useCompanionStore";
import { EmotionEngine } from "@/lib/companion/emotion";
import type { EmotionType } from "@/types/companion";

export function useEmotionState() {
  const emotion = useCompanionStore((s) => s.emotion);
  const isBlinking = useCompanionStore((s) => s.isBlinking);
  const isWaving = useCompanionStore((s) => s.isWaving);
  const lookAt = useCompanionStore((s) => s.lookAt);
  const definition = EmotionEngine.get(emotion);
  const visuals = EmotionEngine.visuals(emotion);

  return {
    emotion,
    isBlinking,
    isWaving,
    lookAt,
    definition,
    visuals,
    coreColor: definition.coreColor,
    label: definition.label,
  };
}

export function useEmotionActions() {
  const setEmotion = useCompanionStore((s) => s.setEmotion);
  const setBlinking = useCompanionStore((s) => s.setBlinking);
  const setLookAt = useCompanionStore((s) => s.setLookAt);
  const resetToIdle = useCompanionStore((s) => s.resetToIdle);
  const showVoiceBubble = useCompanionStore((s) => s.showVoiceBubble);

  const setThinking = useCallback(() => setEmotion("thinking"), [setEmotion]);
  const setTyping = useCallback(() => setEmotion("typing"), [setEmotion]);
  const setHappy = useCallback(() => setEmotion("happy"), [setEmotion]);
  const setExcited = useCallback(() => setEmotion("excited"), [setEmotion]);
  const setLove = useCallback(() => setEmotion("love"), [setEmotion]);
  const setConfused = useCallback(() => setEmotion("confused"), [setEmotion]);
  const setAngry = useCallback(() => setEmotion("angry"), [setEmotion]);
  const setSleepy = useCallback(() => setEmotion("sleepy"), [setEmotion]);
  const setProud = useCallback(() => setEmotion("proud"), [setEmotion]);
  const setEmbarrassed = useCallback(
    () => setEmotion("embarrassed"),
    [setEmotion]
  );

  const express = useCallback(
    (emotion: EmotionType, withPhrase = false) => {
      setEmotion(emotion);
      if (withPhrase) {
        showVoiceBubble(EmotionEngine.pickPhrase(emotion));
      }
    },
    [setEmotion, showVoiceBubble]
  );

  const syncFromChat = useCallback(
    (status: {
      isThinking?: boolean;
      isStreaming?: boolean;
      hasMessages?: boolean;
    }) => {
      setEmotion(EmotionEngine.fromChatStatus(status));
    },
    [setEmotion]
  );

  return {
    setEmotion: (e: EmotionType) => setEmotion(e),
    setBlinking,
    setLookAt,
    setThinking,
    setTyping,
    setHappy,
    setExcited,
    setLove,
    setConfused,
    setAngry,
    setSleepy,
    setProud,
    setEmbarrassed,
    express,
    syncFromChat,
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
