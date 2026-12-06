"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Ghost of Tsushima tactile SVG relics — Makimono scrolls, Sakai katana & sheath,
 * throwing Kunai trio, Ghost Menpo mask, Straw Roningasa hat, Torii gate, and Smoke Bomb.
 * Designed for bidirectional GSAP ScrollTrigger transitions + click micro-interactions.
 */

export function MakimonoScrollArtifact({
  className,
}: {
  className?: string;
}) {
  const [quoteIdx, setQuoteIdx] = useState<number | null>(null);
  const quotes = [
    "True strength is discipline unseen.",
    "One strike, zero wasted motion.",
    "Build for the storm, ship in the wind.",
  ];

  return (
    <div className={cn("relative inline-flex items-center gap-3", className)}>
      <button
        type="button"
        title="Click to unroll Makimono wisdom"
        onClick={() =>
          setQuoteIdx((cur) => (cur === null ? 0 : (cur + 1) % quotes.length))
        }
        className="katana-interactive group relative inline-flex items-center cursor-pointer focus:outline-none"
      >
        <svg
          width="176"
          height="46"
          viewBox="0 0 176 46"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-sm transition-transform duration-300 group-hover:scale-[1.03]"
        >
          {/* Washi parchment sheet */}
          <rect
            x="16"
            y="8"
            width="144"
            height="30"
            fill="#EFE6D8"
            stroke="#1A1614"
            strokeWidth="1.4"
          />
          <line
            x1="28"
            y1="17"
            x2="148"
            y2="17"
            stroke="#B52328"
            strokeWidth="1.1"
            strokeOpacity="0.65"
          />
          <line
            x1="28"
            y1="24"
            x2="132"
            y2="24"
            stroke="#1A1614"
            strokeWidth="1.1"
            strokeOpacity="0.45"
          />
          <line
            x1="28"
            y1="30"
            x2="112"
            y2="30"
            stroke="#1A1614"
            strokeWidth="1.1"
            strokeOpacity="0.3"
          />
          {/* Crimson hanko dot */}
          <rect x="136" y="21" width="12" height="12" fill="#B52328" />
          {/* Left roller */}
          <rect
            x="8"
            y="3"
            width="10"
            height="40"
            rx="2"
            fill="#1A1614"
            stroke="#C98E27"
            strokeWidth="1.3"
          />
          <circle cx="13" cy="23" r="2.2" fill="#C98E27" />
          {/* Right roller */}
          <rect
            x="158"
            y="3"
            width="10"
            height="40"
            rx="2"
            fill="#1A1614"
            stroke="#C98E27"
            strokeWidth="1.3"
          />
          <circle cx="163" cy="23" r="2.2" fill="#C98E27" />
        </svg>
      </button>

      {quoteIdx !== null && (
        <span className="border border-[#B52328]/40 bg-[#EFE6D8] px-3 py-1 font-serif italic text-xs text-[#1A1614] shadow-sm">
          &ldquo;{quotes[quoteIdx]}&rdquo;
        </span>
      )}
    </div>
  );
}

export function KatanaDividerArtifact({ className }: { className?: string }) {
  const [glint, setGlint] = useState(false);

  return (
    <button
      type="button"
      aria-label="Strike Sakai katana divider"
      title="Click to flash steel edge"
      onClick={() => {
        setGlint(true);
        window.setTimeout(() => setGlint(false), 550);
      }}
      className={cn(
        "group relative w-full py-2 flex items-center justify-center cursor-pointer focus:outline-none",
        className
      )}
    >
      <svg
        viewBox="0 0 640 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full max-w-2xl h-9 overflow-visible"
      >
        {/* Dark lacquered Saya (Scabbard) */}
        <rect
          x="16"
          y="15"
          width="320"
          height="7"
          rx="3"
          fill="#1A1614"
          stroke="#62584F"
          strokeWidth="1"
        />
        <rect x="48" y="14" width="18" height="9" fill="#B52328" />
        {/* Gleaming Steel Katana Blade unsheathed */}
        <path
          d="M336 16.5L612 13L626 17.5L608 21.5L336 20.5V16.5Z"
          fill={glint ? "#FFF9EE" : "#E5DED2"}
          stroke="#1A1614"
          strokeWidth="1.2"
          className="transition-colors duration-300"
        />
        <path d="M338 18.2H612" stroke="#B52328" strokeWidth="1" />
        {/* Golden Tsuba Guard */}
        <rect
          x="330"
          y="8"
          width="6"
          height="21"
          rx="1.5"
          fill="#C98E27"
          stroke="#110E0D"
          strokeWidth="1.1"
        />
        {/* Diamond-wrapped Tsuka Hilt */}
        <rect
          x="230"
          y="14"
          width="100"
          height="9"
          rx="2"
          fill="#1A1614"
          stroke="#B52328"
          strokeWidth="1.1"
        />
        <path
          d="M242 15L250 22M256 15L264 22M270 15L278 22M284 15L292 22M298 15L306 22M312 15L320 22"
          stroke="#F4EFE6"
          strokeWidth="1.1"
        />
      </svg>
    </button>
  );
}

