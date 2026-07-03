"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface UseLongPressOptions {
  onLongPress: () => void;
  onClick?: () => void;
  threshold?: number;
  disabled?: boolean;
}

export function useLongPress({
  onLongPress,
  onClick,
  threshold = 600,
  disabled = false,
}: UseLongPressOptions) {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const startRef = useRef(0);
  const longPressedRef = useRef(false);
  const [progress, setProgress] = useState(0);
  const rafRef = useRef<number | null>(null);

  const clear = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    timerRef.current = null;
    rafRef.current = null;
    setProgress(0);
  }, []);

  const updateProgress = useCallback(() => {
    const elapsed = Date.now() - startRef.current;
    setProgress(Math.min(1, elapsed / threshold));
    if (elapsed < threshold) {
      rafRef.current = requestAnimationFrame(updateProgress);
    }
  }, [threshold]);

  const start = useCallback(
    (e: React.PointerEvent) => {
      if (disabled) return;
      longPressedRef.current = false;
      startRef.current = Date.now();
      setProgress(0);
      rafRef.current = requestAnimationFrame(updateProgress);
      timerRef.current = setTimeout(() => {
        longPressedRef.current = true;
        setProgress(1);
        onLongPress();
        if (navigator.vibrate) navigator.vibrate(20);
      }, threshold);
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    [disabled, onLongPress, threshold, updateProgress]
  );

  const end = useCallback(() => {
    const wasLong = longPressedRef.current;
    clear();
    if (!wasLong && !disabled) onClick?.();
  }, [clear, disabled, onClick]);

  const cancel = useCallback(() => {
    longPressedRef.current = false;
    clear();
  }, [clear]);

  useEffect(() => () => clear(), [clear]);

  return {
    progress,
    isHolding: progress > 0 && progress < 1,
    handlers: {
      onPointerDown: start,
      onPointerUp: end,
      onPointerLeave: cancel,
      onPointerCancel: cancel,
    },
  };
}
