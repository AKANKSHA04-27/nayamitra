"use client";

import { motion } from "framer-motion";

export function HeroIllustration() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <svg viewBox="0 0 400 400" className="h-full w-full" aria-hidden>
          <defs>
            <linearGradient id="scrollGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F2C878" />
              <stop offset="100%" stopColor="#E2A63B" />
            </linearGradient>
            <radialGradient id="glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#E2A63B" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#E2A63B" stopOpacity="0" />
            </radialGradient>
          </defs>

          <circle cx="200" cy="200" r="190" fill="url(#glow)" />

          {/* bound palm-leaf manuscript */}
          <g transform="translate(80,120) rotate(-4)">
            <rect x="0" y="0" width="230" height="150" rx="10" fill="#FBF7EF" stroke="#16213A" strokeOpacity="0.15" />
            {Array.from({ length: 6 }).map((_, i) => (
              <line key={i} x1="16" y1={28 + i * 18} x2="214" y2={28 + i * 18} stroke="#16213A" strokeOpacity="0.12" strokeWidth="2" />
            ))}
            <rect x="-6" y="8" width="10" height="134" rx="4" fill="#8C2A21" />
            <rect x="226" y="8" width="10" height="134" rx="4" fill="#8C2A21" />
          </g>

          {/* wax seal / chakra */}
          <motion.g
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "270px 270px" }}
          >
            <circle cx="270" cy="270" r="58" fill="url(#scrollGrad)" />
            {Array.from({ length: 12 }).map((_, i) => {
              const angle = (i / 12) * Math.PI * 2;
              const x1 = 270 + Math.cos(angle) * 40;
              const y1 = 270 + Math.sin(angle) * 40;
              const x2 = 270 + Math.cos(angle) * 52;
              const y2 = 270 + Math.sin(angle) * 52;
              return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#16213A" strokeWidth="3" strokeLinecap="round" strokeOpacity="0.5" />;
            })}
          </motion.g>
          <circle cx="270" cy="270" r="24" fill="#FBF7EF" />
          <path
            d="M270 258 L270 282 M259 264 L281 264 M259 276 L281 276"
            stroke="#16213A"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* floating akshara-inspired curves */}
          <motion.path
            d="M60 90 Q90 60 130 90"
            stroke="#B23A2E"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.path
            d="M300 100 Q330 130 300 160"
            stroke="#2F7A5B"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          />
        </svg>
      </motion.div>
    </div>
  );
}