export function KunaiTrioArtifact({ className }: { className?: string }) {
  const [spinCount, setSpinCount] = useState(0);

  return (
    <button
      type="button"
      aria-label="Spin throwing Kunai tools"
      title="Click to spin Ghost Kunai"
      onClick={() => setSpinCount((c) => c + 1)}
      className={cn(
        "katana-interactive group relative inline-flex items-center gap-2 cursor-pointer focus:outline-none",
        className
      )}
    >
      {[0, 1, 2].map((i) => (
        <svg
          key={i}
          width="44"
          height="44"
          viewBox="0 0 44 44"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{
            transform: `rotate(${spinCount * 180 + (i - 1) * 18}deg)`,
          }}
          className="transition-transform duration-500 ease-out"
        >
          {/* Steel Kunai Leaf Blade */}
          <path
            d="M22 4L29 21L22 25L15 21L22 4Z"
            fill="#F4EFE6"
            stroke="#110E0D"
            strokeWidth="1.3"
          />
          <line x1="22" y1="6" x2="22" y2="24" stroke="#B52328" strokeWidth="1.2" />
          {/* Wrapped Grip */}
          <rect x="20.5" y="25" width="3" height="9" fill="#1A1614" />
          {/* Pommel Ring */}
          <circle
            cx="22"
            cy="37"
            r="3.2"
            stroke="#C98E27"
            strokeWidth="1.6"
            fill="none"
          />
        </svg>
      ))}
    </button>
  );
}

export function GhostMaskArtifact({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
    >
      {/* Sakai Clan Twin-Mountain Emblem Halo */}
      <circle
        cx="60"
        cy="60"
        r="52"
        stroke="#B52328"
        strokeWidth="1.4"
        strokeOpacity="0.55"
        strokeDasharray="6 4"
      />
      {/* Stylized Ghost Menpo Mask */}
      <path
        d="M28 42C28 30 42 22 60 22C78 22 92 30 92 42L87 82L60 100L33 82L28 42Z"
        fill="#151110"
        stroke="#C98E27"
        strokeWidth="1.6"
      />
      {/* Brow plates */}
      <path d="M35 43L56 50L50 56L33 50L35 43Z" fill="#B52328" />
      <path d="M85 43L64 50L70 56L87 50L85 43Z" fill="#B52328" />
      {/* Crimson Fang Menpo lower guard */}
      <path
        d="M36 66L60 76L84 66L79 84L60 95L41 84L36 66Z"
        fill="#110E0D"
        stroke="#B52328"
        strokeWidth="1.4"
      />
      <path
        d="M44 74L49 82M54 77L57 85M66 77L63 85M76 74L71 82"
        stroke="#F4EFE6"
        strokeWidth="1.3"
      />
    </svg>
  );
}

export function StrawKasaArtifact({ className }: { className?: string }) {
  const [tilt, setTilt] = useState(false);

  return (
    <button
      type="button"
      aria-label="Tilt Ronin Kasa hat"
      title="Click to tip hat"
      onClick={() => setTilt((v) => !v)}
      className={cn(
        "inline-block cursor-pointer focus:outline-none transition-transform duration-500",
        tilt ? "-rotate-6 scale-105" : "rotate-0",
        className
      )}
    >
      <svg
        width="136"
        height="58"
        viewBox="0 0 136 58"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M68 6L130 42C102 48 34 48 6 42L68 6Z"
          fill="#EFE6D8"
          stroke="#1A1614"
          strokeWidth="1.6"
        />
        <path
          d="M68 6L46 45M68 6L68 46M68 6L90 45M32 27C55 31 81 31 104 27"
          stroke="#62584F"
          strokeWidth="1"
          strokeOpacity="0.65"
        />
        {/* Crimson chin cord */}
        <path
          d="M48 45L58 55M88 45L78 55"
          stroke="#B52328"
          strokeWidth="1.6"
        />
      </svg>
    </button>
  );
}

export function ToriiShrineArtifact({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
    >
      {/* Kasagi top beam */}
      <path
        d="M12 22C46 30 114 30 148 22L142 32C112 37 48 37 18 32L12 22Z"
        fill="#110E0D"
        stroke="#F8F2EA"
        strokeWidth="1.2"
        strokeOpacity="0.5"
      />
      {/* Nuki tie beam */}
      <rect
        x="24"
        y="46"
        width="112"
        height="7"
        fill="#110E0D"
        stroke="#F8F2EA"
        strokeWidth="1"
        strokeOpacity="0.4"
      />
      {/* Left & Right Pillars */}
      <rect x="40" y="31" width="9" height="82" fill="#110E0D" />
      <rect x="111" y="31" width="9" height="82" fill="#110E0D" />
      {/* Center Plaque */}
      <rect x="74" y="33" width="12" height="15" fill="#C98E27" />
    </svg>
  );
}

export function SmokeBombHankoArtifact({ className }: { className?: string }) {
  const [popped, setPopped] = useState(false);

  return (
    <button
      type="button"
      aria-label="Drop Tsushima Kemuridama smoke bomb"
      title="Click to trigger Kemuridama puff"
      onClick={() => {
        setPopped(true);
        window.setTimeout(() => setPopped(false), 750);
      }}
      className={cn(
        "katana-interactive relative inline-flex items-center gap-2 cursor-pointer focus:outline-none",
        className
      )}
    >
      {popped && (
        <span
          aria-hidden="true"
          className="absolute -inset-3 rounded-full bg-[#B52328]/35 animate-ping pointer-events-none"
        />
      )}
      <svg
        width="44"
        height="44"
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Neck fuse */}
        <path d="M22 6C24 2 28 3 30 6" stroke="#C98E27" strokeWidth="1.6" />
        <rect x="18" y="8" width="8" height="4" fill="#1A1614" stroke="#C98E27" />
        {/* Round Kemuridama Orb */}
        <circle
          cx="22"
          cy="25"
          r="13"
          fill="#191413"
          stroke="#B52328"
          strokeWidth="1.6"
        />
        {/* Sakai Crimson Band */}
        <path
          d="M10 25H34"
          stroke="#B52328"
          strokeWidth="2.5"
        />
        <circle cx="22" cy="25" r="3" fill="#F4EFE6" />
      </svg>
    </button>
  );
}
