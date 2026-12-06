"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ARSENAL_DECK } from "@/data/site";
import { TsushimaMedia } from "@/components/scroll/TsushimaMedia";
import { GhostMaskArtifact } from "@/components/scroll/TsushimaArtifacts";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export function ArsenalStackSection() {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-stack-mask]",
        { rotation: -22, scale: 0.78, opacity: 0.15 },
        {
          rotation: 12,
          scale: 1,
          opacity: 0.45,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            end: "top 40%",
            scrub: 0.55,
          },
        }
      );

      const cards = gsap.utils.toArray<HTMLElement>("[data-stack-card]");
      cards.forEach((card, i) => {
        // Gentle scale-down when next card stacks over it
        if (i < cards.length - 1) {
          gsap.to(card, {
            scale: 0.96,
            ease: "none",
            scrollTrigger: {
              trigger: cards[i + 1],
              start: "top 80%",
              end: "top 25%",
              scrub: true,
            },
          });
        }

        // Bidirectional reveal inside each deck card (forward down / reverse up)
        const heading = card.querySelector("[data-stack-title]");
        const chips = card.querySelectorAll("[data-stack-chip]");
        const refs = card.querySelector("[data-stack-refs]");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: "top 94%",
            end: "top 52%",
            scrub: 0.5,
          },
        });

        if (heading) {
          tl.fromTo(
            heading,
            { x: -36, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.55, ease: "power3.out" }
          );
        }
        if (chips.length) {
          tl.fromTo(
            chips,
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.35,
              stagger: 0.045,
              ease: "power2.out",
            },
            "-=0.3"
          );
        }
        if (refs) {
          tl.fromTo(
            refs,
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.4, ease: "power2.out" },
            "-=0.2"
          );
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="stack"
      ref={containerRef}
      className="ink-surface pt-24 pb-20 px-5 sm:px-8 border-t border-white/10"
    >
      <div className="relative z-20 mx-auto max-w-7xl">
        {/* Chapter Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/15 mb-10">
          <div>
            <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[#B52328] uppercase mb-3">
              <span className="font-jp text-base">第三章</span>
              <span>CHAPTER 03 · THE STACK</span>
            </div>
            <h2 className="font-impact text-5xl sm:text-7xl uppercase leading-[0.9] text-[#F8F2EA]">
              EVERY LAYER
            </h2>
          </div>
          <div className="flex items-center gap-6">
            <p className="font-serif italic text-lg sm:text-xl text-[#A89E91] max-w-md">
              Keep scrolling and the layers stack up — what I write in, what
              people touch, and how it ships to production.
            </p>
            <div data-stack-mask className="hidden md:block shrink-0">
              <GhostMaskArtifact className="w-20 h-20" />
            </div>
          </div>
        </div>

        {/* Sticky-Stacking Deck (Divyanshu-inspired, Ghost of Tsushima dressed) */}
        <div className="relative pb-12 space-y-6">
          {ARSENAL_DECK.map((layer, idx) => {
            const isAccent = Boolean(layer.isAccentCard);
            const sceneIdMatch = layer.bg.match(/(tsushima-\d+)/)?.[1] ?? "tsushima-07";

            return (
              <div
                key={layer.code}
                data-stack-card
                style={{ "--stack-idx": idx } as React.CSSProperties}
                className={cn(
                  "arsenal-sticky-card sticky min-h-[52vh] sm:min-h-[60vh] border-t border-white/20 overflow-hidden shadow-2xl flex flex-col justify-between origin-top",
                  isAccent
                    ? "bg-[#B52328] text-[#F8F2EA]"
                    : "bg-[#151110] text-[#F8F2EA]"
                )}
              >
                {/* Ghost of Tsushima Atmospheric Backdrop (Image or Colab Video Loop) */}
                <TsushimaMedia
                  sceneId={sceneIdMatch}
                  src={layer.bg}
                  alt={layer.label}
                  className={cn(
                    "pointer-events-none absolute inset-0 h-full w-full object-cover",
                    isAccent ? "opacity-15 mix-blend-multiply" : "opacity-22"
                  )}
                />
                {!isAccent && (
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#110E0D]/92 via-[#110E0D]/78 to-[#110E0D]/55" />
                )}

                {/* Top Stacked Header Strip */}
                <div className="relative z-10 flex items-center justify-between gap-4 px-5 sm:px-8 h-11 border-b border-white/15 bg-black/30 backdrop-blur-sm">
                  <div className="flex items-center gap-3 font-mono text-xs tracking-[0.2em] uppercase">
                    <span
                      className={cn(
                        "px-2 py-0.5 text-[10px] font-semibold",
                        isAccent
                          ? "bg-[#110E0D] text-[#F8F2EA]"
                          : "bg-[#B52328] text-[#F8F2EA]"
                      )}
                    >
                      {layer.code}
                    </span>
                    <span>{layer.label}</span>
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#F8F2EA]/75">
                    {layer.tagline}
                  </span>
                </div>

                {/* Main Card Body */}
                <div className="relative z-10 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center px-5 sm:px-10 py-10">
                  <div data-stack-title className="lg:col-span-5">
                    <h3 className="font-impact text-5xl sm:text-7xl lg:text-8xl uppercase leading-[0.88] tracking-tight text-[#F8F2EA]">
                      {layer.label}
                    </h3>
                    <p className="mt-3 font-serif italic text-xl sm:text-2xl text-[#F8F2EA]/85">
                      {layer.tagline}
                    </p>
                  </div>

                  <div className="lg:col-span-7 space-y-6">
                    <div className="flex flex-wrap gap-2.5">
                      {layer.items.map((tech) => (
                        <span
                          key={tech}
                          data-stack-chip
                          className={cn(
                            "px-3.5 py-1.5 font-mono text-xs sm:text-sm border",
                            isAccent
                              ? "border-[#F8F2EA]/55 bg-black/15 text-[#F8F2EA]"
                              : "border-white/25 bg-black/40 text-[#F8F2EA]"
                          )}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div
                      data-stack-refs
                      className="flex flex-wrap items-center gap-3 pt-2 font-mono text-[11px] tracking-[0.14em] uppercase"
                    >
                      <span
                        className={cn(
                          "px-2.5 py-1 border",
                          isAccent
                            ? "border-[#F8F2EA]/45 text-[#F8F2EA]"
                            : "border-white/20 text-[#A89E91]"
                        )}
                      >
                        USED IN
                      </span>
                      {layer.usedIn.map((ref) => (
                        <Link
                          key={ref.label}
                          href={ref.href}
                          prefetch={false}
                          className="underline underline-offset-4 hover:text-white/80"
                        >
                          {ref.label} →
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
