"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { KATANA_CURSOR_IMAGE, SITE_CONFIG } from "@/data/site";

const PRELOAD_ASSETS = [
  "/tsushima/gallery/tsushima-06.jpg",
  "/tsushima/gallery/tsushima-25.jpg",
  KATANA_CURSOR_IMAGE ?? "/images/katana-cursor.png",
];

interface TsushimaPreloaderProps {
  onLockScroll: (locked: boolean) => void;
}

export function TsushimaPreloader({ onLockScroll }: TsushimaPreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const topCurtainRef = useRef<HTMLDivElement>(null);
  const botCurtainRef = useRef<HTMLDivElement>(null);
  const centerContentRef = useRef<HTMLDivElement>(null);
  const slashFlashRef = useRef<HTMLDivElement>(null);

  const [progress, setProgress] = useState<number>(0);
  const [parting, setParting] = useState<boolean>(false);
  const [done, setDone] = useState<boolean>(false);
  const hasExitedRef = useRef<boolean>(false);

  const runSplitCurtainExit = useCallback(() => {
    if (hasExitedRef.current) return;
    hasExitedRef.current = true;
    setParting(true);
    onLockScroll(false);

    const tl = gsap.timeline({
      onComplete: () => {
        setDone(true);
      },
    });

    if (slashFlashRef.current) {
      tl.fromTo(
        slashFlashRef.current,
        { scaleX: 0, opacity: 1 },
        { scaleX: 1, opacity: 1, duration: 0.22, ease: "power3.out" }
      ).to(slashFlashRef.current, { opacity: 0, duration: 0.24 }, "+=0.06");
    }

    if (centerContentRef.current) {
      tl.to(
        centerContentRef.current,
        { opacity: 0, scale: 1.03, duration: 0.22, ease: "power2.in" },
        "<"
      );
    }

    if (topCurtainRef.current && botCurtainRef.current) {
      tl.to(
        topCurtainRef.current,
        { yPercent: -100, duration: 0.65, ease: "power4.inOut" },
        "-=0.12"
      ).to(
        botCurtainRef.current,
        { yPercent: 100, duration: 0.65, ease: "power4.inOut" },
        "<"
      );
    } else {
      setDone(true);
    }
  }, [onLockScroll]);

  useEffect(() => {
    // Skip preloader cleanly when returning to an anchor hash (e.g. /#work) or reduced motion
    const hasHash = Boolean(window.location.hash && window.location.hash !== "#opening");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (hasHash || reduced) {
      const skipTid = window.setTimeout(() => {
        hasExitedRef.current = true;
        onLockScroll(false);
        setDone(true);
      }, 0);
      return () => window.clearTimeout(skipTid);
    }

    onLockScroll(true);

    let minElapsed = false;
    let assetsReady = false;
    const minTid = window.setTimeout(() => {
      minElapsed = true;
      if (assetsReady) {
        counterProxy.completeHold();
      }
    }, 1550);

    const maxCapTid = window.setTimeout(() => {
      assetsReady = true;
      minElapsed = true;
      counterProxy.completeHold();
    }, 2600);

    // Preload hero & cursor assets cleanly
    let loadedCount = 0;
    const markOne = () => {
      loadedCount += 1;
      if (loadedCount >= PRELOAD_ASSETS.length) {
        assetsReady = true;
        if (minElapsed) {
          counterProxy.completeHold();
        }
      }
    };
    PRELOAD_ASSETS.forEach((src) => {
      const img = new Image();
      img.onload = markOne;
      img.onerror = markOne;
      img.src = src;
    });

    const state = { val: 0 };
    let finishStarted = false;

    const tween = gsap.to(state, {
      val: 92,
      duration: 1.45,
      ease: "power2.out",
      onUpdate: () => {
        setProgress(Math.round(state.val));
      },
    });

    const counterProxy = {
      completeHold: () => {
        if (finishStarted || hasExitedRef.current) return;
        finishStarted = true;
        tween.kill();
        gsap.to(state, {
          val: 100,
          duration: 0.32,
          ease: "power2.inOut",
          onUpdate: () => {
            setProgress(Math.round(state.val));
          },
          onComplete: () => {
            runSplitCurtainExit();
          },
        });
      },
    };

    return () => {
      window.clearTimeout(minTid);
      window.clearTimeout(maxCapTid);
      tween.kill();
      onLockScroll(false);
    };
  }, [onLockScroll, runSplitCurtainExit]);

  if (done) return null;

  const phaseLabel =
    progress < 35
      ? "UNSHEATHING BLADE..."
      : progress < 75
        ? "INKING CHAPTER 01..."
        : "ENTER TSUSHIMA";

  const clamped = Math.min(100, Math.max(0, progress));

  return (
    <div
      ref={rootRef}
      role="status"
      aria-live="polite"
      aria-label="Loading Yatin Khandelwal Portfolio"
      className={`fixed inset-0 z-[120] overflow-hidden select-none ${
        parting ? "pointer-events-none" : "pointer-events-auto"
      }`}
    >
      {/* Top & Bottom Sumi-e Ink Curtains for Katana Split Reveal */}
      <div
        ref={topCurtainRef}
        className="absolute top-0 left-0 right-0 h-1/2 bg-[#110E0D] border-b border-white/5 will-change-transform"
      />
      <div
        ref={botCurtainRef}
        className="absolute bottom-0 left-0 right-0 h-1/2 bg-[#110E0D] border-t border-white/5 will-change-transform"
      />

      {/* Horizontal Katana Slash Flash Line across center split */}
      <div
        ref={slashFlashRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[2px] z-30 origin-left bg-[#FFF8EE] shadow-[0_0_24px_#B52328] scale-x-0 opacity-0"
      />

      {/* Centered Typography, Hollow-to-Fill Reveal & Katana Track */}
      <div
        ref={centerContentRef}
        className="relative z-20 h-full w-full flex flex-col justify-between px-5 sm:px-10 py-8 sm:py-10 text-[#F8F2EA]"
      >
        {/* Top Row: Chapter Kanji Seal + Live 000–100 Counter */}
        <div className="flex items-center justify-between gap-4 font-mono text-[11px] tracking-[0.22em] uppercase">
          <div className="flex items-center gap-3">
            <span className="seal-crimson px-2.5 py-0.5 font-jp text-xs font-semibold whitespace-nowrap shrink-0">
              第一章
            </span>
            <span className="text-[#A89E91]">{phaseLabel}</span>
          </div>

          <span className="text-xl sm:text-2xl font-semibold text-[#F8F2EA] tabular-nums">
            {String(clamped).padStart(3, "0")}
          </span>
        </div>

        {/* Center Brand Stroke-to-Fill Reveal + Katana Track */}
        <div className="mx-auto w-full max-w-5xl text-center">
          <p className="font-mono text-[10px] sm:text-xs tracking-[0.28em] text-[#C98E27] uppercase mb-3">
            GHOST OF TSUSHIMA · PORTFOLIO MONOGRAPH
          </p>

          <div className="relative inline-block leading-[0.88] tracking-tight uppercase font-impact text-5xl sm:text-7xl md:text-8xl lg:text-[7.8rem]">
            {/* Hollow Outline Base */}
            <span
              aria-hidden="true"
              style={{
                WebkitTextStroke: "1.5px rgba(244, 239, 230, 0.28)",
                color: "transparent",
              }}
              className="block"
            >
              {SITE_CONFIG.firstName} {SITE_CONFIG.lastName}
            </span>

            {/* Filled Crimson & Ivory Overlay Unveiled Left-to-Right */}
            <span
              style={{
                clipPath: `inset(0 ${100 - clamped}% 0 0)`,
              }}
              className="absolute inset-0 block transition-[clip-path] duration-75"
            >
              <span className="text-[#F4EFE6]">{SITE_CONFIG.firstName} </span>
              <span className="text-[#B52328]">{SITE_CONFIG.lastName}</span>
            </span>
          </div>

          {/* Katana Steel Progress Bar + Masamune Blade Marker */}
          <div className="relative mx-auto mt-8 max-w-md h-[2px] bg-white/15">
            <div
              className="h-full origin-left bg-gradient-to-r from-[#B52328] via-[#C98E27] to-[#FFF8EE]"
              style={{ transform: `scaleX(${clamped / 100})` }}
            />
            <img
              src={KATANA_CURSOR_IMAGE ?? "/images/katana-cursor.png"}
              alt=""
              aria-hidden="true"
              style={{ left: `${clamped}%` }}
              className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 h-9 w-9 object-contain drop-shadow-[0_0_10px_rgba(181,35,40,0.85)] pointer-events-none"
            />
          </div>
        </div>

        {/* Bottom Row: Subtle Craft Metadata + Instant Skip */}
        <div className="flex items-center justify-between gap-4 font-mono text-[10px] tracking-[0.2em] uppercase text-[#A89E91]">
          <span>UI DESIGN · AI / ML · SYSTEMS</span>

          <button
            type="button"
            onClick={runSplitCurtainExit}
            className="border border-white/25 px-3 py-1.5 text-[#F8F2EA] hover:border-[#B52328] hover:text-[#B52328] transition-colors cursor-pointer"
          >
            SKIP →
          </button>
        </div>
      </div>
    </div>
  );
}
