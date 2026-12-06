"use client";

import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

const NAV_ITEMS = [
  { id: "#opening", num: "01", label: "STORY" },
  { id: "#work", num: "02", label: "TALES" },
  { id: "#stack", num: "03", label: "STACK" },
  { id: "#story", num: "04", label: "CHRONICLE" },
  { id: "#services", num: "05", label: "FOR HIRE" },
  { id: "#contact", num: "06", label: "CONTACT" },
];

interface TsushimaTopBarProps {
  scrollProgress: number;
  onNavigate: (selector: string) => void;
}

export function TsushimaTopBar({
  scrollProgress,
  onNavigate,
}: TsushimaTopBarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (selector: string) => {
    setMobileOpen(false);
    onNavigate(selector);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-14 bg-[#110E0D]/88 backdrop-blur-md border-b border-white/10 text-[#F8F2EA]">
      {/* Live Top Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-[#B52328] transition-transform duration-75"
        style={{
          transform: `scaleX(${Math.min(1, Math.max(0, scrollProgress))})`,
        }}
      />

      <div className="mx-auto max-w-7xl h-full px-4 sm:px-8 flex items-center justify-between gap-4">
        {/* Brand Identity */}
        <button
          type="button"
          onClick={() => handleLinkClick("#opening")}
          className="inline-flex items-center gap-2.5 cursor-pointer group shrink-0"
        >
          <span className="seal-crimson flex h-7 w-7 items-center justify-center font-jp text-xs font-semibold transition-transform group-hover:scale-105">
            鬼
          </span>
          <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#F8F2EA]">
            {SITE_CONFIG.firstName} {SITE_CONFIG.lastName}
          </span>
        </button>

        {/* Desktop / iPad Landscape Smooth-Scroll Navigation */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-6">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleLinkClick(item.id)}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.18em] uppercase text-[#F8F2EA]/75 hover:text-[#F8F2EA] transition-colors cursor-pointer"
            >
              <span className="text-[#B52328] font-semibold">{item.num}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Mobile & iPad Portrait Chapter Menu Button */}
        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close chapter menu" : "Open chapter menu"}
          onClick={() => setMobileOpen((v) => !v)}
          className="lg:hidden inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] uppercase border border-white/20 px-2.5 py-1.5 text-[#F8F2EA] cursor-pointer"
        >
          {mobileOpen ? (
            <X className="h-3.5 w-3.5 text-[#B52328]" />
          ) : (
            <Menu className="h-3.5 w-3.5 text-[#B52328]" />
          )}
          <span>CHAPTERS</span>
        </button>
      </div>

      {/* Mobile & iPad Portrait Dropdown Navigation */}
      {mobileOpen && (
        <div className="lg:hidden absolute top-14 left-0 right-0 bg-[#110E0D]/96 backdrop-blur-md border-b border-white/15 px-5 py-4 shadow-2xl">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className="flex items-center gap-2 border border-white/15 px-3 py-2.5 font-mono text-[11px] tracking-[0.16em] uppercase text-[#F8F2EA] hover:border-[#B52328] text-left cursor-pointer"
              >
                <span className="text-[#B52328] font-semibold">{item.num}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
