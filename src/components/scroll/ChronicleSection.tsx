"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { QUEST_LOG, SITE_CONFIG } from "@/data/site";
import { TsushimaMedia } from "@/components/scroll/TsushimaMedia";
import { StrawKasaArtifact } from "@/components/scroll/TsushimaArtifacts";

gsap.registerPlugin(ScrollTrigger);

const MOMENTS_GALLERY = [
  {
    sceneId: "tsushima-05",
    src: "/tsushima/gallery/tsushima-05.jpg",
    tag: "AI SYSTEMS · SHADOW-6",
    caption: "Offline Roman Hinglish speech pipeline on Windows",
  },
  {
    sceneId: "tsushima-14",
    src: "/tsushima/gallery/tsushima-14.jpg",
    tag: "AMIHACKS PS-2 · CITYPULSE",
    caption: "Outage-aware Jaipur civic map & 3-hour telemetry",
  },
  {
    sceneId: "tsushima-04",
    src: "/tsushima/gallery/tsushima-04.jpg",
    tag: "CLOUDFLARE PAGES · WISDOM",
    caption: "Production storefront & repair portal in Jaipur",
  },
  {
    sceneId: "tsushima-25",
    src: "/tsushima/gallery/tsushima-25.jpg",
    tag: "CAREER AI · DEVSCOPE AI",
    caption: "Resume, LinkedIn & GitHub project-gap analyzer",
  },
];

