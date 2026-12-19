"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export function Reveal({
  children,
  delay = 0,
  className = "",
  y = 18,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.65, delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  accent,
  description,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  description?: string;
}) {
  return (
    <div className="mb-12 md:mb-16 max-w-2xl">
      <div className="mb-4 flex items-center gap-3">
        <span className="h-px w-8 bg-accent/60" aria-hidden="true" />
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-inkSubtle">
          {eyebrow}
        </span>
      </div>
      <h2 className="text-3xl font-medium tracking-[-0.03em] text-ink sm:text-4xl md:text-[2.75rem] leading-[1.08]">
        {title}{" "}
        {accent && (
          <span className="font-serif italic font-normal text-accent/95">
            {accent}
          </span>
        )}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-inkMuted sm:text-[17px]">
          {description}
        </p>
      )}
    </div>
  );
}
