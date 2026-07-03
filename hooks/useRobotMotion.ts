"use client";

import { useEffect } from "react";
import { useSpring, useMotionTemplate, useReducedMotion } from "framer-motion";

const SPRING = { stiffness: 380, damping: 32, mass: 0.9 };

export function useRobotLookSpring(lookAt: { x: number; y: number } | null | undefined) {
  const reduceMotion = useReducedMotion();

  const targetRotateY = lookAt ? Math.max(-14, Math.min(14, (lookAt.x - 0.5) * 28)) : 0;
  const targetRotateX = lookAt ? Math.max(-10, Math.min(10, (lookAt.y - 0.5) * -18)) : 0;

  const rotateY = useSpring(0, SPRING);
  const rotateX = useSpring(0, SPRING);

  useEffect(() => {
    if (reduceMotion) {
      rotateY.set(0);
      rotateX.set(0);
      return;
    }
    rotateY.set(targetRotateY);
    rotateX.set(targetRotateX);
  }, [targetRotateX, targetRotateY, rotateX, rotateY, reduceMotion]);

  const transform = useMotionTemplate`perspective(520px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

  return { transform, rotateX, rotateY };
}

export function useMotionPreference() {
  const reduceMotion = useReducedMotion();
  return { reduceMotion: !!reduceMotion };
}
