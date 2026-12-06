"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Dialog } from "@base-ui/react/dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { TSUSHIMA_SCENES } from "@/data/site";

gsap.registerPlugin(ScrollTrigger);

export function CinemaReelSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const topRow = TSUSHIMA_SCENES.slice(0, 15);
  const bottomRow = TSUSHIMA_SCENES.slice(15, 30);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.to("[data-stmt-left]", {
        xPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "center top",
          scrub: 0.7,
        },
      });
      gsap.to("[data-stmt-right]", {
        xPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "center top",
          scrub: 0.7,
        },
      });

      gsap.fromTo(
        "[data-reel-top]",
        { xPercent: 0 },
        {
          xPercent: -28,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-reel-wrap]",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.85,
          },
        }
      );

      gsap.fromTo(
        "[data-reel-bottom]",
        { xPercent: -28 },
        {
          xPercent: 0,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-reel-wrap]",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.85,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const activeScene =
    selectedIdx !== null ? TSUSHIMA_SCENES[selectedIdx] : null;

  return (
    <section
      id="reel"
      ref={sectionRef}
      aria-label="Full stack. No fluff. Real ship."
      className="ink-surface py-20 sm:py-28 overflow-hidden border-t border-white/10"
    >
      {/* Kinetic Statement */}
      <div className="relative z-20 mx-auto max-w-7xl px-5 sm:px-8 mb-14 space-y-2 select-none">
        <p
          data-stmt-left
          className="font-impact text-5xl sm:text-8xl uppercase leading-[0.9] text-[#F8F2EA]"
        >
          FULL STACK.
        </p>
        <p
          data-stmt-right
          className="font-impact text-5xl sm:text-8xl uppercase leading-[0.9] text-[#B52328] text-right"
        >
          NO FLUFF.
        </p>
        <p
          data-stmt-left
          className="font-impact text-5xl sm:text-8xl uppercase leading-[0.9] text-[#F8F2EA]"
        >
          REAL SHIP.
        </p>
      </div>

      {/* 30-Frame Dual-Row Parallax Cinema Reel */}
      <div data-reel-wrap className="relative z-20 space-y-4">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 flex items-center justify-between gap-4 font-mono text-[11px] tracking-[0.2em] uppercase text-[#A89E91]">
          <span>TSUSHIMA CINEMA ARCHIVE · ALL 30 FRAMES</span>
          <span>CLICK ANY FRAME TO INSPECT</span>
        </div>

        {/* Row 1: Frames 01–15 */}
        <div data-reel-top className="flex gap-4 w-max px-5">
          {topRow.map((scene, idx) => (
            <button
              key={scene.id}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className="group relative w-[240px] sm:w-[300px] aspect-[16/10] shrink-0 overflow-hidden border border-white/15 bg-[#191413] cursor-pointer text-left"
            >
              <img
                src={scene.src}
                alt={scene.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-3 flex items-end justify-between">
                <span className="font-mono text-[10px] tracking-[0.16em] text-[#F8F2EA] uppercase">
                  {scene.index} · {scene.title}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Row 2: Frames 16–30 */}
        <div data-reel-bottom className="flex gap-4 w-max px-5">
          {bottomRow.map((scene, idx) => (
            <button
              key={scene.id}
              type="button"
              onClick={() => setSelectedIdx(15 + idx)}
              className="group relative w-[240px] sm:w-[300px] aspect-[16/10] shrink-0 overflow-hidden border border-white/15 bg-[#191413] cursor-pointer text-left"
            >
              <img
                src={scene.src}
                alt={scene.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-3 flex items-end justify-between">
                <span className="font-mono text-[10px] tracking-[0.16em] text-[#F8F2EA] uppercase">
                  {scene.index} · {scene.title}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Dialog */}
      <Dialog.Root
        open={selectedIdx !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedIdx(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm" />
          <Dialog.Popup className="fixed inset-4 sm:inset-10 z-50 m-auto max-w-5xl max-h-[88vh] flex flex-col bg-[#110E0D] border border-white/20 text-[#F8F2EA] overflow-hidden shadow-2xl outline-none">
            {activeScene && (
              <>
                <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/15">
                  <div className="font-mono text-xs tracking-[0.18em] uppercase">
                    <span className="text-[#B52328] font-semibold">
                      {activeScene.index} / {TSUSHIMA_SCENES.length}
                    </span>{" "}
                    · {activeScene.title}
                  </div>
                  <Dialog.Close className="p-1 text-[#A89E91] hover:text-[#F8F2EA] cursor-pointer">
                    <X className="h-4 w-4" />
                  </Dialog.Close>
                </div>

                <div className="relative flex-1 min-h-0 bg-black flex items-center justify-center p-2">
                  <img
                    src={activeScene.src}
                    alt={activeScene.caption}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>

                <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-t border-white/15 bg-[#151110]">
                  <p className="font-serif italic text-base text-[#F8F2EA]/85">
                    {activeScene.caption}
                  </p>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIdx((i) =>
                          i === null
                            ? 0
                            : (i - 1 + TSUSHIMA_SCENES.length) %
                              TSUSHIMA_SCENES.length
                        )
                      }
                      aria-label="Previous frame"
                      className="border border-white/25 p-2 hover:border-[var(--accent)] cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIdx((i) =>
                          i === null ? 0 : (i + 1) % TSUSHIMA_SCENES.length
                        )
                      }
                      aria-label="Next frame"
                      className="border border-white/25 p-2 hover:border-[var(--accent)] cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </>
            )}
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
