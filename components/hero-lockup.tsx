"use client";

import { motion, useReducedMotion } from "framer-motion";

type HeroLockupProps = {
  eyebrow: string;
  title: string;
  summary: string;
  notes: string[];
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
};

const revealEase = [0.22, 1, 0.36, 1] as const;

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: revealEase,
    },
  },
};

export function HeroLockup({
  eyebrow,
  title,
  summary,
  notes,
  primaryCta,
  secondaryCta,
}: HeroLockupProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return (
      <div className="space-y-10">
        <div className="space-y-8">
          <div className="eyebrow">{eyebrow}</div>
          <div className="space-y-6">
            <h1 className="balanced max-w-5xl text-[clamp(4.5rem,12vw,9rem)] font-semibold leading-[0.82] tracking-[-0.1em] text-[var(--color-bone)]">
              {title}
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-[var(--color-mist)] sm:text-xl">
              {summary}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              className="solid-button inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-medium tracking-[0.04em]"
              href={primaryCta.href}
            >
              {primaryCta.label}
            </a>
            <a
              className="outline-button inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-medium tracking-[0.04em] text-[var(--color-bone)]"
              href={secondaryCta.href}
            >
              {secondaryCta.label}
            </a>
          </div>
        </div>

        <div className="grid gap-4 border-t border-[var(--color-border)] pt-5 text-sm text-[var(--color-mist)] sm:grid-cols-3">
          {notes.map((note) => (
            <p key={note}>{note}</p>
          ))}
        </div>
      </div>
    );
  }

  return (
    <motion.div
      animate="show"
      className="space-y-10"
      initial="hidden"
      variants={containerVariants}
    >
      <div className="space-y-8">
        <motion.div className="eyebrow" variants={itemVariants}>
          {eyebrow}
        </motion.div>

        <div className="space-y-6">
          <motion.h1
            className="balanced max-w-5xl text-[clamp(4.5rem,12vw,9rem)] font-semibold leading-[0.82] tracking-[-0.1em] text-[var(--color-bone)]"
            variants={itemVariants}
          >
            {title}
          </motion.h1>
          <motion.p
            className="max-w-2xl text-lg leading-8 text-[var(--color-mist)] sm:text-xl"
            variants={itemVariants}
          >
            {summary}
          </motion.p>
        </div>

        <motion.div className="flex flex-col gap-3 sm:flex-row" variants={itemVariants}>
          <a
            className="solid-button inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-medium tracking-[0.04em]"
            href={primaryCta.href}
          >
            {primaryCta.label}
          </a>
          <a
            className="outline-button inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-medium tracking-[0.04em] text-[var(--color-bone)]"
            href={secondaryCta.href}
          >
            {secondaryCta.label}
          </a>
        </motion.div>
      </div>

      <motion.div
        className="grid gap-4 border-t border-[var(--color-border)] pt-5 text-sm text-[var(--color-mist)] sm:grid-cols-3"
        variants={itemVariants}
      >
        {notes.map((note) => (
          <p key={note}>{note}</p>
        ))}
      </motion.div>
    </motion.div>
  );
}
