"use client";

import { Layers, Shield, GitBranch, Cpu } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";

const ICONS = [Layers, Shield, GitBranch, Cpu];

export function Capabilities() {
  return (
    <section id="capabilities" className="hairline-t py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Capabilities"
            title="Built for reliability,"
            accent="not logo soup."
            description="Technical strengths grouped around the real outcomes enterprise teams hire for — stable rollouts, calm incident response, and modern remote operations."
          />
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2">
          {PORTFOLIO_CONFIG.capabilities.map((group, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <Reveal key={group.id} delay={idx * 0.06} className="h-full">
                <div className="hairline-card h-full rounded-3xl p-7 sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/[0.1] bg-white/[0.03] text-accent">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs text-inkSubtle">
                      {group.index}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-medium tracking-[-0.02em] text-ink">
                    {group.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-inkMuted">
                    {group.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-white/[0.07] pt-5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 text-sm text-inkMuted"
                      >
                        <span
                          className="h-1 w-1 rounded-full bg-accent/80"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Working Principles strip */}
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {PORTFOLIO_CONFIG.workingPrinciples.map((principle, idx) => (
            <Reveal key={principle.label} delay={idx * 0.08}>
              <div className="border-t border-white/[0.1] pt-5">
                <span className="font-mono text-[11px] text-accent">
                  {principle.label}
                </span>
                <h4 className="mt-2 text-base font-medium text-ink">
                  {principle.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-inkSubtle">
                  {principle.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
