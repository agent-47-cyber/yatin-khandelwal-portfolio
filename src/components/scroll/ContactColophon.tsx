"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUp, Check, Copy } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { GitHubMark } from "@/components/quanta/BrandIcons";
import { TsushimaMedia } from "@/components/scroll/TsushimaMedia";
import { SmokeBombHankoArtifact } from "@/components/scroll/TsushimaArtifacts";

gsap.registerPlugin(ScrollTrigger);

interface ContactColophonProps {
  onReadAgain: () => void;
  onStartProject: () => void;
}

export function ContactColophon({
  onReadAgain,
  onStartProject,
}: ContactColophonProps) {
  const footerRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-contact-reveal]",
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 98%",
            end: "top 72%",
            scrub: 0.5,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.contactEmail);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = SITE_CONFIG.contactEmail;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <footer
      id="contact"
      ref={footerRef}
      className="relative ink-surface overflow-x-clip pt-24 pb-12 px-5 sm:px-8 border-t border-white/10"
    >
      <TsushimaMedia
        sceneId="tsushima-15"
        src="/tsushima/gallery/tsushima-15.jpg"
        alt=""
        ariaHidden
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-14"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#110E0D] via-[#110E0D]/85 to-[#110E0D]/75" />

      <div className="relative z-20 mx-auto max-w-7xl">
        {/* Chapter 06 Header */}
        <div
          data-contact-reveal
          className="flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[#B52328] uppercase mb-4"
        >
          <span className="font-jp text-base">第六章</span>
          <span>CHAPTER 06 · CONTACT</span>
        </div>

        <h2
          data-contact-reveal
          className="font-impact text-5xl sm:text-8xl uppercase leading-[0.88] text-[#F8F2EA]"
        >
          NEXT CHAPTER: YOUR PROJECT.
        </h2>

        <div
          data-contact-reveal
          className="mt-10 border-y border-white/15 py-10 space-y-6"
        >
          {SITE_CONFIG.emailPending && (
            <p className="font-mono text-[11px] tracking-[0.18em] text-[#B52328] uppercase">
              PLACEHOLDER EMAIL — READY TO SWAP WITH YOUR FINAL ADDRESS IN
              src/data/site.ts
            </p>
          )}

          <a
            href={`mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
              "Project Inquiry — Yatin Khandelwal"
            )}`}
            className="block break-all font-serif italic text-3xl sm:text-5xl text-[#F8F2EA] hover:text-[#B52328] transition-colors"
          >
            {SITE_CONFIG.contactEmail}
          </a>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={onStartProject}
              className="inline-flex items-center gap-2 bg-[#B52328] text-[#F8F2EA] px-6 py-3 font-mono text-xs font-semibold tracking-[0.18em] uppercase hover:bg-[#F8F2EA] hover:text-[#110E0D] transition-colors cursor-pointer"
            >
              <span>START A PROJECT ↑</span>
            </button>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 border border-white/25 px-5 py-3 font-mono text-xs tracking-[0.16em] uppercase text-[#F8F2EA] hover:border-[#B52328] transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#B52328]" />
                  <span>COPIED</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>COPY EMAIL</span>
                </>
              )}
            </button>

            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/25 px-5 py-3 font-mono text-xs tracking-[0.16em] uppercase text-[#F8F2EA] hover:border-[#B52328] transition-colors"
            >
              <GitHubMark className="h-4 w-4" />
              <span>{SITE_CONFIG.handle} ↗</span>
            </a>
          </div>
        </div>

        {/* Colophon Bar */}
        <div
          data-contact-reveal
          className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 font-mono text-[11px] tracking-[0.16em] uppercase text-[#A89E91]"
        >
          <div className="flex items-center gap-4">
            <SmokeBombHankoArtifact />
            <div className="space-y-1">
              <p className="text-[#F8F2EA]">
                <span className="font-jp text-[#B52328] mr-2">完</span>
                END OF VOLUME 01 · {SITE_CONFIG.name}
              </p>
              <p>
                {SITE_CONFIG.education} · {SITE_CONFIG.location} · Next.js,
                TypeScript, GSAP, Lenis &amp; Three.js
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onReadAgain}
            className="inline-flex items-center gap-2 border border-white/25 px-4 py-2.5 text-[#F8F2EA] hover:border-[#B52328] hover:text-[#B52328] transition-colors cursor-pointer self-start sm:self-auto"
          >
            <span>READ IT AGAIN</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
