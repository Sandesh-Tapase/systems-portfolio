"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDownRight, MessageCircle, ShieldCheck, Globe2, Terminal } from "lucide-react";
import { PORTFOLIO_CONFIG, buildWhatsAppUrl } from "@/data/portfolio";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const { identity, metrics } = PORTFOLIO_CONFIG;

  return (
    <section className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-24 lg:pt-40">
      {/* Subtle architectural depth */}
      <div
        className="pointer-events-none absolute inset-0 bg-architect-grid opacity-60 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_20%,#000_35%,transparent_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-radial-vignette"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial copy */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/[0.1] bg-white/[0.03] px-3.5 py-1.5 backdrop-blur-sm"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-65" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-inkMuted">
                {identity.availabilityLabel}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
              className="text-[2.6rem] font-medium leading-[1.03] tracking-[-0.04em] text-ink sm:text-6xl lg:text-[4.35rem]"
            >
              {identity.headlineStart}{" "}
              <span className="font-serif italic font-normal text-accent">
                {identity.headlineAccent}
              </span>{" "}
              {identity.headlineEnd}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: EASE }}
              className="mt-7 max-w-2xl text-base leading-relaxed text-inkMuted sm:text-lg"
            >
              {identity.subheadline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: EASE }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-full bg-accent px-6 py-3 text-sm font-medium text-[#06120D] transition-all hover:bg-[#4AE3AA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
              >
                <MessageCircle className="h-4 w-4 transition-transform group-hover:scale-105" />
                <span>Connect on WhatsApp</span>
              </a>

              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.03] px-6 py-3 text-sm font-medium text-ink transition-all hover:border-white/[0.28] hover:bg-white/[0.06]"
              >
                <span>View Case Studies</span>
                <ArrowDownRight className="h-4 w-4 text-inkMuted transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-ink" />
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.34, ease: EASE }}
              className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-inkSubtle"
            >
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-accent/80" aria-hidden="true" />
                <span>Banking · Logistics · E-Commerce · AI</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Globe2 className="h-3.5 w-3.5 text-inkSubtle" aria-hidden="true" />
                <span>{identity.location}</span>
              </span>
            </motion.div>
          </div>

          {/* Right editorial portrait / confidential profile card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.18, ease: EASE }}
            className="lg:col-span-4"
          >
            <div className="hairline-card relative mx-auto max-w-sm overflow-hidden rounded-3xl p-2 lg:max-w-none">
              {identity.profileImage ? (
                <div className="relative aspect-square w-full overflow-hidden rounded-[20px] bg-surface sm:aspect-[4/4.3]">
                  <Image
                    src={identity.profileImage}
                    alt={identity.profileImageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 90vw, 360px"
                    className="object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#08090A]/92 via-[#08090A]/45 to-transparent p-5">
                    <div className="flex items-end justify-between gap-2">
                      <div>
                        <p className="text-sm font-medium tracking-tight text-white">
                          {identity.displayName}
                        </p>
                        <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                          Software & AI Agent Dev
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/35 bg-[#08090A]/75 px-2.5 py-1 font-mono text-[10px] text-accent backdrop-blur-sm">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                        5+ Yrs
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="relative flex aspect-[4/4.6] flex-col justify-between overflow-hidden rounded-[20px] border border-white/[0.06] bg-[#0B0D11] p-6">
                  {/* Top subtle terminal header */}
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-inkSubtle">
                      <Terminal className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      PROFILE.SYS
                    </span>
                    <span className="rounded-full border border-accent/25 bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] text-accent">
                      ACTIVE
                    </span>
                  </div>

                  {/* Architectural monogram center */}
                  <div className="relative my-auto flex flex-col items-center py-6 text-center">
                    <div className="relative flex h-24 w-24 items-center justify-center rounded-2xl border border-white/[0.12] bg-gradient-to-br from-white/[0.06] to-transparent shadow-[0_0_50px_rgba(52,211,153,0.08)]">
                      <span className="font-serif text-5xl italic text-ink">
                        {identity.brandMark}
                      </span>
                      <span
                        className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full border-2 border-[#0B0D11] bg-accent"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-6 text-sm font-medium text-ink">
                      {identity.displayName}
                    </p>
                    <p className="mt-1 max-w-[210px] text-xs leading-relaxed text-inkSubtle">
                      {identity.roleTitle}
                    </p>
                  </div>

                  {/* Bottom metadata */}
                  <div className="space-y-2 border-t border-white/[0.06] pt-4 font-mono text-[11px]">
                    <div className="flex items-center justify-between">
                      <span className="text-inkSubtle">Experience</span>
                      <span className="text-ink">5+ Years (MNC)</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-inkSubtle">Identity</span>
                      <span className="text-accent">Protected Demo</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-inkSubtle">Domain</span>
                      <span className="text-inkMuted">Core Banking IT</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* High-impact metrics strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.36, ease: EASE }}
          className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] md:mt-20 md:grid-cols-4"
        >
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="bg-[#0B0C0F] px-5 py-6 transition-colors hover:bg-[#101217] sm:px-7"
            >
              <p className="text-2xl font-medium tracking-[-0.03em] text-ink sm:text-3xl">
                {metric.value}
              </p>
              <p className="mt-1.5 text-xs font-medium text-inkMuted sm:text-sm">
                {metric.label}
              </p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-inkSubtle">
                {metric.detail}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
