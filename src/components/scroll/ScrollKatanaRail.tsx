"use client";

import React from "react";
import { cn } from "@/lib/utils";

const CHAPTERS = [
  { id: "#opening", roman: "I", label: "Story" },
  { id: "#work", roman: "II", label: "Tales" },
  { id: "#stack", roman: "III", label: "Stack" },
  { id: "#reel", roman: "IV", label: "30 Frames" },
  { id: "#story", roman: "V", label: "Chronicle" },
  { id: "#services", roman: "VI", label: "For Hire" },
];

interface ScrollKatanaRailProps {
  scrollProgress: number;
  onNavigate: (selector: string) => void;
}

export function ScrollKatanaRail({
  scrollProgress,
  onNavigate,
}: ScrollKatanaRailProps) {
  const clamped = Math.min(1, Math.max(0, scrollProgress));
  const activeIdx = Math.min(
    CHAPTERS.length - 1,
    Math.floor(clamped * CHAPTERS.length)
  );
  // Blade unsheathes downward smoothly 0 -> 112px as the page scrolls
  const bladeTravel = Math.round(clamped * 110);

  return (
    <aside
      aria-label="Story scroll blade"
      className="fixed right-4 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-center gap-4 pointer-events-auto"
    >
      {/* Dynamic Unsheathing Katana Gauge */}
      <div
        title={`Scroll Progress: ${Math.round(clamped * 100)}%`}
        className="relative w-8 h-44 flex flex-col items-center bg-[#110E0D]/75 backdrop-blur-md border border-white/15 py-2 shadow-xl overflow-hidden"
      >
        <span className="font-jp text-[10px] text-[#C98E27] mb-1">刀</span>

        {/* Saya (Scabbard) top collar + Unsheathing Steel Blade */}
        <div className="relative w-3 flex-1 flex justify-center">
          {/* Sheath track */}
          <div className="w-[2px] h-full bg-white/15" />

          {/* Moving Steel Katana */}
          <div
            className="absolute top-0 flex flex-col items-center transition-transform duration-75 will-change-transform"
            style={{ transform: `translateY(${bladeTravel}px)` }}
          >
            {/* Tsuka hilt */}
            <div className="w-1.5 h-4 bg-[#B52328] border border-[#F8F2EA]/60" />
            {/* Bronze tsuba */}
            <div className="w-4 h-1 bg-[#C98E27]" />
            {/* Gleaming blade */}
            <div className="w-[3px] h-10 bg-gradient-to-b from-[#F8F2EA] via-[#D8D1C7] to-[#B52328]" />
          </div>
        </div>

        <span className="font-mono text-[9px] text-[#F8F2EA]/75 mt-1">
          {String(Math.round(clamped * 100)).padStart(2, "0")}%
        </span>
      </div>

      {/* Chapter Dots */}
      <nav
        aria-label="Chapter quick jump"
        className="flex flex-col items-center gap-1.5 bg-[#110E0D]/75 backdrop-blur-md border border-white/15 px-1.5 py-2"
      >
        {CHAPTERS.map((ch, idx) => {
          const active = idx === activeIdx;
          return (
            <button
              key={ch.id}
              type="button"
              title={`${ch.roman} · ${ch.label}`}
              aria-label={`Jump to ${ch.label}`}
              onClick={() => onNavigate(ch.id)}
              className={cn(
                "w-5 h-5 flex items-center justify-center font-mono text-[9px] transition-all cursor-pointer",
                active
                  ? "bg-[#B52328] text-[#F8F2EA] font-semibold scale-105"
                  : "text-[#A89E91] hover:text-[#F8F2EA]"
              )}
            >
              {ch.roman}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
