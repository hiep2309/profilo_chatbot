"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { getEmotionVisuals } from "@/lib/companion/emotion";
import {
  robotFloatY,
  robotBreathe,
  robotHover,
  blinkTransition,
  emotionBodySpring,
  springAppleBounce,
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

/** Soft peach bun mascot — matches portfolio companion look */
const SIZES = { sm: 72, md: 108, lg: 148 };
const EYE_Y = 72;
const LEFT_EYE_X = 44;
const RIGHT_EYE_X = 76;

function Eye({
  cx,
  shape,
  blinking,
  accent,
}: {
  cx: number;
  shape: string;
  blinking: boolean;
  accent: string;
}) {
  const closed = blinking || shape === "closed";

  if (closed) {
    return (
      <motion.path
        d={`M${cx - 10} ${EYE_Y} Q${cx} ${EYE_Y + 4} ${cx + 10} ${EYE_Y}`}
        stroke="#2A1810"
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
        transform={`translate(${cx - 11}, ${EYE_Y - 12})`}
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <path
          d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          fill={accent}
          transform="scale(0.55)"
        />
      </motion.g>
    );
  }

  if (shape === "star") {
    return (
      <motion.text
        x={cx - 7}
        y={EYE_Y + 5}
        fontSize="18"
        fill={accent}
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 0.8, repeat: Infinity }}
      >
        ✦
      </motion.text>
    );
  }

  if (shape === "angry") {
    return (
      <>
        <ellipse cx={cx} cy={EYE_Y} rx="11" ry="13" fill="#1A100C" />
        <circle cx={cx + 3.5} cy={EYE_Y - 4} r="3.5" fill="white" opacity="0.9" />
        <path
          d={`M${cx - 14} ${EYE_Y - 14} L${cx - 2} ${EYE_Y - 9}`}
          stroke="#2A1810"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </>
    );
  }

  if (shape === "sad") {
    return (
      <>
        <ellipse cx={cx} cy={EYE_Y} rx="11" ry="13" fill="#1A100C" />
        <circle cx={cx + 3.5} cy={EYE_Y - 4} r="3.5" fill="white" opacity="0.9" />
        <path
          d={`M${cx - 14} ${EYE_Y - 9} L${cx - 2} ${EYE_Y - 14}`}
          stroke="#2A1810"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </>
    );
  }

  if (shape === "wide") {
    return (
      <motion.g animate={{ scaleY: [1, 1.06, 1] }} transition={{ duration: 2, repeat: Infinity }}>
        <ellipse cx={cx} cy={EYE_Y} rx="13" ry="15" fill="#1A100C" />
        <circle cx={cx + 4} cy={EYE_Y - 5} r="4.5" fill="white" opacity="0.95" />
        <circle cx={cx - 3} cy={EYE_Y + 5} r="2" fill="white" opacity="0.35" />
      </motion.g>
    );
  }

  if (shape === "happy") {
    return (
      <path
        d={`M${cx - 11} ${EYE_Y + 1} Q${cx} ${EYE_Y - 9} ${cx + 11} ${EYE_Y + 1}`}
        stroke="#2A1810"
        strokeWidth="3.5"
        fill="none"
        strokeLinecap="round"
      />
    );
  }

  if (shape === "shy") {
    return (
      <>
        <ellipse cx={cx} cy={EYE_Y} rx="10" ry="12" fill="#1A100C" opacity={0.9} />
        <circle cx={cx + 3} cy={EYE_Y - 3} r="3" fill="white" opacity="0.85" />
      </>
    );
  }

  if (shape === "focus") {
    return (
      <motion.g
        animate={{ scaleY: [1, 0.92, 1] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
      >
        <ellipse cx={cx} cy={EYE_Y} rx="11" ry="12" fill="#1A100C" />
        <circle cx={cx + 3.5} cy={EYE_Y - 3.5} r="3.2" fill="white" opacity="0.95" />
        <circle cx={cx} cy={EYE_Y + 1} r="2.2" fill={accent} opacity="0.55" />
      </motion.g>
    );
  }

  /* Default: big glossy eyes like the reference */
  return (
    <g>
      <motion.ellipse
        cx={cx}
        cy={EYE_Y}
        rx="11.5"
        ry="13.5"
        fill="#1A100C"
        animate={{ scaleY: blinking ? 0.08 : 1 }}
        style={{ transformOrigin: `${cx}px ${EYE_Y}px` }}
        transition={blinkTransition}
      />
      <circle cx={cx + 4} cy={EYE_Y - 4.5} r="4.2" fill="white" opacity="0.95" />
      <circle cx={cx - 3} cy={EYE_Y + 4} r="2" fill="white" opacity="0.3" />
    </g>
  );
}

function Mouth({ shape }: { shape: string; accent: string }) {
  const strokes: Record<string, string> = {
    smile: "M50 90 Q60 97 70 90",
    grin: "M48 88 Q60 100 72 88",
    flat: "M52 92 L68 92",
    frown: "M52 96 Q60 88 68 96",
    open: "M52 88 Q60 98 68 88",
    o: "M55 88 Q60 95 65 88 Q60 83 55 88",
    pout: "M54 92 Q60 88 66 92",
    sleep: "M54 92 Q60 95 66 92",
    smirk: "M52 91 Q60 96 70 89",
  };
  const d = strokes[shape] ?? strokes.smile;

  if (shape === "open" || shape === "o") {
    return (
      <motion.ellipse
        key={shape}
        cx="60"
        cy="92"
        rx="7"
        ry="5"
        fill="#FF8FAB"
        initial={{ opacity: 0.7, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={emotionBodySpring}
      />
    );
  }

  return (
    <motion.path
      key={shape}
      d={d}
      stroke="#C45C26"
      strokeWidth="2.5"
      fill="none"
      strokeLinecap="round"
      initial={{ opacity: 0.7, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={emotionBodySpring}
      style={{ transformOrigin: "60px 92px" }}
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
  const floatKey = visuals.floatKey;
  const { transform } = useRobotLookSpring(lookAt);
  const glow = visuals.glow;

  const body = (
    <motion.svg
      viewBox="0 0 120 128"
      width={dim}
      height={dim}
      className="relative z-10 drop-shadow-sm"
      style={{ transform, willChange: "transform" }}
      animate={{
        rotate: isWaving
          ? [visuals.bodyTilt, visuals.bodyTilt - 5, visuals.bodyTilt + 5, visuals.bodyTilt]
          : visuals.bodyTilt,
      }}
      transition={
        isWaving
          ? { duration: 0.45, repeat: 2, ease: [0.34, 1.2, 0.64, 1] }
          : emotionBodySpring
      }
    >
      <defs>
        <radialGradient id={`body-${uid}`} cx="42%" cy="32%">
          <stop offset="0%" stopColor="#FFF8F0" />
          <stop offset="45%" stopColor="#FFD9B0" />
          <stop offset="100%" stopColor="#F5B87A" />
        </radialGradient>
        <radialGradient id={`hair-${uid}`} cx="50%" cy="35%">
          <stop offset="0%" stopColor="#5D4037" />
          <stop offset="100%" stopColor="#3E2723" />
        </radialGradient>
        <radialGradient id={`arm-${uid}`} cx="40%" cy="30%">
          <stop offset="0%" stopColor="#FFE8CC" />
          <stop offset="100%" stopColor="#F5C48A" />
        </radialGradient>
      </defs>

      {/* Soft peach body — egg / bun shape */}
      <ellipse cx="60" cy="78" rx="40" ry="42" fill={`url(#body-${uid})`} />

      {/* Tiny nub arms */}
      {visuals.crossArms ? (
        <>
          <ellipse cx="46" cy="98" rx="11" ry="7" fill={`url(#arm-${uid})`} transform="rotate(-28 46 98)" />
          <ellipse cx="74" cy="98" rx="11" ry="7" fill={`url(#arm-${uid})`} transform="rotate(28 74 98)" />
        </>
      ) : (
        <>
          <motion.ellipse
            cx={22}
            cy={90}
            rx="9"
            ry="11"
            fill={`url(#arm-${uid})`}
            animate={
              isWaving
                ? { cx: [22, 14, 18, 14, 22], cy: [90, 76, 80, 76, 90] }
                : { cx: 22, cy: 90 }
            }
            transition={isWaving ? { duration: 0.5, repeat: 2, ...springAppleBounce } : emotionBodySpring}
          />
          <ellipse cx="98" cy="90" rx="9" ry="11" fill={`url(#arm-${uid})`} />
        </>
      )}

      {/* Mushroom / pompadour hair cap */}
      <ellipse cx="60" cy="38" rx="34" ry="28" fill={`url(#hair-${uid})`} />
      {/* Soft fringe overlapping forehead */}
      <path
        d="M28 48 C32 58, 48 62, 60 60 C72 62, 88 58, 92 48 C88 52, 74 54, 60 52 C46 54, 32 52, 28 48Z"
        fill="#4E342E"
      />

      <Eye
        cx={LEFT_EYE_X}
        shape={visuals.eyes.shape}
        blinking={isBlinking}
        accent={visuals.coreColor}
      />
      <Eye
        cx={RIGHT_EYE_X}
        shape={visuals.eyes.shape}
        blinking={isBlinking}
        accent={visuals.coreColor}
      />

      <Mouth shape={visuals.mouthShape} accent={visuals.coreColor} />

      {/* Soft circular blush — always on like reference */}
      <ellipse cx="32" cy="86" rx="8" ry="5" fill="#FDA4AF" opacity={visuals.blush ? 0.55 : 0.38} />
      <ellipse cx="88" cy="86" rx="8" ry="5" fill="#FDA4AF" opacity={visuals.blush ? 0.55 : 0.38} />

      {visuals.tear && (
        <motion.circle
          cx="82"
          cy="78"
          r="2.5"
          fill="#60a5fa"
          animate={{ y: [0, 12], opacity: [1, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeIn" }}
        />
      )}
      {visuals.sweat && (
        <motion.text
          x="90"
          y="56"
          fontSize="10"
          fill="#60a5fa"
          animate={{ y: [54, 58, 54] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          💧
        </motion.text>
      )}
      {visuals.showZzz && !reduceMotion && (
        <motion.text
          x="86"
          y="50"
          fontSize="12"
          fill={visuals.coreColor}
          animate={{ opacity: [0, 1, 0], x: [86, 100, 86] }}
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
          className="pointer-events-none absolute inset-0 -m-5 rounded-full blur-2xl"
          style={{ backgroundColor: glow.color }}
          animate={{
            opacity: [glow.opacity * 0.7, glow.opacity, glow.opacity * 0.75],
            scale: [1, glow.pulseScale, 1],
          }}
          transition={{
            duration: glow.pulseDuration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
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
        style={{ width: dim, height: dim }}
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
      style={{ width: dim, height: dim }}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={emotionBodySpring}
    >
      {floatLayer}
    </motion.div>
  );
}
