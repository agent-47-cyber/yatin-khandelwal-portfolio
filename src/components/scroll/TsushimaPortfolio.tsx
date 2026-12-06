"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TsushimaTopBar } from "@/components/scroll/TsushimaTopBar";
import { KatanaCursor } from "@/components/scroll/KatanaCursor";
import { ScrollKatanaRail } from "@/components/scroll/ScrollKatanaRail";
import { TsushimaArtifact3DCanvas } from "@/components/scroll/TsushimaArtifact3DCanvas";
import { TsushimaPreloader } from "@/components/scroll/TsushimaPreloader";
import { TsushimaHeroStage } from "@/components/scroll/TsushimaHeroStage";
import { TalesSection } from "@/components/scroll/TalesSection";
import { ArsenalStackSection } from "@/components/scroll/ArsenalStackSection";
import { CinemaReelSection } from "@/components/scroll/CinemaReelSection";
import { ChronicleSection } from "@/components/scroll/ChronicleSection";
import { FreelanceSection } from "@/components/scroll/FreelanceSection";
import { ContactColophon } from "@/components/scroll/ContactColophon";

gsap.registerPlugin(ScrollTrigger);

export function TsushimaPortfolio() {
  const lenisRef = useRef<Lenis | null>(null);
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  // Sync Lenis + GSAP ScrollTrigger + global scroll progress bar
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });
    lenisRef.current = lenis;

    const updateProgress = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setScrollProgress(window.scrollY / maxScroll);
      ScrollTrigger.update();
    };

    lenis.on("scroll", updateProgress);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onLoadRefresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoadRefresh);
    const refreshTid = window.setTimeout(() => ScrollTrigger.refresh(), 300);

    return () => {
      window.clearTimeout(refreshTid);
      window.removeEventListener("load", onLoadRefresh);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = (selector: string) => {
    const target = document.querySelector(selector);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target as HTMLElement, { offset: 0 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleScrollToY = (y: number) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(y);
    } else {
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const handleLockScroll = useCallback((locked: boolean) => {
    if (locked) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
      ScrollTrigger.refresh();
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-[#110E0D]">
      <TsushimaPreloader onLockScroll={handleLockScroll} />
      <KatanaCursor />
      <TsushimaArtifact3DCanvas scrollProgress={scrollProgress} />

      <TsushimaTopBar
        scrollProgress={scrollProgress}
        onNavigate={handleNavigate}
      />

      <ScrollKatanaRail
        scrollProgress={scrollProgress}
        onNavigate={handleNavigate}
      />

      <main>
        <TsushimaHeroStage
          onNavigate={handleNavigate}
          onScrollToY={handleScrollToY}
        />
        <TalesSection />
        <ArsenalStackSection />
        <CinemaReelSection />
        <ChronicleSection />
        <FreelanceSection />
        <ContactColophon
          onReadAgain={() => handleNavigate("#opening")}
          onStartProject={() => handleNavigate("#services")}
        />
      </main>
    </div>
  );
}
