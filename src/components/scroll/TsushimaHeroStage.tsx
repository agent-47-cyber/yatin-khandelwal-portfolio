"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowRight } from "lucide-react";
import {
  HERO_CHAPTER_SCENES,
  getTsushimaScene,
  type HeroChapterScene,
} from "@/data/site";
import { TsushimaMedia } from "@/components/scroll/TsushimaMedia";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface Leaf {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vRot: number;
  phase: number;
  colorIdx: number;
}

interface GrassBlade {
  xRatio: number;
  height: number;
  swayOffset: number;
  thickness: number;
}

const AUTUMN_COLORS = ["#B52328", "#C94336", "#C98E27", "#D9A84E"];
const GOLD_COLORS = ["#C98E27", "#E5B454", "#F4EFE6", "#B52328"];
const EMBER_COLORS = ["#FF6B2B", "#FFA834", "#B52328", "#FFD166"];

interface TsushimaHeroStageProps {
  onNavigate: (selector: string) => void;
  onScrollToY?: (y: number) => void;
}

export function TsushimaHeroStage({
  onNavigate,
  onScrollToY,
}: TsushimaHeroStageProps) {
  const runwayRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const slashRuleRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const modeRef = useRef<HeroChapterScene["particleMode"]>("autumn");

  const [activeIdx, setActiveIdx] = useState<number>(0);

  const scenes = useMemo(
    () =>
      HERO_CHAPTER_SCENES.map((h) => ({
        ...h,
        media: getTsushimaScene(h.sceneId),
      })),
    []
  );

  // Sync particle mode ref smoothly whenever active hero scene changes
  useEffect(() => {
    modeRef.current = scenes[activeIdx]?.particleMode ?? "autumn";
  }, [activeIdx, scenes]);

  // Master bidirectional GSAP ScrollTrigger timeline across 500vh runway
  useEffect(() => {
    const runway = runwayRef.current;
    if (!runway) return;

    const ctx = gsap.context(() => {
      // Subtle load entrance for initial Scene 01 rule & header
      if (slashRuleRef.current) {
        gsap.fromTo(
          slashRuleRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.85, delay: 0.2, ease: "power3.inOut" }
        );
      }

      const bgs = gsap.utils.toArray<HTMLElement>("[data-hero-bg]");
      const texts = gsap.utils.toArray<HTMLElement>("[data-hero-text]");

      bgs.forEach((bg, idx) => {
        gsap.set(bg, {
          clipPath:
            idx === 0 ? "inset(0% 0% 0% 0%)" : "inset(0% 0% 0% 100%)",
          scale: idx === 0 ? 1.0 : 1.12,
        });
      });

      texts.forEach((txt, idx) => {
        gsap.set(txt, {
          opacity: idx === 0 ? 1 : 0,
          y: idx === 0 ? 0 : 34,
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: runway,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.4,
          onUpdate: (self) => {
            const p = self.progress;
            const totalSlots = scenes.length - 1;
            const exact = p * totalSlots;
            const nearest = Math.min(
              scenes.length - 1,
              Math.max(0, Math.round(exact))
            );
            setActiveIdx(nearest);
          },
        },
      });

      // Strictly non-overlapping directional katana wipes & text transitions
      for (let i = 0; i < scenes.length - 1; i++) {
        const wipeFrom =
          i % 2 === 0 ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)";
        gsap.set(bgs[i + 1], { clipPath: wipeFrom, scale: 1.12 });

        // Outgoing text exits BEFORE incoming text enters (zero collision both up & down)
        tl.to(
          texts[i],
          { y: -28, opacity: 0, duration: 0.25, ease: "power2.in" },
          i
        )
          .to(
            bgs[i + 1],
            {
              clipPath: "inset(0% 0% 0% 0%)",
              scale: 1.02,
              duration: 0.55,
              ease: "power3.inOut",
            },
            i + 0.1
          )
          .to(
            texts[i + 1],
            { y: 0, opacity: 1, duration: 0.35, ease: "power3.out" },
            i + 0.35
          );
      }

      // Final gentle breathing hold on Scene 05
      tl.to({}, { duration: 0.35 });
    }, runwayRef);

    return () => ctx.revert();
  }, [scenes.length]);

  // 60 FPS Canvas 2D Foreground Pampas Grass & Evolving Particles (Leaves / Mist / Gold / Embers)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const leafCount = width < 768 ? 26 : 52;
    const particles: Leaf[] = Array.from({ length: leafCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: 0.75 + Math.random() * 1.15,
      vy: 0.35 + Math.random() * 0.65,
      size: 4.2 + Math.random() * 5,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.045,
      phase: Math.random() * Math.PI * 2,
      colorIdx: i % 4,
    }));

    const grassCount = width < 768 ? 50 : 96;
    const grass: GrassBlade[] = Array.from({ length: grassCount }, (_, i) => ({
      xRatio: i / Math.max(1, grassCount - 1),
      height: 60 + Math.random() * 105,
      swayOffset: Math.random() * Math.PI * 2,
      thickness: 1 + Math.random() * 1.2,
    }));

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onPointerMove = (e: PointerEvent) => {
      mouseRef.current.x = e.clientX / Math.max(1, window.innerWidth);
      mouseRef.current.y = e.clientY / Math.max(1, window.innerHeight);
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let rafId = 0;
    let tick = 0;

    const render = () => {
      tick += 0.016;
      const mode = modeRef.current;
      ctx.clearRect(0, 0, width, height);

      // Foreground swaying pampas grass
      for (const b of grass) {
        const bx = b.xRatio * width;
        const by = height;
        const sway =
          Math.sin(tick * 1.85 + b.swayOffset) * 14 +
          (mouseRef.current.x - 0.5) * 24;
        ctx.strokeStyle =
          mode === "embers"
            ? "rgba(255, 195, 140, 0.28)"
            : "rgba(244, 239, 230, 0.35)";
        ctx.lineWidth = b.thickness;
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.quadraticCurveTo(
          bx + sway * 0.45,
          by - b.height * 0.55,
          bx + sway,
          by - b.height
        );
        ctx.stroke();
      }

      // Evolving particles matching active Ghost of Tsushima chapter
      for (const p of particles) {
        if (mode === "embers") {
          p.x += Math.sin(tick * 2.2 + p.phase) * 0.9 + 0.3;
          p.y -= p.vy * 2.0;
          if (p.y < -20) {
            p.y = height + 20;
            p.x = Math.random() * width;
          }
        } else if (mode === "mist") {
          p.x += p.vx * 0.65;
          p.y += Math.sin(tick + p.phase) * 0.35;
          if (p.x > width + 20) p.x = -20;
        } else {
          p.x += p.vx * (mode === "maple" ? 1.45 : 1.0);
          p.y += p.vy + Math.sin(tick * 1.5 + p.phase) * 0.45;
          p.rot += p.vRot;
          if (p.x > width + 20) p.x = -20;
          if (p.y > height + 20) {
            p.y = -20;
            p.x = Math.random() * width;
          }
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        if (mode === "embers") {
          ctx.globalAlpha = 0.85;
          ctx.fillStyle = EMBER_COLORS[p.colorIdx];
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.42, 0, Math.PI * 2);
          ctx.fill();
        } else if (mode === "mist") {
          ctx.globalAlpha = 0.36;
          ctx.fillStyle = "#F4EFE6";
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 1.4, p.size * 0.5, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const palette = mode === "gold" ? GOLD_COLORS : AUTUMN_COLORS;
          ctx.rotate(p.rot);
          ctx.globalAlpha = 0.78;
          ctx.fillStyle = palette[p.colorIdx];
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.quadraticCurveTo(p.size * 0.75, 0, 0, p.size);
          ctx.quadraticCurveTo(-p.size * 0.75, 0, 0, -p.size);
          ctx.fill();
        }
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  const handleJumpScene = (targetIdx: number) => {
    const runway = runwayRef.current;
    if (!runway) return;
    const maxScrollInRunway = Math.max(1, runway.offsetHeight - window.innerHeight);
    const targetProgress = targetIdx / Math.max(1, scenes.length - 1);
    const y = runway.offsetTop + maxScrollInRunway * Math.min(0.95, targetProgress);
    if (onScrollToY) {
      onScrollToY(y);
    } else {
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const currentScene = scenes[activeIdx] ?? scenes[0];

  return (
    <section
      id="opening"
      ref={runwayRef}
      aria-label="Ghost of Tsushima 5-Scene Hero Story"
      className="relative w-full h-[380vh] sm:h-[440vh] lg:h-[500vh] bg-[#110E0D]"
    >
      <div className="sticky top-0 h-[100dvh] min-h-[560px] w-full overflow-hidden">
        {/* Stacked 5 Ghost of Tsushima Scenes */}
        {scenes.map((scene, idx) => (
          <div
            key={scene.id}
            data-hero-bg={idx}
            style={{ zIndex: idx + 1 }}
            className="absolute inset-0 h-full w-full pointer-events-none will-change-transform"
          >
            <TsushimaMedia
              sceneId={scene.sceneId}
              src={scene.media.src}
              alt={scene.media.caption}
              className="h-full w-full object-cover"
            />
          </div>
        ))}

        {/* Editorial Gradient Scrim */}
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#110E0D]/88 via-[#110E0D]/46 to-[#110E0D]/15 pointer-events-none" />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#110E0D]/84 via-transparent to-[#110E0D]/45 pointer-events-none" />

        {/* Live Canvas 2D Wind, Pampas Grass & Particles */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 z-10 h-full w-full pointer-events-none"
        />

        {/* Foreground Content */}
        <div className="relative z-20 mx-auto max-w-7xl h-full px-5 sm:px-8 pt-20 pb-6 sm:pt-24 sm:pb-10 flex flex-col justify-between text-[#F8F2EA]">
          {/* Top Chapter Stamp + Scene Counter */}
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] sm:text-[11px] tracking-[0.22em] uppercase">
            <div className="flex items-center gap-3 min-w-0">
              <span className="seal-crimson px-2 py-0.5 font-jp text-xs font-semibold whitespace-nowrap shrink-0">
                {currentScene.kanji}
              </span>
              <span className="text-[#F8F2EA]/85 truncate">
                {currentScene.index} / 0{scenes.length} ·{" "}
                {currentScene.roleTag}
              </span>
            </div>

            <span className="hidden sm:inline-block border border-white/20 bg-black/45 px-3 py-1 backdrop-blur-sm text-[#F8F2EA]/85 whitespace-nowrap">
              TAP OR CLICK TO SLASH
            </span>
          </div>

          {/* Center 5-Scene Unique Dynamic Headlines */}
          <div className="relative my-auto min-h-[340px] flex items-center">
            {scenes.map((scene, idx) => {
              const isActive = activeIdx === idx;
              const isHeadingOne = idx === 0;
              return (
                <div
                  key={scene.id}
                  data-hero-text={idx}
                  className={cn(
                    "absolute inset-0 flex flex-col justify-center max-w-3xl",
                    isActive ? "pointer-events-auto" : "pointer-events-none"
                  )}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="font-jp text-3xl sm:text-5xl text-[#B52328] leading-none">
                      鬼
                    </span>
                    <span className="font-mono text-xs tracking-[0.2em] uppercase text-[#F8F2EA]/80">
                      {scene.kanji} · {scene.roleTag}
                    </span>
                  </div>

                  {isHeadingOne ? (
                    <h1 className="font-impact text-5xl sm:text-7xl md:text-8xl lg:text-[7.4rem] uppercase leading-[0.88] tracking-tight text-[#F8F2EA]">
                      {scene.titleTop}{" "}
                      <span className="text-[#B52328]">
                        {scene.titleAccent}
                      </span>
                    </h1>
                  ) : (
                    <h2 className="font-impact text-5xl sm:text-7xl md:text-8xl lg:text-[7.4rem] uppercase leading-[0.88] tracking-tight text-[#F8F2EA]">
                      {scene.titleTop}{" "}
                      <span className="text-[#B52328]">
                        {scene.titleAccent}
                      </span>
                    </h2>
                  )}

                  {idx === 0 && (
                    <div
                      ref={slashRuleRef}
                      aria-hidden="true"
                      className="mt-4 h-[2px] w-48 sm:w-72 origin-left bg-gradient-to-r from-[#B52328] via-[#C98E27] to-transparent"
                    />
                  )}

                  <p className="mt-5 font-serif italic text-xl sm:text-3xl text-[#F8F2EA]/90 max-w-2xl leading-snug">
                    {scene.subtitle}
                  </p>

                  {(idx === 0 || idx === scenes.length - 1) && (
                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => onNavigate("#work")}
                        className="katana-interactive inline-flex items-stretch bg-[#F8F2EA] text-[#110E0D] hover:bg-[#B52328] hover:text-[#F8F2EA] cursor-pointer"
                      >
                        <span className="px-5 py-3 font-mono text-xs font-semibold tracking-[0.18em] uppercase flex items-center gap-2">
                          <span>EXPLORE TALES</span>
                          <ArrowDown className="h-3.5 w-3.5" />
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onNavigate("#services")}
                        className="katana-interactive inline-flex items-stretch border border-[#F8F2EA]/40 bg-black/45 text-[#F8F2EA] hover:border-[#B52328] hover:bg-[#B52328] cursor-pointer"
                      >
                        <span className="px-5 py-3 font-mono text-xs font-semibold tracking-[0.18em] uppercase flex items-center gap-2">
                          <span>HIRE / COMMISSION</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Bottom Bar: Scroll Prompt + 5 Interactive Scene Stepper Pills */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-4">
            <div className="flex items-center gap-3 font-mono text-[10px] sm:text-[11px] tracking-[0.2em] uppercase text-[#F8F2EA]/80">
              <span className="inline-block h-2 w-2 rounded-full bg-[#B52328] animate-pulse" />
              <span>SCROLL DOWN &amp; UP TO SCRUB ALL 5 SCENES</span>
            </div>

            <div className="flex items-center gap-1.5 bg-black/50 border border-white/15 p-1">
              {scenes.map((scene, idx) => {
                const active = activeIdx === idx;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    aria-label={`Jump to Hero Scene ${scene.index}: ${scene.titleTop} ${scene.titleAccent}`}
                    onClick={() => handleJumpScene(idx)}
                    className={cn(
                      "px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] uppercase transition-colors cursor-pointer",
                      active
                        ? "bg-[#B52328] text-[#F8F2EA] font-semibold"
                        : "text-[#A89E91] hover:text-[#F8F2EA]"
                    )}
                  >
                    {scene.index}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
