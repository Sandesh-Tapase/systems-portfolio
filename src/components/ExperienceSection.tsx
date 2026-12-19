"use client";

import { Award, GraduationCap, Lock, Sparkles, Users } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";

export function ExperienceSection() {
  const { experience, award, education, certifications, mentorship } =
    PORTFOLIO_CONFIG;

  return (
    <section id="experience" className="hairline-t py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Experience & Background"
            title="Five-plus years across"
            accent="enterprise & startups."
            description="Employer and client names stay confidential. The focus stays on systems shipped, domains mastered, and measurable engineering leverage."
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Main Experience Card */}
          <Reveal className="lg:col-span-8">
            {experience.map((item) => (
              <div
                key={item.role}
                className="hairline-card h-full rounded-3xl p-7 sm:p-9"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3.5 py-1 font-mono text-[11px] text-accent">
                    {item.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-inkSubtle">
                    <Lock className="h-3 w-3" aria-hidden="true" />
                    Confidential Clients
                  </span>
                </div>

                <h3 className="mt-6 text-2xl font-medium tracking-[-0.02em] text-ink">
                  {item.role}
                </h3>
                <p className="mt-1.5 text-sm text-inkMuted">
                  {item.organization} ·{" "}
                  <span className="text-inkSubtle">{item.engagement}</span>
                </p>

                <ul className="mt-7 space-y-4 border-t border-white/[0.08] pt-6">
                  {item.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3.5 text-sm leading-relaxed text-inkMuted sm:text-[15px]"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </Reveal>

          {/* Right column: Award + Education + Mentorship */}
          <div className="flex flex-col gap-5 lg:col-span-4">
            <Reveal delay={0.08}>
              <div className="hairline-card rounded-3xl p-6 sm:p-7">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-inkSubtle">
                  Recognition
                </p>
                <h3 className="mt-1.5 text-lg font-medium text-ink">
                  {award.title}
                </h3>
                <p className="mt-0.5 text-xs text-accent/90">{award.subtitle}</p>
                <p className="mt-3 text-sm leading-relaxed text-inkMuted">
                  {award.description}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="hairline-card rounded-3xl p-6 sm:p-7">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.03] text-ink">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-inkSubtle">
                  Education
                </p>
                <h3 className="mt-1.5 text-base font-medium leading-snug text-ink">
                  {education.degree}
                </h3>
                <p className="mt-1 text-xs text-inkSubtle">{education.region}</p>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="hairline-card rounded-3xl p-6 sm:p-7">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.03] text-ink">
                  <Users className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-inkSubtle">
                  Leadership
                </p>
                <h3 className="mt-1.5 text-base font-medium text-ink">
                  {mentorship.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-inkMuted">
                  {mentorship.description}
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Continuous Learning & Certifications Roadmap */}
        <Reveal delay={0.12}>
          <div className="mt-6 rounded-3xl border border-white/[0.08] bg-[#0B0D11] p-7 sm:p-8">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2.5">
                <Sparkles className="h-4 w-4 text-accent" aria-hidden="true" />
                <h3 className="text-base font-medium text-ink">
                  Cloud, AI & Engineering Tracks
                </h3>
              </div>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-inkSubtle">
                AI Agents · Cloud Scale
              </span>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {certifications.map((cert) => (
                <div
                  key={cert.name}
                  className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] ${
                        cert.status === "In Progress" || cert.status === "Active"
                          ? "border border-accent/35 bg-accent/10 text-accent"
                          : "border border-white/[0.1] bg-white/[0.03] text-inkSubtle"
                      }`}
                    >
                      {cert.status}
                    </span>
                  </div>
                  <p className="mt-3 text-sm font-medium text-ink">{cert.name}</p>
                  <p className="mt-1 text-xs text-inkSubtle">{cert.issuer}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
