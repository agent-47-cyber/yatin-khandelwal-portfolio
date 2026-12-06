"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check, Copy, Send } from "lucide-react";
import { FREELANCE_CONTRACTS, SITE_CONFIG } from "@/data/site";
import { TsushimaMedia } from "@/components/scroll/TsushimaMedia";
import { ToriiShrineArtifact } from "@/components/scroll/TsushimaArtifacts";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const TIMELINES = ["1 Week Sprint", "2–4 Weeks", "1–2 Months", "Ongoing"];
const BUDGETS = ["$300 – $800", "$800 – $2,000", "$2,000+", "Let's Discuss"];

export function FreelanceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [name, setName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [selectedService, setSelectedService] = useState(
    FREELANCE_CONTRACTS[0].tabLabel
  );
  const [timeline, setTimeline] = useState(TIMELINES[1]);
  const [budget, setBudget] = useState(BUDGETS[3]);
  const [details, setDetails] = useState("");
  const [copied, setCopied] = useState(false);
  const [submitState, setSubmitState] = useState<
    "idle" | "sending" | "sent" | "error"
  >("idle");

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-services-torii]",
        { y: 38, scaleY: 0.8, opacity: 0 },
        {
          y: 0,
          scaleY: 1,
          opacity: 0.55,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 95%",
            end: "top 60%",
            scrub: 0.5,
          },
        }
      );

      gsap.fromTo(
        "[data-service-card]",
        { y: 42, x: -24, scale: 0.94, opacity: 0 },
        {
          y: 0,
          x: 0,
          scale: 1,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-services-grid]",
            start: "top 96%",
            end: "top 64%",
            scrub: 0.5,
          },
        }
      );

      gsap.fromTo(
        "[data-commission-box]",
        { y: 48, scale: 0.96, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-commission-box]",
            start: "top 95%",
            end: "top 62%",
            scrub: 0.5,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const briefText = `Hi Yatin,\n\nI'd like to commission a freelance project:\n- Name: ${name || "[Your Name]"}\n- Reply Email: ${clientEmail || "[Your Email]"}\n- Scope: ${selectedService}\n- Timeline: ${timeline}\n- Budget: ${budget}\n- Details:\n${details || "[Project goals, links, or deadline]"}\n`;

  const mailtoHref = `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
    `Freelance Commission: ${selectedService} (${timeline})`
  )}&body=${encodeURIComponent(briefText)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(briefText);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = briefText;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitState === "sending") return;
    setSubmitState("sending");

    try {
      const resp = await fetch(
        `https://formsubmit.co/ajax/${SITE_CONFIG.contactEmail}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name,
            email: clientEmail,
            _replyto: clientEmail,
            _subject: `Freelance Commission: ${selectedService} (${timeline})`,
            scope: selectedService,
            timeline,
            budget,
            message: details || "No additional project notes provided.",
            _template: "table",
            _captcha: "false",
          }),
        }
      );

      if (!resp.ok) {
        throw new Error(`HTTP ${resp.status}`);
      }

      setSubmitState("sent");
      setName("");
      setClientEmail("");
      setDetails("");
    } catch {
      setSubmitState("error");
    }
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative bg-[#B52328] text-[#F8F2EA] py-24 sm:py-32 px-5 sm:px-8 overflow-x-clip"
    >
      {/* Subtle Tsushima Atmospheric Backdrop (Image or Colab Video Loop) */}
      <TsushimaMedia
        sceneId="tsushima-20"
        src="/tsushima/gallery/tsushima-20.jpg"
        alt=""
        ariaHidden
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-15 mix-blend-multiply"
      />

      <div className="relative z-20 mx-auto max-w-7xl">
        {/* Chapter Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/25 pb-8 mb-14">
          <div>
            <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] uppercase text-[#F8F2EA]/85 mb-3">
              <span className="font-jp text-base">第五章</span>
              <span>CHAPTER 05 · FOR HIRE</span>
            </div>
            <h2 className="font-impact text-5xl sm:text-7xl uppercase leading-[0.9] text-[#F8F2EA]">
              FREELANCE &amp; COMMISSIONS
            </h2>
          </div>
          <div className="flex items-center gap-6">
            <p className="font-serif italic text-lg sm:text-xl text-[#F8F2EA]/90 max-w-md">
              Select a discipline below and send your project brief directly —
              engineered for speed, clarity, and real-world launch.
            </p>
            <div data-services-torii className="hidden md:block shrink-0">
              <ToriiShrineArtifact className="w-28 h-24" />
            </div>
          </div>
        </div>

        {/* 4 Service Cards */}
        <div
          data-services-grid
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-14"
        >
          {FREELANCE_CONTRACTS.map((c, i) => {
            const active = selectedService === c.tabLabel;
            return (
              <button
                key={c.id}
                type="button"
                data-service-card
                onClick={() => setSelectedService(c.tabLabel)}
                className={cn(
                  "text-left p-6 border transition-all cursor-pointer flex flex-col justify-between",
                  active
                    ? "bg-[#110E0D] border-[#F8F2EA] text-[#F8F2EA] shadow-2xl"
                    : "bg-black/20 border-white/30 text-[#F8F2EA] hover:bg-black/35"
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.18em] uppercase mb-3">
                    <span className="opacity-80">
                      0{i + 1} · {c.turnaround}
                    </span>
                    <span
                      className={cn(
                        "px-2 py-0.5 text-[9px]",
                        active
                          ? "bg-[#B52328] text-[#F8F2EA]"
                          : "border border-white/30"
                      )}
                    >
                      {active ? "SELECTED" : "SELECT"}
                    </span>
                  </div>
                  <h3 className="font-impact text-2xl uppercase leading-tight">
                    {c.tabLabel}
                  </h3>
                  <p className="mt-2 font-serif text-base text-[#F8F2EA]/85 leading-snug">
                    {c.shortDesc}
                  </p>
                </div>

                <p className="mt-5 pt-3 border-t border-white/15 font-mono text-[10px] uppercase text-[#F8F2EA]/75">
                  Proof: {c.proof}
                </p>
              </button>
            );
          })}
        </div>

        {/* Interactive Freelance Commission Form */}
        <div
          data-commission-box
          className="bg-[#110E0D] text-[#F8F2EA] border border-white/20 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8"
        >
          <div className="lg:col-span-5 space-y-4">
            <p className="font-mono text-[11px] tracking-[0.2em] text-[#B52328] uppercase">
              COMMISSION BRIEF BUILDER
            </p>
            <h3 className="font-impact text-4xl sm:text-5xl uppercase leading-[0.92]">
              START A PROJECT
            </h3>
            <p className="font-serif text-lg text-[#F8F2EA]/80 leading-relaxed">
              Tell me what you need built, your target launch window, and any
              existing stack. Your brief formats automatically for instant email
              or copy-paste.
            </p>

            <div className="border-t border-white/15 pt-4 space-y-2 font-mono text-xs text-[#A89E91]">
              <div>
                <span className="text-[#F8F2EA]">ACTIVE SCOPE:</span>{" "}
                {selectedService}
              </div>
              <div>
                <span className="text-[#F8F2EA]">TIMELINE:</span> {timeline}
              </div>
              <div>
                <span className="text-[#F8F2EA]">BUDGET:</span> {budget}
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1.5">
                <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#A89E91]">
                  YOUR NAME
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Mercer"
                  className="w-full bg-[#191413] border border-white/20 px-3.5 py-2.5 text-sm text-[#F8F2EA] placeholder:text-[#A89E91]/50 focus:border-[#B52328] focus:outline-none"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#A89E91]">
                  YOUR EMAIL
                </span>
                <input
                  type="email"
                  required
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full bg-[#191413] border border-white/20 px-3.5 py-2.5 text-sm text-[#F8F2EA] placeholder:text-[#A89E91]/50 focus:border-[#B52328] focus:outline-none"
                />
              </label>
            </div>

            <div className="space-y-1.5">
              <span className="block font-mono text-[10px] tracking-[0.18em] uppercase text-[#A89E91]">
                TIMELINE
              </span>
              <div className="flex flex-wrap gap-2">
                {TIMELINES.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTimeline(t)}
                    className={cn(
                      "px-3 py-1.5 font-mono text-[11px] uppercase border cursor-pointer transition-colors",
                      timeline === t
                        ? "bg-[#B52328] border-[#B52328] text-[#F8F2EA]"
                        : "border-white/20 text-[#F8F2EA]/80 hover:border-white/50"
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="block font-mono text-[10px] tracking-[0.18em] uppercase text-[#A89E91]">
                ESTIMATED BUDGET
              </span>
              <div className="flex flex-wrap gap-2">
                {BUDGETS.map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBudget(b)}
                    className={cn(
                      "px-3 py-1.5 font-mono text-[11px] uppercase border cursor-pointer transition-colors",
                      budget === b
                        ? "bg-[#F8F2EA] border-[#F8F2EA] text-[#110E0D] font-semibold"
                        : "border-white/20 text-[#F8F2EA]/80 hover:border-white/50"
                    )}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            <label className="block space-y-1.5">
              <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#A89E91]">
                PROJECT DETAILS
              </span>
              <textarea
                rows={3}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Describe what you're building, key features, or target launch date..."
                className="w-full bg-[#191413] border border-white/20 px-3.5 py-2.5 text-sm text-[#F8F2EA] placeholder:text-[#A89E91]/50 focus:border-[#B52328] focus:outline-none"
              />
            </label>

            <div className="space-y-3 pt-2">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={submitState === "sending"}
                  className="inline-flex items-center gap-2 bg-[#B52328] text-[#F8F2EA] px-6 py-3 font-mono text-xs font-semibold tracking-[0.18em] uppercase hover:bg-[#F8F2EA] hover:text-[#110E0D] transition-colors cursor-pointer disabled:opacity-60"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>
                    {submitState === "sending"
                      ? "SENDING BRIEF..."
                      : "SEND COMMISSION BRIEF"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 border border-white/25 px-5 py-3 font-mono text-xs tracking-[0.16em] uppercase text-[#F8F2EA] hover:border-[#B52328] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#B52328]" />
                      <span>BRIEF COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>COPY BRIEF</span>
                    </>
                  )}
                </button>
              </div>

              {submitState === "sent" && (
                <p
                  role="status"
                  className="border border-emerald-400/40 bg-emerald-950/50 px-4 py-2.5 font-mono text-xs text-emerald-200"
                >
                  Brief sent directly to {SITE_CONFIG.contactEmail} — I&apos;ll
                  get back to you soon.
                </p>
              )}

              {submitState === "error" && (
                <div
                  role="status"
                  className="border border-[#B52328]/50 bg-[#191413] px-4 py-2.5 font-mono text-xs text-[#F8F2EA] flex flex-wrap items-center justify-between gap-2"
                >
                  <span>
                    Direct form relay unavailable right now — use your email app
                    or Copy Brief.
                  </span>
                  <a
                    href={mailtoHref}
                    className="text-[#C98E27] underline uppercase font-semibold"
                  >
                    OPEN EMAIL APP ↗
                  </a>
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
