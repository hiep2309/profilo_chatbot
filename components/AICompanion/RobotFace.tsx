"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { getEmotionVisuals } from "@/components/AICompanion/EmotionEngine";
import {
  robotFloatY,
  robotBreathe,
  robotHover,
  glowPulse,
  platformPulse,
  blinkTransition,
  emotionBodySpring,
  springAppleBounce,
  getRobotFloatKey,
} from "@/components/AICompanion/Animations";
import { useRobotLookSpring } from "@/hooks/useRobotMotion";
import type { EmotionType } from "@/types/companion";
import { cn } from "@/lib/utils";

interface RobotFaceProps {
  emotion: EmotionType;
  isBlinking?: boolean;
  isWaving?: boolean;
  lookAt?: { x: number; y: number } | null;
  size?: "sm" | "md" | "lg";
  className?: string;
  interactive?: boolean;
}

const SIZES = { sm: 80, md: 120, lg: 160 };

function Eye({
  cx,
  shape,
  blinking,
  glow,
}: {
  cx: number;
  shape: string;
  blinking: boolean;
  glow: string;
}) {
  const closed = blinking || shape === "closed";

  if (closed) {
    return (
      <motion.path
        d={`M${cx - 10} 52 Q${cx} 56 ${cx + 10} 52`}
        stroke={glow}
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
        initial={false}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={blinkTransition}
      />
    );
  }

  if (shape === "heart") {
    return (
      <motion.g
        transform={`translate(${cx - 12}, 38)`}
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <path
          d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          fill={glow}
          transform="scale(0.55)"
        />
      </motion.g>
    );
  }

  if (shape === "star") {
    return (
      <motion.text
        x={cx - 8}
        y={56}
        fontSize="18"
        fill={glow}
        animate={{ scale: [1, 1.2, 1], opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 0.8, repeat: Infinity }}
      >
        ✦
      </motion.text>
    );
  }

  if (shape === "angry") {
    return (
      <>
        <motion.ellipse cx={cx} cy={50} rx="9" ry="10" fill={glow} layout transition={blinkTransition} />
        <path d={`M${cx - 14} 42 L${cx - 4} 46`} stroke={glow} strokeWidth="2.5" strokeLinecap="round" />
      </>
    );
  }

  if (shape === "sad") {
    return (
      <>
        <motion.ellipse cx={cx} cy={50} rx="9" ry="10" fill={glow} />
        <path d={`M${cx - 14} 46 L${cx - 4} 42`} stroke={glow} strokeWidth="2.5" strokeLinecap="round" />
      </>
    );
  }

  if (shape === "wide") {
    return (
      <motion.ellipse
        cx={cx}
        cy={50}
        rx="11"
        ry="13"
        fill={glow}
        animate={{ scaleY: [1, 1.06, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
    );
  }

  if (shape === "happy") {
    return (
      <motion.path
        d={`M${cx - 10} 50 Q${cx} 44 ${cx + 10} 50`}
        stroke={glow}
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />
    );
  }

  if (shape === "shy") {
    return (
      <>
        <motion.ellipse cx={cx} cy={50} rx="8" ry="9" fill={glow} opacity={0.85} />
        <ellipse cx={cx + (cx < 60 ? 14 : -14)} cy={58} rx="6" ry="3" fill="#f472b6" opacity={0.5} />
      </>
    );
  }

  return (
    <motion.ellipse
      cx={cx}
      cy={50}
      rx="9"
      ry="11"
      fill={glow}
      animate={{ scaleY: blinking ? 0.12 : 1 }}
      style={{ transformOrigin: `${cx}px 50px` }}
      transition={blinkTransition}
    />
  );
}

function Mouth({ shape, glow }: { shape: string; glow: string }) {
  const paths: Record<string, string> = {
    smile: "M44 68 Q60 78 76 68",
    grin: "M42 66 Q60 82 78 66",
    flat: "M46 72 L74 72",
    frown: "M46 76 Q60 66 74 76",
    open: "M50 68 Q60 80 70 68 Q60 74 50 68",
    o: "M54 68 Q60 76 66 68 Q60 62 54 68",
    pout: "M52 72 Q60 68 68 72",
    sleep: "M52 72 Q60 76 68 72",
  };
  const d = paths[shape] ?? paths.smile;
  return (
    <motion.path
      key={shape}
      d={d}
      stroke={glow}
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
      initial={{ opacity: 0.6, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={emotionBodySpring}
      style={{ transformOrigin: "60px 72px" }}
    />
  );
}

export default function RobotFace({
  emotion,
  isBlinking = false,
  isWaving = false,
  lookAt,
  size = "md",
  className,
  interactive = false,
}: RobotFaceProps) {
  const uid = useId().replace(/:/g, "");
  const reduceMotion = useReducedMotion();
  const visuals = getEmotionVisuals(emotion);
  const dim = SIZES[size];
  const floatKey = getRobotFloatKey(emotion);
  const { transform } = useRobotLookSpring(lookAt);

  const body = (
    <motion.svg
      viewBox="0 0 120 140"
      width={dim}
      height={dim + 20}
      className="relative z-10"
      style={{ transform, willChange: "transform" }}
      animate={{
        rotate: isWaving
          ? [visuals.bodyTilt, visuals.bodyTilt - 8, visuals.bodyTilt + 8, visuals.bodyTilt]
          : visuals.bodyTilt,
      }}
      transition={
        isWaving
          ? { duration: 0.45, repeat: 2, ease: [0.34, 1.2, 0.64, 1] }
          : emotionBodySpring
      }
    >
      <defs>
        <radialGradient id={`body-${uid}`} cx="50%" cy="30%">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </radialGradient>
        <filter id={`glow-${uid}`}>
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <motion.ellipse
        cx="60"
        cy="128"
        rx="28"
        ry="6"
        fill={visuals.glowColor}
        variants={reduceMotion ? undefined : platformPulse}
        animate={reduceMotion ? false : "idle"}
        initial="idle"
        filter={`url(#glow-${uid})`}
      />

      <ellipse cx="60" cy="100" rx="26" ry="22" fill={`url(#body-${uid})`} stroke="#94a3b8" strokeWidth="1" />

      {visuals.crossArms ? (
        <>
          <rect x="28" y="92" width="18" height="6" rx="3" fill="#e2e8f0" transform="rotate(-20 37 95)" />
          <rect x="74" y="92" width="18" height="6" rx="3" fill="#e2e8f0" transform="rotate(20 83 95)" />
        </>
      ) : (
        <>
          <motion.ellipse
            cx={30}
            cy={88}
            rx="8"
            ry="10"
            fill="#e2e8f0"
            animate={
              isWaving
                ? { cx: [30, 22, 26, 22, 30], cy: [88, 76, 80, 76, 88] }
                : { cx: 30, cy: 88 }
            }
            transition={isWaving ? { duration: 0.5, repeat: 2, ...springAppleBounce } : emotionBodySpring}
          />
          <ellipse cx="90" cy="88" rx="8" ry="10" fill="#e2e8f0" />
        </>
      )}

      <circle cx="60" cy="52" r="34" fill={`url(#body-${uid})`} stroke="#94a3b8" strokeWidth="1.5" />

      <line x1="60" y1="18" x2="60" y2="8" stroke="#64748b" strokeWidth="2" />
      <motion.circle
        cx="60"
        cy="6"
        r="4"
        fill={visuals.glowColor}
        filter={`url(#glow-${uid})`}
        animate={
          visuals.antennaPulse && !reduceMotion
            ? { opacity: [0.5, 1, 0.5], scale: [1, 1.15, 1] }
            : { opacity: 0.55 }
        }
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />

      <rect x="32" y="34" width="56" height="40" rx="10" fill="#0f172a" />

      <Eye cx={44} shape={visuals.eyeShape} blinking={isBlinking} glow={visuals.glowColor} />
      <Eye cx={76} shape={visuals.eyeShape} blinking={isBlinking} glow={visuals.glowColor} />

      <Mouth shape={visuals.mouthShape} glow={visuals.glowColor} />

      {visuals.blush && (
        <>
          <motion.ellipse
            cx="38"
            cy="62"
            rx="5"
            ry="3"
            fill="#f472b6"
            opacity={0.4}
            animate={{ opacity: [0.3, 0.55, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.ellipse
            cx="82"
            cy="62"
            rx="5"
            ry="3"
            fill="#f472b6"
            opacity={0.4}
            animate={{ opacity: [0.3, 0.55, 0.3] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
          />
        </>
      )}
      {visuals.tear && (
        <motion.circle
          cx="78"
          cy="58"
          r="2"
          fill="#60a5fa"
          animate={{ y: [0, 10], opacity: [1, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeIn" }}
        />
      )}
      {visuals.sweat && (
        <motion.text
          x="86"
          y="40"
          fontSize="10"
          fill="#60a5fa"
          animate={{ y: [38, 42, 38] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          💧
        </motion.text>
      )}
      {emotion === "sleepy" && !reduceMotion && (
        <motion.text
          x="82"
          y="36"
          fontSize="12"
          fill={visuals.glowColor}
          animate={{ opacity: [0, 1, 0], x: [82, 96, 82] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        >
          z
        </motion.text>
      )}
    </motion.svg>
  );

  const floatLayer = (
    <motion.div
      className="relative flex items-center justify-center"
      variants={reduceMotion ? undefined : robotFloatY}
      animate={reduceMotion ? false : floatKey}
      initial="idle"
      style={{ willChange: "transform" }}
    >
      {!reduceMotion && (
        <motion.div
          className="pointer-events-none absolute inset-0 -m-6 rounded-full bg-blue-500/15 blur-2xl"
          variants={glowPulse}
          animate="idle"
          initial="idle"
          aria-hidden
        />
      )}
      <motion.div
        variants={reduceMotion ? undefined : robotBreathe}
        animate={reduceMotion ? false : "idle"}
        initial="idle"
        style={{ willChange: "transform" }}
      >
        {body}
      </motion.div>
    </motion.div>
  );

  if (interactive) {
    return (
      <motion.div
        className={cn("relative select-none", className)}
        style={{ width: dim, height: dim + 20 }}
        variants={robotHover}
        initial="rest"
        whileHover="hover"
        whileTap="tap"
      >
        {floatLayer}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={cn("relative select-none", className)}
      style={{ width: dim, height: dim + 20 }}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={emotionBodySpring}
    >
      {floatLayer}
    </motion.div>
  );
}
