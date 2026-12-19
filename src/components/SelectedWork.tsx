"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, MessageCircle, X } from "lucide-react";
import {
  PORTFOLIO_CONFIG,
  buildWhatsAppUrl,
  type CaseStudy,
} from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";

const CATEGORIES = [
  "All",
  "Deployment",
  "Production Support",
  "Release Governance",
  "AI & Automation",
] as const;

type FilterCategory = (typeof CATEGORIES)[number];

export function SelectedWork() {
  const [filter, setFilter] = useState<FilterCategory>("All");
  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(null);

  const studies =
    filter === "All"
      ? PORTFOLIO_CONFIG.caseStudies
      : PORTFOLIO_CONFIG.caseStudies.filter((c) => c.category === filter);

  useEffect(() => {
    if (!activeStudy) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveStudy(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeStudy]);

  return (
    <section id="work" className="hairline-t py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="Selected Work"
              title="Enterprise impact,"
              accent="case by case."
              description="Anonymized summaries of core banking deployments, incident operations, and delivery practices across confidential MNC environments."
            />
          </div>
        </Reveal>

        {/* Interactive filter bar */}
        <Reveal delay={0.08}>
          <div
            className="mb-10 flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter case studies by category"
          >
            {CATEGORIES.map((category) => {
              const selected = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setFilter(category)}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition-all ${
                    selected
                      ? "border border-accent/40 bg-accent/15 text-accent"
                      : "border border-white/[0.08] bg-white/[0.02] text-inkMuted hover:border-white/[0.16] hover:text-ink"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Editorial Case Study Grid */}
        <div className="grid gap-5 md:grid-cols-2">
          {studies.map((study, idx) => (
            <Reveal key={study.id} delay={idx * 0.06} className="h-full">
              <article
                onClick={() => setActiveStudy(study)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveStudy(study);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Read case study: ${study.title}`}
                className="hairline-card group flex h-full cursor-pointer flex-col justify-between rounded-3xl p-7 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs text-inkSubtle">
                      {study.index} — {study.category}
                    </span>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.02] text-inkMuted transition-all duration-300 group-hover:border-accent/40 group-hover:bg-accent/10 group-hover:text-accent">
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-medium leading-snug tracking-[-0.02em] text-ink transition-colors group-hover:text-white sm:text-2xl">
                    {study.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-inkMuted sm:text-[15px]">
                    {study.summary}
                  </p>
                </div>

                <div className="mt-8">
                  <div className="grid grid-cols-3 gap-3 border-t border-white/[0.07] pt-5">
                    {study.metrics.map((m) => (
                      <div key={m.label}>
                        <p className="text-xs font-medium text-ink sm:text-[13px]">
                          {m.value}
                        </p>
                        <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-inkSubtle">
                          {m.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {study.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/[0.07] bg-white/[0.025] px-2.5 py-1 font-mono text-[10px] text-inkSubtle"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {activeStudy && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setActiveStudy(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/[0.12] bg-[#0D0F13] p-6 shadow-2xl sm:p-9"
            >
              <button
                type="button"
                onClick={() => setActiveStudy(null)}
                className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.04] text-inkMuted transition-colors hover:text-ink"
                aria-label="Close case study"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                Case Study {activeStudy.index} · {activeStudy.category}
              </p>

              <h3
                id="case-study-title"
                className="mt-3 pr-10 text-2xl font-medium leading-tight tracking-[-0.02em] text-ink sm:text-3xl"
              >
                {activeStudy.title}
              </h3>

              <p className="mt-2 font-mono text-xs text-inkSubtle">
                {activeStudy.domain}
              </p>

              <div className="mt-6 grid grid-cols-3 gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4">
                {activeStudy.metrics.map((m) => (
                  <div key={m.label}>
                    <p className="text-sm font-medium text-ink">{m.value}</p>
                    <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-inkSubtle">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7 space-y-6 text-sm leading-relaxed text-inkMuted sm:text-[15px]">
                <div>
                  <h4 className="mb-2 font-mono text-[11px] uppercase tracking-[0.16em] text-inkSubtle">
                    The Challenge
                  </h4>
                  <p>{activeStudy.problem}</p>
                </div>

                <div>
                  <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-inkSubtle">
                    Approach & Execution
                  </h4>
                  <ul className="space-y-2.5">
                    {activeStudy.approach.map((step) => (
                      <li key={step} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-accent/85"
                          aria-hidden="true"
                        />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="mb-2 font-mono text-[11px] uppercase tracking-[0.16em] text-inkSubtle">
                    Outcome
                  </h4>
                  <p className="text-ink">{activeStudy.outcome}</p>
                </div>

                <div>
                  <h4 className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-inkSubtle">
                    Core Focus Areas
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeStudy.stack.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/[0.1] bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-inkMuted"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
                <p className="text-xs text-inkSubtle">
                  Need similar reliability for your team?
                </p>
                <a
                  href={buildWhatsAppUrl(
                    `Hi! I read your case study "${activeStudy.title}" and would like to discuss a similar opportunity.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-medium text-[#06120D] transition-colors hover:bg-[#4AE3AA]"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Discuss on WhatsApp</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
