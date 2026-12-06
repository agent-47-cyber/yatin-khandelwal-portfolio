"use client";

import React, { useEffect, useRef } from "react";
import { KATANA_CURSOR_IMAGE } from "@/data/site";

interface TrailPoint {
  x: number;
  y: number;
  age: number;
}

interface KatanaSlash {
  x: number;
  y: number;
  angle: number;
  length: number;
  flash: number;
  scarLife: number;
}

interface SlashParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  rot: number;
  vRot: number;
  kind: "spark" | "petal" | "drop";
}

const SLASH_ANGLES = [-0.56, 0.45, -0.24, 0.7, -0.84];

export function KatanaCursor() {
  const katanaRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d") ?? null;
    if (canvas) {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    const syncCursorClass = () => {
      const isDesktopFine =
        window.matchMedia("(pointer: fine) and (hover: hover)").matches &&
        window.innerWidth >= 1024;
      if (isDesktopFine) {
        document.documentElement.classList.add("katana-cursor-active");
      } else {
        document.documentElement.classList.remove("katana-cursor-active");
      }
      return isDesktopFine;
    };

    let desktopActive = syncCursorClass();

    const baseAngle = KATANA_CURSOR_IMAGE ? 0 : -38;

    const pos = {
      tx: window.innerWidth * 0.5,
      ty: window.innerHeight * 0.5,
      x: window.innerWidth * 0.5,
      y: window.innerHeight * 0.5,
      angle: baseAngle,
      targetAngle: baseAngle,
      hover: false,
      swing: 0,
      visible: false,
    };

    let combo = 0;
    let lastClickMs = 0;

    const trail: TrailPoint[] = [];
    const slashes: KatanaSlash[] = [];
    const particles: SlashParticle[] = [];

    const onResize = () => {
      if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
      desktopActive = syncCursorClass();
    };

    const onPointerMove = (e: PointerEvent) => {
      const dx = e.clientX - pos.tx;
      const dy = e.clientY - pos.ty;
      pos.tx = e.clientX;
      pos.ty = e.clientY;
      pos.visible = true;

      if (desktopActive && Math.hypot(dx, dy) > 2) {
        const moveAngle = (Math.atan2(dy, dx) * 180) / Math.PI;
        pos.targetAngle = baseAngle + Math.max(-20, Math.min(20, moveAngle * 0.14));
        trail.push({ x: e.clientX, y: e.clientY, age: 1 });
        if (trail.length > 20) trail.shift();
      }

      const target = e.target as HTMLElement | null;
      pos.hover = Boolean(
        target?.closest('a, button, input, textarea, select, [role="button"]')
      );
    };

    const onPointerDown = (e: PointerEvent) => {
      const now = performance.now();
      combo = now - lastClickMs < 680 ? Math.min(combo + 1, 6) : 1;
      lastClickMs = now;
      pos.swing = 1;

      const angle =
        SLASH_ANGLES[(combo - 1) % SLASH_ANGLES.length] +
        (Math.random() - 0.5) * 0.12;
      const length = 210 + combo * 26;

      slashes.push({
        x: e.clientX,
        y: e.clientY,
        angle,
        length,
        flash: 1,
        scarLife: 1,
      });
      if (slashes.length > 10) slashes.shift();

      const cos = Math.cos(angle);
      const sin = Math.sin(angle);

      // Steel sparks + crimson ink droplets + maple petals along the UI cut
      for (let i = 0; i < 14; i++) {
        const offset = (Math.random() - 0.5) * length * 0.65;
        const speed = 2.4 + Math.random() * 6.5;
        const scatterAngle = angle + (Math.random() - 0.5) * 1.4;
        const kind: SlashParticle["kind"] =
          i < 7 ? "spark" : i < 11 ? "drop" : "petal";
        particles.push({
          x: e.clientX + cos * offset,
          y: e.clientY + sin * offset,
          vx: Math.cos(scatterAngle) * speed * (i % 2 === 0 ? 1 : -1),
          vy: Math.sin(scatterAngle) * speed * (i % 2 === 0 ? 1 : -1) - 0.8,
          size: kind === "petal" ? 5.5 + Math.random() * 4 : 2 + Math.random() * 3,
          life: 1,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.14,
          kind,
        });
      }
    };

    const onPointerLeave = () => {
      pos.visible = false;
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);

    let rafId = 0;

    const frame = () => {
      pos.x += (pos.tx - pos.x) * 0.24;
      pos.y += (pos.ty - pos.y) * 0.24;
      pos.angle += (pos.targetAngle - pos.angle) * 0.18;
      if (pos.swing > 0) pos.swing = Math.max(0, pos.swing - 0.09);

      const hoverTilt = pos.hover ? -12 : 0;
      const swingArc = Math.sin(pos.swing * Math.PI) * -46;
      const finalAngle = pos.angle + hoverTilt + swingArc;
      const scale = pos.hover ? 1.12 : 1;

      if (desktopActive && katanaRef.current) {
        katanaRef.current.style.opacity = pos.visible ? "1" : "0";
        katanaRef.current.style.transform = `translate3d(${pos.x - 4}px, ${pos.y - 4}px, 0) rotate(${finalAngle}deg) scale(${scale})`;
      }

      if (desktopActive && ringRef.current) {
        ringRef.current.style.opacity =
          pos.visible && (pos.hover || pos.swing > 0) ? "1" : "0";
        ringRef.current.style.transform = `translate3d(${pos.x - 16}px, ${pos.y - 16}px, 0) scale(${pos.swing > 0 ? 1.55 : 1})`;
      }

      if (ctx && canvas) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // 1. Desktop cursor ink-wind ribbon trail
        for (let i = trail.length - 1; i >= 0; i--) {
          trail[i].age -= 0.08;
          if (trail[i].age <= 0) trail.splice(i, 1);
        }
        if (trail.length > 1) {
          for (let i = 1; i < trail.length; i++) {
            const p0 = trail[i - 1];
            const p1 = trail[i];
            ctx.strokeStyle = `rgba(181, 35, 40, ${p1.age * 0.52})`;
            ctx.lineWidth = Math.max(1, p1.age * 3.4);
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.stroke();
          }
        }

        // 2. Click-to-Cut Katana UI Slashes (Sumi-e dark cleft + Crimson edge + White-hot blade flash)
        for (let i = slashes.length - 1; i >= 0; i--) {
          const s = slashes[i];
          s.flash = Math.max(0, s.flash - 0.11);
          s.scarLife = Math.max(0, s.scarLife - 0.013);
          if (s.scarLife <= 0) {
            slashes.splice(i, 1);
            continue;
          }

          const cos = Math.cos(s.angle);
          const sin = Math.sin(s.angle);
          const half = s.length * 0.5;
          const x1 = s.x - cos * half;
          const y1 = s.y - sin * half;
          const x2 = s.x + cos * half;
          const y2 = s.y + sin * half;
          const nx = -sin;
          const ny = cos;

          // Tapered dark katana cut cleft across the UI
          ctx.save();
          ctx.globalAlpha = Math.min(1, s.scarLife * 1.15);
          const cleftW = (1.6 + s.scarLife * 3.8) * (1 + s.flash * 0.6);
          ctx.fillStyle = "#110E0D";
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.quadraticCurveTo(s.x + nx * cleftW, s.y + ny * cleftW, x2, y2);
          ctx.quadraticCurveTo(s.x - nx * cleftW, s.y - ny * cleftW, x1, y1);
          ctx.fill();

          // Crimson steel scar outline
          ctx.strokeStyle = "#B52328";
          ctx.lineWidth = 1.6;
          ctx.stroke();

          // Momentary white-hot metallic steel flash
          if (s.flash > 0.02) {
            ctx.globalAlpha = s.flash;
            ctx.strokeStyle = "#FFF8EE";
            ctx.lineWidth = 3.2 * s.flash;
            ctx.shadowColor = "#B52328";
            ctx.shadowBlur = 16;
            ctx.beginPath();
            ctx.moveTo(x1 - cos * 18, y1 - sin * 18);
            ctx.lineTo(x2 + cos * 18, y2 + sin * 18);
            ctx.stroke();
          }
          ctx.restore();
        }

        // 3. Sparks, ink droplets & tumbling crimson maple petals from each cut
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.96;
          p.vy += p.kind === "petal" ? 0.055 : 0.14;
          p.rot += p.vRot;
          p.life -= p.kind === "petal" ? 0.018 : 0.036;
          if (p.life <= 0) {
            particles.splice(i, 1);
            continue;
          }

          ctx.save();
          ctx.globalAlpha = p.life;
          ctx.translate(p.x, p.y);
          if (p.kind === "spark") {
            ctx.strokeStyle = "#FFE8B8";
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(-p.vx * 1.8, -p.vy * 1.8);
            ctx.stroke();
          } else if (p.kind === "drop") {
            ctx.fillStyle = "#B52328";
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.7, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.rotate(p.rot);
            ctx.fillStyle = "#B52328";
            ctx.beginPath();
            ctx.moveTo(0, -p.size);
            ctx.quadraticCurveTo(p.size * 0.8, 0, 0, p.size);
            ctx.quadraticCurveTo(-p.size * 0.8, 0, 0, -p.size);
            ctx.fill();
          }
          ctx.restore();
        }
      }

      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      document.documentElement.classList.remove("katana-cursor-active");
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("mouseleave", onPointerLeave);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[97]"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[99] hidden lg:block h-8 w-8 rounded-full border border-[#B52328]/85 shadow-[0_0_14px_rgba(181,35,40,0.55)] transition-opacity duration-150 opacity-0"
      />
      <div
        ref={katanaRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[100] hidden lg:block origin-top-left opacity-0 will-change-transform drop-shadow-[0_4px_10px_rgba(0,0,0,0.6)]"
      >
        {KATANA_CURSOR_IMAGE ? (
          <img
            src={KATANA_CURSOR_IMAGE}
            alt=""
            className="h-16 w-16 object-contain pointer-events-none select-none"
          />
        ) : (
          <svg
            width="48"
            height="48"
            viewBox="0 0 48 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4 4L10.5 6.2L33.5 29.2L29.2 33.5L6.2 10.5L4 4Z"
              fill="#F4EFE6"
              stroke="#1A1614"
              strokeWidth="1.2"
            />
            <path d="M5 5L30.8 30.8" stroke="#B52328" strokeWidth="1.2" />
            <rect
              x="27.5"
              y="28.5"
              width="9"
              height="3.2"
              rx="1"
              transform="rotate(-45 27.5 28.5)"
              fill="#C98E27"
              stroke="#110E0D"
              strokeWidth="0.9"
            />
            <path
              d="M32 32L43.5 43.5L40.8 46L29.5 34.5L32 32Z"
              fill="#1A1614"
              stroke="#B52328"
              strokeWidth="0.9"
            />
            <path
              d="M33.5 34.5L35 33M36.5 37.5L38 36M39.5 40.5L41 39"
              stroke="#F4EFE6"
              strokeWidth="1"
            />
          </svg>
        )}
      </div>
    </>
  );
}
