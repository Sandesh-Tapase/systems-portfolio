"use client";

import { useState, type FormEvent } from "react";
import {
  Check,
  Copy,
  MessageCircle,
  ArrowUpRight,
  Clock,
  ShieldCheck,
} from "lucide-react";
import { PORTFOLIO_CONFIG, buildWhatsAppUrl } from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";

export function ContactSection() {
  const { contact, identity } = PORTFOLIO_CONFIG;

  const [visitorName, setVisitorName] = useState("");
  const [topic, setTopic] = useState(contact.engagementTypes[0]);
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const composedMessage = (() => {
    const greeting = visitorName.trim()
      ? `Hi! I'm ${visitorName.trim()}.`
      : "Hi!";
    const body = message.trim()
      ? message.trim()
      : "I reviewed your portfolio and would love to discuss how we can work together.";
    return `${greeting}\nTopic: ${topic}\n\n${body}`;
  })();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const url = buildWhatsAppUrl(composedMessage);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="hairline-t pt-24 pb-16 sm:pt-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left copy */}
          <Reveal className="lg:col-span-5">
            <SectionHeader
              eyebrow="Direct Connect"
              title="Start a chat on"
              accent="WhatsApp."
              description="Skip slow contact forms and inbox clutter. Compose a quick note and it opens straight in WhatsApp — ready to send."
            />

            <div className="space-y-4">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-accent/30 bg-accent/10 p-5 transition-all hover:border-accent/60 hover:bg-accent/15"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-[#06120D]">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-ink">
                      Open Direct WhatsApp
                    </p>
                    <p className="mt-0.5 text-xs text-inkMuted">
                      Instant mobile & web handoff
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              {contact.showEmailPublicly && (
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="flex w-full items-center justify-between rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 text-left transition-all hover:border-white/[0.16] hover:bg-white/[0.04]"
                >
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-inkSubtle">
                      Alternative · Email
                    </p>
                    <p className="mt-1 text-sm font-medium text-ink">
                      {contact.email}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.03] px-3 py-1.5 text-xs text-inkMuted">
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-accent" />
                        <span className="text-accent">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </span>
                </button>
              )}

              <div className="flex flex-col gap-2.5 pt-2 text-xs text-inkSubtle">
                <span className="inline-flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 text-accent/80" aria-hidden="true" />
                  {contact.responseTime}
                </span>
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck className="h-3.5 w-3.5 text-accent/80" aria-hidden="true" />
                  Privacy-first portfolio · Zero resume PDFs hosted publicly
                </span>
              </div>
            </div>
          </Reveal>

          {/* Right: Interactive WhatsApp Inquiry Builder */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="hairline-card rounded-3xl p-6 sm:p-8"
            >
              <div className="mb-6 flex items-center justify-between gap-4 border-b border-white/[0.07] pb-5">
                <div>
                  <h3 className="text-lg font-medium text-ink">
                    Quick WhatsApp Inquiry
                  </h3>
                  <p className="mt-1 text-xs text-inkSubtle">
                    No backend, no spam — builds a pre-filled WhatsApp message.
                  </p>
                </div>
                {contact.isDemoNumber && (
                  <span className="rounded-full border border-amber-400/25 bg-amber-400/10 px-2.5 py-1 font-mono text-[10px] text-amber-300">
                    Demo Link
                  </span>
                )}
              </div>

              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="wa-name"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-inkSubtle"
                  >
                    Your Name
                  </label>
                  <input
                    id="wa-name"
                    type="text"
                    value={visitorName}
                    onChange={(e) => setVisitorName(e.target.value)}
                    placeholder="e.g., Recruiter / Hiring Manager"
                    className="w-full rounded-xl border border-white/[0.1] bg-[#080A0D] px-4 py-3 text-sm text-ink placeholder:text-inkSubtle/70 transition-colors focus:border-accent/60 focus:outline-none"
                  />
                </div>

                <div>
                  <span className="mb-2.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-inkSubtle">
                    Topic
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {contact.engagementTypes.map((type) => {
                      const active = topic === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setTopic(type)}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                            active
                              ? "border border-accent/45 bg-accent/15 text-accent"
                              : "border border-white/[0.08] bg-white/[0.02] text-inkMuted hover:border-white/[0.18] hover:text-ink"
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="wa-message"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-inkSubtle"
                  >
                    Message
                  </label>
                  <textarea
                    id="wa-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Briefly share the role, project scope, or best time for a quick call..."
                    className="w-full resize-none rounded-xl border border-white/[0.1] bg-[#080A0D] px-4 py-3 text-sm leading-relaxed text-ink placeholder:text-inkSubtle/70 transition-colors focus:border-accent/60 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-2.5 rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-[#06120D] transition-all hover:bg-[#4AE3AA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D0F13]"
                >
                  <MessageCircle className="h-4 w-4 transition-transform group-hover:scale-105" />
                  <span>Send Message on WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </form>
          </Reveal>
        </div>

        {/* Footer */}
        <footer className="mt-24 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-8 text-xs text-inkSubtle sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="flex h-6 w-6 items-center justify-center rounded-md border border-white/[0.12] font-mono text-[10px] text-ink">
              {identity.brandMark}
            </span>
            <span>
              {identity.displayName} · {identity.roleTitle}
            </span>
          </div>
          <p className="font-mono text-[11px]">
            Confidential Demo Edition · Ready for Vercel
          </p>
        </footer>
      </div>
    </section>
  );
}
