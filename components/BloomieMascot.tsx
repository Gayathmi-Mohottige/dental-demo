"use client";

import { motion } from "motion/react";

// Bloomie — a chubby 3D tooth mascot with a pink flower, waving arm,
// a little dance, blinking eyes and a twinkling brand sparkle.
export default function BloomieMascot() {
  return (
    <svg viewBox="0 0 100 100" className="h-14 w-14 overflow-visible">
      <defs>
        <radialGradient id="bloomie-body" cx="36%" cy="26%" r="88%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="58%" stopColor="#f1fbf8" />
          <stop offset="100%" stopColor="#d0ece5" />
        </radialGradient>
        <linearGradient id="bloomie-spark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5aa9e6" />
          <stop offset="100%" stopColor="#10b3a3" />
        </linearGradient>
      </defs>

      {/* contact shadow — squashes as she lands */}
      <motion.ellipse
        cx="50" cy="94" rx="23" ry="3.4" fill="#0f2b30" opacity="0.16"
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
        animate={{ scaleX: [1, 0.82, 1.2, 0.95, 1], opacity: [0.16, 0.1, 0.2, 0.14, 0.16] }}
        transition={{ duration: 1.9, times: [0, 0.28, 0.55, 0.72, 1], repeat: Infinity, repeatDelay: 0.4, ease: "easeInOut" }}
      />

      {/* whole body dances: bounce + squash + sway */}
      <motion.g
        style={{ transformBox: "fill-box", transformOrigin: "50% 90%", willChange: "transform" }}
        animate={{
          y: [0, -11, 0, -4, 0],
          rotate: [0, -6, 5, -2, 0],
          scaleY: [1, 1.07, 0.9, 1.02, 1],
          scaleX: [1, 0.95, 1.1, 0.99, 1],
        }}
        transition={{ duration: 1.9, times: [0, 0.28, 0.55, 0.72, 1], repeat: Infinity, repeatDelay: 0.4, ease: "easeInOut" }}
      >
        {/* left arm (gentle) */}
        <path d="M27 60 C21 64 17 68 15 73" fill="none" stroke="#ffffff" strokeWidth="6.5" strokeLinecap="round" />
        <circle cx="15" cy="73" r="4.2" fill="#ffffff" />

        {/* right arm (waves) — pivots at the shoulder (bbox bottom-left) */}
        <motion.g
          style={{ transformBox: "fill-box", transformOrigin: "left bottom" }}
          animate={{ rotate: [0, -42, -14, -42, 0] }}
          transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 1, ease: "easeInOut" }}
        >
          <path d="M73 57 C81 53 86 50 90 46" fill="none" stroke="#ffffff" strokeWidth="6.5" strokeLinecap="round" />
          <circle cx="90" cy="46" r="4.2" fill="#ffffff" />
        </motion.g>

        {/* chubby tooth body */}
        <path
          d="M50 14 C27 14 18 28 18 45 C18 61 25 71 31 83 C34 90 43 88 45 78 C46 72 48 72 50 72 C52 72 54 72 55 78 C57 88 66 90 69 83 C75 71 82 61 82 45 C82 28 73 14 50 14 Z"
          fill="url(#bloomie-body)"
          stroke="#cfeae3"
          strokeWidth="1"
        />
        {/* glossy shine */}
        <path d="M36 25 C31 30 30 37 31 44 C36 36 42 32 47 30 C45 24 40 22 36 25 Z" fill="#ffffff" opacity="0.85" />

        {/* pink flower on her head */}
        <g transform="translate(34 18)">
          <circle cx="0" cy="-5.2" r="3.4" fill="#ff8fab" />
          <circle cx="4.9" cy="-1.6" r="3.4" fill="#ff8fab" />
          <circle cx="3" cy="4.2" r="3.4" fill="#ff8fab" />
          <circle cx="-3" cy="4.2" r="3.4" fill="#ff8fab" />
          <circle cx="-4.9" cy="-1.6" r="3.4" fill="#ff8fab" />
          <circle cx="0" cy="0" r="2.7" fill="#ffd24d" />
        </g>

        {/* cheeks */}
        <circle cx="32" cy="55" r="6" fill="#ff7a66" opacity="0.4" />
        <circle cx="68" cy="55" r="6" fill="#ff7a66" opacity="0.4" />

        {/* eyes (blink) with little lashes */}
        <motion.g
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
          animate={{ scaleY: [1, 1, 0.12, 1, 1] }}
          transition={{ duration: 3.4, times: [0, 0.86, 0.9, 0.94, 1], repeat: Infinity }}
        >
          <circle cx="41" cy="47" r="4.6" fill="#0f2b30" />
          <circle cx="59" cy="47" r="4.6" fill="#0f2b30" />
          <circle cx="42.6" cy="45.2" r="1.5" fill="#ffffff" />
          <circle cx="60.6" cy="45.2" r="1.5" fill="#ffffff" />
          <path d="M35 43 L37.5 44.5 M41 41.5 L41 43.5" stroke="#0f2b30" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M65 43 L62.5 44.5 M59 41.5 L59 43.5" stroke="#0f2b30" strokeWidth="1.4" strokeLinecap="round" />
        </motion.g>

        {/* smile */}
        <path d="M41 57 Q50 67 59 57" fill="none" stroke="#0f2b30" strokeWidth="3.4" strokeLinecap="round" />
      </motion.g>

      {/* brand sparkle — twinkles top-right */}
      <motion.g
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
        animate={{ scale: [0, 1, 0.9, 0], rotate: [0, 25, -10, 0], opacity: [0, 1, 1, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 0.8, ease: "easeInOut" }}
      >
        <path transform="translate(76 8) scale(0.72)" d="M12 0 C12 6 6 12 0 12 C6 12 12 18 12 24 C12 18 18 12 24 12 C18 12 12 6 12 0 Z" fill="url(#bloomie-spark)" />
      </motion.g>
      <motion.g
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
        animate={{ scale: [0, 1, 0], opacity: [0, 1, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 1.6, delay: 0.6, ease: "easeInOut" }}
      >
        <path transform="translate(12 20) scale(0.4)" d="M12 0 C12 6 6 12 0 12 C6 12 12 18 12 24 C12 18 18 12 24 12 C18 12 12 6 12 0 Z" fill="#f4b71e" />
      </motion.g>
    </svg>
  );
}
