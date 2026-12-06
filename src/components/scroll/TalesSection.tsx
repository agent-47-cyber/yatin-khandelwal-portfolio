"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ExternalLink } from "lucide-react";
import { MAIN_MISSIONS, SIDE_QUESTS } from "@/data/site";
import { GitHubMark } from "@/components/quanta/BrandIcons";
import { TsushimaMedia } from "@/components/scroll/TsushimaMedia";
import {
  KatanaDividerArtifact,
  KunaiTrioArtifact,
  MakimonoScrollArtifact,
} from "@/components/scroll/TsushimaArtifacts";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export function TalesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      // Chapter header bidirectional scrub
      const hdrTl = gsap.timeline({
        scrollTrigger: {
          trigger: "[data-tales-header]",
          start: "top 92%",
          end: "top 55%",
          scrub: 0.5,
        },
      });
      hdrTl
        .fromTo(
          "[data-tales-kanji]",
          { x: -36, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.5, ease: "power2.out" }
        )
        .fromTo(
          "[data-tales-title]",
          { yPercent: 100 },
          { yPercent: 0, duration: 0.65, ease: "power3.out" },
          "-=0.35"
        )
        .fromTo(
          "[data-tales-rule]",
          { scaleX: 0 },
          { scaleX: 1, duration: 0.7, ease: "power2.inOut" },
          "-=0.45"
        );

      // Each main mission spread animates forward on down-scroll & reverses on up-scroll
      gsap.utils.toArray<HTMLElement>("[data-tale-spread]").forEach((spread, idx) => {
        const reversed = idx % 2 === 1;
        const frame = spread.querySelector("[data-tale-frame]");
        const num = spread.querySelector("[data-tale-num]");
        const title = spread.querySelector("[data-tale-title]");
        const summary = spread.querySelector("[data-tale-summary]");
        const pills = spread.querySelectorAll("[data-tale-pill]");
        const actions = spread.querySelector("[data-tale-actions]");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: spread,
            start: "top 95%",
            end: "top 46%",
            scrub: 0.55,
          },
        });

        if (frame) {
          tl.fromTo(
            frame,
            {
              clipPath: reversed
                ? "inset(0 0 0 100%)"
                : "inset(0 100% 0 0)",
              scale: 0.94,
              y: 44,
              opacity: 0.3,
            },
            {
              clipPath: "inset(0 0% 0 0%)",
              scale: 1,
              y: 0,
              opacity: 1,
              duration: 0.85,
              ease: "power3.out",
            }
          );
        }

        if (num) {
          tl.fromTo(
            num,
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.45, ease: "power2.out" },
            "-=0.55"
          );
        }
        if (title) {
          tl.fromTo(
            title,
            { x: reversed ? -36 : 36, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.55, ease: "power3.out" },
            "-=0.35"
          );
        }
        if (summary) {
          tl.fromTo(
            summary,
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.45, ease: "power2.out" },
            "-=0.3"
          );
        }
        if (pills.length) {
          tl.fromTo(
            pills,
            { y: 14, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.35,
              stagger: 0.045,
              ease: "power2.out",
            },
            "-=0.25"
          );
        }
        if (actions) {
          tl.fromTo(
            actions,
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.35, ease: "power2.out" },
            "-=0.2"
          );
        }
      });

      // Inner photo scrubbed parallax
      gsap.utils.toArray<HTMLElement>("[data-tale-media]").forEach((media) => {
        gsap.fromTo(
          media,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: media,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });

      // Makimono scroll unroll + Katana divider unsheathe + Kunai flight (bidirectional)
      gsap.fromTo(
        "[data-tales-scroll]",
        { clipPath: "inset(0 100% 0 0)", x: -24, opacity: 0 },
        {
          clipPath: "inset(0 0% 0 0)",
          x: 0,
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: "[data-tales-header]",
            start: "top 92%",
            end: "top 52%",
            scrub: 0.55,
          },
        }
      );

      gsap.fromTo(
        "[data-tales-katana]",
        { xPercent: -18, opacity: 0.25 },
        {
          xPercent: 0,
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: "[data-tales-katana]",
            start: "top 94%",
            end: "top 58%",
            scrub: 0.5,
          },
        }
      );

      gsap.fromTo(
        "[data-tales-kunai]",
        { x: 36, rotation: -35, opacity: 0 },
        {
          x: 0,
          rotation: 0,
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: "[data-side-grid]",
            start: "top 96%",
            end: "top 62%",
            scrub: 0.5,
          },
        }
      );

      // Side Tales bidirectional cascade
      gsap.fromTo(
        "[data-side-tale]",
        { y: 55, scale: 0.93, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-side-grid]",
            start: "top 95%",
            end: "top 55%",
            scrub: 0.55,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="washi-surface overflow-x-clip py-24 sm:py-32 px-5 sm:px-8 border-t border-[#1A1614]/12"
    >
      <div className="relative z-20 mx-auto max-w-7xl">
        {/* Chapter Header */}
        <div
          data-tales-header
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-16 relative"
        >
          <div>
            <div
              data-tales-kanji
              className="flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[#B52328] uppercase mb-3"
            >
              <span className="font-jp text-base">第二章</span>
              <span>CHAPTER 02 · SELECTED TALES</span>
            </div>
            <div className="overflow-hidden">
              <h2
                data-tales-title
                className="font-impact text-5xl sm:text-7xl uppercase leading-[0.9] text-[#1A1614]"
              >
                SHIPPED IN PRODUCTION
              </h2>
            </div>
          </div>
          <div className="space-y-3 max-w-md">
            <div data-tales-scroll>
              <MakimonoScrollArtifact />
            </div>
            <p className="font-serif italic text-lg sm:text-xl text-[#62584F]">
              Four flagship builds across local AI, civic telemetry, developer
              intelligence, and Cloudflare edge commerce.
            </p>
          </div>
          <div
            data-tales-rule
            className="absolute bottom-0 left-0 right-0 h-[1px] origin-left bg-[#1A1614]/18"
          />
        </div>

        {/* 4 Alternating Sequential Editorial Spreads */}
        <div className="space-y-20 sm:space-y-28">
          {MAIN_MISSIONS.map((mission, idx) => {
            const reversed = idx % 2 === 1;
            const num = String(idx + 1).padStart(2, "0");
            return (
              <article
                key={mission.slug}
                data-tale-spread
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Framed Tsushima Artwork / Dynamic Video */}
                <div
                  data-tale-frame
                  className={cn(
                    "lg:col-span-7 relative overflow-hidden border border-[#1A1614]/20 bg-[#110E0D] aspect-[16/10]",
                    reversed && "lg:order-2"
                  )}
                >
                  <TsushimaMedia
                    sceneId={mission.sceneId}
                    src={mission.image}
                    alt={`${mission.title} — Ghost of Tsushima visual`}
                    dataAttrName="data-tale-media"
                    className="h-[112%] w-full object-cover"
                  />
                  <div className="absolute top-4 left-4 flex items-center gap-2 z-10">
                    <span className="seal-crimson px-2.5 py-1 font-mono text-[10px] tracking-[0.18em] uppercase">
                      {mission.taleCode}
                    </span>
                    <span className="bg-[#110E0D]/80 text-[#F8F2EA] px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] uppercase">
                      {mission.status}
                    </span>
                  </div>
                </div>

                {/* Editorial Details */}
                <div
                  className={cn(
                    "lg:col-span-5 space-y-5",
                    reversed && "lg:order-1"
                  )}
                >
                  <div data-tale-num className="flex items-baseline gap-4">
                    <span className="font-impact text-5xl sm:text-6xl text-[#B52328] leading-none">
                      {num}
                    </span>
                    <span className="font-mono text-[11px] tracking-[0.2em] text-[#62584F] uppercase">
                      {mission.badge} · {mission.year}
                    </span>
                  </div>

                  <div data-tale-title>
                    <h3 className="font-impact text-4xl sm:text-5xl uppercase text-[#1A1614] leading-[0.95]">
                      {mission.title}
                    </h3>
                    <p className="mt-2 font-serif italic text-xl text-[#62584F]">
                      {mission.subtitle}
                    </p>
                  </div>

                  <p
                    data-tale-summary
                    className="font-serif text-lg leading-relaxed text-[#2D2722]"
                  >
                    {mission.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {mission.stack.map((tech) => (
                      <span
                        key={tech}
                        data-tale-pill
                        className="border border-[#1A1614]/20 px-2.5 py-0.5 font-mono text-[10px] uppercase text-[#1A1614]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div
                    data-tale-actions
                    className="pt-3 border-t border-[#1A1614]/14 flex flex-wrap items-center gap-4"
                  >
                    <Link
                      href={`/missions/${mission.slug}`}
                      prefetch={false}
                      className="inline-flex items-stretch bg-[#1A1614] text-[#F8F2EA] hover:bg-[#B52328] transition-colors"
                    >
                      <span className="px-4 py-2.5 font-mono text-[11px] tracking-[0.16em] uppercase flex items-center gap-2">
                        <span>READ CASE STUDY</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </Link>

                    <a
                      href={mission.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs uppercase text-[#1A1614] hover:text-[#B52328]"
                    >
                      <GitHubMark className="h-3.5 w-3.5" />
                      <span>GITHUB ↗</span>
                    </a>

                    {mission.liveUrl && (
                      <a
                        href={mission.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs uppercase font-semibold text-[#B52328] hover:underline"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>LIVE SITE ↗</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Unsheathed Sakai Katana Section Divider */}
        <div data-tales-katana className="mt-20 mb-4">
          <KatanaDividerArtifact />
        </div>

        {/* Also on the Shelf: 4 Side Tales */}
        <div className="mt-8 pt-10 border-t border-[#1A1614]/15">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div>
              <h3 className="font-impact text-3xl sm:text-4xl uppercase text-[#1A1614]">
                ALSO ON THE SHELF · SIDE TALES
              </h3>
              <span className="font-mono text-xs tracking-[0.18em] text-[#62584F] uppercase">
                3D WEBGL · HOUSING · PRIVACY · CORE
              </span>
            </div>
            <div data-tales-kunai className="hidden sm:block">
              <KunaiTrioArtifact />
            </div>
          </div>

          <div
            data-side-grid
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {SIDE_QUESTS.map((sq) => (
              <div
                key={sq.id}
                data-side-tale
                className="group border border-[#1A1614]/18 bg-[#EFE6D8]/70 flex flex-col justify-between overflow-hidden"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#110E0D]">
                    <TsushimaMedia
                      sceneId={sq.sceneId}
                      src={sq.tsushimaBg}
                      alt={sq.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-2.5 left-2.5 bg-[#110E0D]/80 text-[#F8F2EA] px-2 py-0.5 font-mono text-[9px] tracking-[0.16em] uppercase">
                      {sq.code}
                    </span>
                  </div>

                  <div className="p-5 space-y-2">
                    <p className="font-mono text-[10px] tracking-[0.16em] text-[#B52328] uppercase">
                      {sq.genre}
                    </p>
                    <h4 className="font-impact text-2xl uppercase text-[#1A1614]">
                      {sq.title}
                    </h4>
                    <p className="font-serif text-base text-[#2D2722]/90 leading-snug">
                      {sq.summary}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2 flex items-center gap-4 font-mono text-[11px] uppercase border-t border-[#1A1614]/10">
                  <a
                    href={sq.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1A1614] hover:text-[#B52328] underline"
                  >
                    GitHub ↗
                  </a>
                  {sq.liveUrl && (
                    <a
                      href={sq.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#B52328] font-semibold hover:underline"
                    >
                      Live ↗
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
