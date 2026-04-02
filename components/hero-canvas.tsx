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
      <div className="absolute inset-x-[12%] top-[16%] h-px bg-gradient-to-r from-transparent via-[var(--color-accent)] to-transparent opacity-70" />
      <div className="absolute inset-y-[12%] right-[18%] w-px bg-gradient-to-b from-transparent via-[var(--color-accent)] to-transparent opacity-35" />
      <div className="absolute bottom-[18%] left-[6%] h-px w-[22rem] bg-gradient-to-r from-[var(--color-accent)] to-transparent opacity-35" />

      {reduceMotion ? (
        <>
          <div className="absolute right-[4%] top-[10%] h-[28rem] w-[28rem] rounded-full border border-[var(--color-border)] opacity-45" />
          <div className="absolute right-[12%] top-[18%] h-[20rem] w-[20rem] rounded-full border border-white/8" />
          <div className="absolute bottom-[12%] right-[26%] h-[10rem] w-[10rem] rounded-full bg-[var(--color-accent-soft)] blur-3xl" />
          <div className="absolute left-[52%] top-[16%] h-[16rem] w-[28rem] -rotate-12 rounded-full border border-white/8 opacity-40" />
        </>
      ) : (
        <>
          <motion.div
            className="absolute right-[4%] top-[10%] h-[28rem] w-[28rem] rounded-full border border-[var(--color-border)] opacity-45"
            animate={{ rotate: 360 }}
            transition={{ repeat: Number.POSITIVE_INFINITY, duration: 30, ease: "linear" }}
          />
          <motion.div
            className="absolute right-[12%] top-[18%] h-[20rem] w-[20rem] rounded-full border border-white/8"
            animate={{ rotate: -360 }}
            transition={{ repeat: Number.POSITIVE_INFINITY, duration: 18, ease: "linear" }}
          />
          <motion.div
            className="absolute left-[52%] top-[16%] h-[16rem] w-[28rem] -rotate-12 rounded-full border border-white/8 opacity-40"
            animate={{
              y: [-10, 18, -10],
              rotate: [-12, -9, -12],
              opacity: [0.24, 0.45, 0.24],
            }}
            transition={{
              repeat: Number.POSITIVE_INFINITY,
              duration: 8.5,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute bottom-[12%] right-[26%] h-[10rem] w-[10rem] rounded-full bg-[var(--color-accent-soft)] blur-3xl"
            animate={{ y: [-16, 18, -16], opacity: [0.4, 0.72, 0.4] }}
            transition={{
              repeat: Number.POSITIVE_INFINITY,
              duration: 7.5,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute inset-y-[10%] left-[58%] w-px bg-gradient-to-b from-transparent via-white/30 to-transparent"
            animate={{ opacity: [0.18, 0.6, 0.18], x: [-10, 12, -10] }}
            transition={{
              repeat: Number.POSITIVE_INFINITY,
              duration: 8,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute bottom-[18%] left-[6%] h-px w-[22rem] bg-gradient-to-r from-[var(--color-accent)] to-transparent opacity-45"
            animate={{ opacity: [0.18, 0.55, 0.18], scaleX: [0.92, 1.04, 0.92] }}
            transition={{
              repeat: Number.POSITIVE_INFINITY,
              duration: 6.5,
              ease: "easeInOut",
            }}
          />
        </>
      )}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_74%_18%,rgba(213,227,237,0.1),transparent_20%),radial-gradient(circle_at_22%_78%,rgba(213,227,237,0.05),transparent_18%),linear-gradient(180deg,rgba(5,5,5,0.1),rgba(5,5,5,0.72))]" />
    </div>
  );
}
