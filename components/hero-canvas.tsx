"use client";

import { motion, useReducedMotion } from "framer-motion";

export function HeroCanvas() {
  const reduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="hero-halo" />
      <div className="absolute inset-x-[18%] top-[14%] h-px bg-gradient-to-r from-transparent via-[var(--color-accent)] to-transparent opacity-60" />
      <div className="absolute inset-y-[18%] right-[20%] w-px bg-gradient-to-b from-transparent via-[var(--color-accent)] to-transparent opacity-35" />

      {reduceMotion ? (
        <>
          <div className="absolute right-[8%] top-[16%] h-[22rem] w-[22rem] rounded-full border border-[var(--color-border)] opacity-50" />
          <div className="absolute bottom-[16%] right-[24%] h-[9rem] w-[9rem] rounded-full bg-[var(--color-accent-soft)] blur-3xl" />
        </>
      ) : (
        <>
          <motion.div
            className="absolute right-[8%] top-[16%] h-[22rem] w-[22rem] rounded-full border border-[var(--color-border)] opacity-50"
            animate={{ rotate: 360 }}
            transition={{ repeat: Number.POSITIVE_INFINITY, duration: 24, ease: "linear" }}
          />
          <motion.div
            className="absolute right-[10%] top-[18%] h-[18rem] w-[18rem] rounded-full border border-white/8"
            animate={{ rotate: -360 }}
            transition={{ repeat: Number.POSITIVE_INFINITY, duration: 18, ease: "linear" }}
          />
          <motion.div
            className="absolute bottom-[16%] right-[24%] h-[9rem] w-[9rem] rounded-full bg-[var(--color-accent-soft)] blur-3xl"
            animate={{ y: [-16, 18, -16], opacity: [0.4, 0.72, 0.4] }}
            transition={{
              repeat: Number.POSITIVE_INFINITY,
              duration: 7.5,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute inset-y-[8%] left-[54%] w-px bg-gradient-to-b from-transparent via-white/30 to-transparent"
            animate={{ opacity: [0.18, 0.6, 0.18], x: [-10, 12, -10] }}
            transition={{
              repeat: Number.POSITIVE_INFINITY,
              duration: 8,
              ease: "easeInOut",
            }}
          />
        </>
      )}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_18%,rgba(213,227,237,0.08),transparent_20%),linear-gradient(180deg,rgba(5,5,5,0.1),rgba(5,5,5,0.6))]" />
    </div>
  );
}