export function ChronicleSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-chronicle-kasa]",
        { x: 52, y: -18, rotation: 10, opacity: 0 },
        {
          x: 0,
          y: 0,
          rotation: 0,
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            end: "top 58%",
            scrub: 0.55,
          },
        }
      );

      gsap.fromTo(
        "[data-chronicle-left]",
        { x: -46, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.65,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-chronicle-top]",
            start: "top 95%",
            end: "top 52%",
            scrub: 0.55,
          },
        }
      );

      gsap.fromTo(
        "[data-chronicle-right]",
        { x: 46, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.65,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-chronicle-top]",
            start: "top 95%",
            end: "top 52%",
            scrub: 0.55,
          },
        }
      );

      gsap.fromTo(
        "[data-chronicle-milestone]",
        { y: 52, scale: 0.94, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.6,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-chronicle-milestones]",
            start: "top 95%",
            end: "top 54%",
            scrub: 0.55,
          },
        }
      );

      gsap.fromTo(
        "[data-moment-tile]",
        { y: 48, scale: 0.94, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.55,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-moments-strip]",
            start: "top 95%",
            end: "top 58%",
            scrub: 0.55,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="washi-surface overflow-x-clip py-24 sm:py-32 px-5 sm:px-8 border-t border-[#1A1614]/12"
    >
      <div className="relative z-20 mx-auto max-w-7xl">
        {/* Chapter Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#1A1614]/15 pb-8 mb-14">
          <div>
            <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[#B52328] uppercase mb-3">
              <span className="font-jp text-base">第四章</span>
              <span>CHAPTER 04 · THE CHRONICLE</span>
            </div>
            <h2 className="font-impact text-5xl sm:text-7xl uppercase leading-[0.9] text-[#1A1614]">
              THE AUTHOR &amp; PATH
            </h2>
          </div>
          <div className="flex items-center gap-5">
            <p className="font-serif italic text-lg sm:text-xl text-[#62584F] max-w-md">
              {SITE_CONFIG.education} · {SITE_CONFIG.location}
            </p>
            <div data-chronicle-kasa className="hidden sm:block shrink-0">
              <StrawKasaArtifact />
            </div>
          </div>
        </div>

        {/* Editorial Bento Grid */}
        <div
          data-chronicle-top
          className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-6"
        >
          {/* Card 1: Jaipur & SKIT */}
          <article
            data-chronicle-left
            className="md:col-span-5 border border-[#1A1614]/18 bg-[#EFE6D8]/65 p-7 flex flex-col justify-between"
          >
            <div>
              <span className="font-impact text-5xl text-[#B52328] leading-none">
                1
              </span>
              <h3 className="mt-3 font-impact text-3xl uppercase text-[#1A1614]">
                JAIPUR
              </h3>
              <p className="mt-3 font-serif text-lg leading-relaxed text-[#2D2722]">
                I study Computer Science &amp; Engineering at{" "}
                <strong>SKIT Jaipur</strong> (Class of 2028) — pairing core
                C++, algorithms, and DevOps fundamentals directly with shipping
                real software.
              </p>
            </div>
            <p className="mt-6 font-mono text-[10px] tracking-[0.18em] text-[#62584F] uppercase">
              SKIT JAIPUR · B.TECH CSE 2024–2028
            </p>
          </article>

          {/* Card 2: Philosophy Quote */}
          <article
            data-chronicle-right
            className="md:col-span-7 bg-[#110E0D] text-[#F8F2EA] p-7 sm:p-10 flex flex-col justify-between relative overflow-hidden"
          >
            <TsushimaMedia
              sceneId="tsushima-17"
              src="/tsushima/gallery/tsushima-17.jpg"
              alt="Weathered Kasa portrait"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-22"
            />
            <div className="relative z-10">
              <span className="font-mono text-xs tracking-[0.2em] text-[#B52328] uppercase">
                2 · CODE PHILOSOPHY
              </span>
              <blockquote className="mt-5 font-serif italic text-2xl sm:text-4xl leading-snug text-[#F8F2EA]">
                &ldquo;Build software the way great studios craft worlds:
                disciplined architecture underneath, tactile motion on the
                surface.&rdquo;
              </blockquote>
            </div>
            <p className="relative z-10 mt-6 font-mono text-xs text-[#A89E91] uppercase tracking-[0.16em]">
              TRANSPARENT TELEMETRY · LOCAL-FIRST WHERE IT MATTERS
            </p>
          </article>
        </div>

        {/* Cards 3..5: Verified Quest Log Milestones */}
        <div
          data-chronicle-milestones
          className="grid grid-cols-1 md:grid-cols-12 gap-6"
        >
          {QUEST_LOG.map((entry, idx) => (
            <article
              key={entry.index}
              data-chronicle-milestone
              className="md:col-span-4 border border-[#1A1614]/18 bg-[#F8F2EA] p-6 flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.18em] uppercase mb-3">
                  <span className="seal-crimson px-2 py-0.5 font-semibold">
                    {idx + 3} · {entry.tag}
                  </span>
                  <span className="text-[#62584F]">{entry.period}</span>
                </div>
                <h3 className="font-impact text-2xl uppercase text-[#1A1614] leading-tight">
                  {entry.role}
                </h3>
                <p className="mt-1 font-mono text-[10px] tracking-[0.14em] text-[#62584F] uppercase">
                  {entry.place}
                </p>
                <p className="mt-3 font-serif text-base text-[#2D2722] leading-relaxed">
                  {entry.summary}
                </p>
              </div>

              <ul className="border-t border-[#1A1614]/12 pt-3 space-y-1.5 text-xs text-[#62584F]">
                {entry.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2">
                    <span className="text-[#B52328] font-bold">·</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Off the Page: Hackathons & Shipped Moments Strip */}
        <div data-moments-strip className="mt-16 pt-10 border-t border-[#1A1614]/15">
          <div className="flex flex-wrap items-baseline justify-between gap-4 mb-6">
            <h3 className="font-impact text-3xl uppercase text-[#1A1614]">
              OFF THE PAGE · HACKATHONS &amp; BUILDS
            </h3>
            <span className="font-mono text-[10px] tracking-[0.18em] text-[#62584F] uppercase">
              JAIPUR · AMIHACKS · CLOUDFLARE EDGE · OPEN SOURCE
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {MOMENTS_GALLERY.map((m) => (
              <figure
                key={m.sceneId}
                data-moment-tile
                className="group border border-[#1A1614]/18 bg-[#F8F2EA] p-2.5"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#110E0D]">
                  <TsushimaMedia
                    sceneId={m.sceneId}
                    src={m.src}
                    alt={m.caption}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <figcaption className="pt-3 pb-1 px-1 space-y-1">
                  <span className="block font-mono text-[9px] tracking-[0.18em] text-[#B52328] uppercase">
                    {m.tag}
                  </span>
                  <span className="block font-serif text-sm text-[#1A1614]">
                    {m.caption}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
