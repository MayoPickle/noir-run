"use client";

import { motion, useReducedMotion } from "framer-motion";

const orbitTransition = {
  repeat: Number.POSITIVE_INFINITY,
  duration: 22,
  ease: "linear",
} as const;

const pulseTransition = {
  repeat: Number.POSITIVE_INFINITY,
  duration: 7.5,
  ease: "easeInOut",
} as const;

const sweepTransition = {
  repeat: Number.POSITIVE_INFINITY,
  duration: 8.5,
  ease: "easeInOut",
} as const;

export function SecurityHeroVisual() {
  const reduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="security-visual-shell pointer-events-none absolute inset-0"
    >
      <div className="security-visual-grid" />
      <div className="security-visual-glow" />
      <div className="security-visual-word">trust</div>

      <div className="security-visual-header">
        <div className="space-y-2">
          <p className="hero-side-kicker">security practice</p>
          <p className="hero-side-copy max-w-[17rem]">
            Clear controls, measured access, and a reporting path that is easy
            to use.
          </p>
        </div>
        <div className="status-pill">operational</div>
      </div>

      <div className="security-visual-core">
        {reduceMotion ? (
          <>
            <div className="security-orbit security-orbit-outer" />
            <div className="security-orbit security-orbit-inner" />
            <div className="security-pulse-node security-pulse-node-a" />
            <div className="security-pulse-node security-pulse-node-b" />
            <div className="security-scan-line" />
          </>
        ) : (
          <>
            <motion.div
              animate={{ rotate: 360 }}
              className="security-orbit security-orbit-outer"
              transition={orbitTransition}
            />
            <motion.div
              animate={{ rotate: -360 }}
              className="security-orbit security-orbit-inner"
              transition={{ ...orbitTransition, duration: 15 }}
            />
            <motion.div
              animate={{ opacity: [0.24, 0.82, 0.24], scale: [0.92, 1.08, 0.92] }}
              className="security-pulse-node security-pulse-node-a"
              transition={pulseTransition}
            />
            <motion.div
              animate={{ opacity: [0.2, 0.68, 0.2], y: [-8, 12, -8] }}
              className="security-pulse-node security-pulse-node-b"
              transition={{ ...pulseTransition, duration: 6.25 }}
            />
            <motion.div
              animate={{ opacity: [0.18, 0.62, 0.18], x: [-18, 18, -18] }}
              className="security-scan-line"
              transition={sweepTransition}
            />
          </>
        )}
      </div>

      <div className="security-visual-footer">
        <div className="security-signal-row">
          <span>transport</span>
          <span>encrypted in transit</span>
        </div>
        <div className="security-signal-row">
          <span>access</span>
          <span>scoped and reviewable</span>
        </div>
        <div className="security-signal-row">
          <span>signals</span>
          <span>logs and monitoring</span>
        </div>
      </div>
    </div>
  );
}
