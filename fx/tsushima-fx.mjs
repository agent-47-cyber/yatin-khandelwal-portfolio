import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";

gsap.registerPlugin(ScrollTrigger);

let activeCleanup = null;
let cursorCleanup = null;
let lenisInstance = null;
let currentParticleMode = "autumn";
let preloaderTween = null;
let preloaderExited = false;

function runPreloaderCurtain(onComplete) {
  if (preloaderExited) return;
  preloaderExited = true;
  if (preloaderTween) {
    preloaderTween.kill();
    preloaderTween = null;
  }
  setScrollLocked(false);

  const slash = document.querySelector("[data-preloader-slash]");
  const center = document.querySelector("[data-preloader-center]");
  const topC = document.querySelector("[data-preloader-top]");
  const botC = document.querySelector("[data-preloader-bot]");

  const tl = gsap.timeline({
    onComplete: () => {
      if (typeof onComplete === "function") onComplete();
    },
  });

  if (slash) {
    tl.fromTo(
      slash,
      { scaleX: 0, opacity: 1 },
      { scaleX: 1, opacity: 1, duration: 0.16, ease: "power3.out" }
    ).to(slash, { opacity: 0, duration: 0.18 }, "+=0.03");
  }

  if (center) {
    tl.to(
      center,
      { opacity: 0, scale: 1.02, duration: 0.16, ease: "power2.in" },
      "<"
    );
  }

  if (topC && botC) {
    tl.to(
      topC,
      { yPercent: -100, duration: 0.42, ease: "power4.inOut" },
      "-=0.08"
    ).to(
      botC,
      { yPercent: 100, duration: 0.42, ease: "power4.inOut" },
      "<"
    );
  } else if (typeof onComplete === "function") {
    onComplete();
  }
}

function startPreloaderSequence(onComplete) {
  preloaderExited = false;
  if (preloaderTween) {
    preloaderTween.kill();
    preloaderTween = null;
  }

  const counterEl = document.querySelector("[data-preloader-counter]");
  const phaseEl = document.querySelector("[data-preloader-phase]");
  const fillEl = document.querySelector("[data-preloader-fill]");
  const barEl = document.querySelector("[data-preloader-bar]");
  const bladeEl = document.querySelector("[data-preloader-blade]");
  const trackEl = document.querySelector("[data-preloader-track]");

  const state = { val: 0 };
  let lastPct = -1;

  const applyFrame = () => {
    const v = Math.min(100, Math.max(0, state.val));
    const pct = Math.round(v);
    if (pct !== lastPct) {
      lastPct = pct;
      if (counterEl) counterEl.textContent = String(pct).padStart(3, "0");
      if (phaseEl) {
        phaseEl.textContent =
          pct < 35
            ? "UNSHEATHING BLADE..."
            : pct < 75
              ? "INKING CHAPTER 01..."
              : "ENTER TSUSHIMA";
      }
    }
    if (fillEl) {
      fillEl.style.clipPath = `inset(0 ${(100 - v).toFixed(2)}% 0 0)`;
    }
    if (barEl) {
      barEl.style.transform = `scaleX(${(v / 100).toFixed(4)})`;
    }
    if (bladeEl && trackEl) {
      const x = (v / 100) * trackEl.clientWidth;
      bladeEl.style.transform = `translate3d(${x.toFixed(1)}px, -50%, 0)`;
    }
  };

  preloaderTween = gsap.to(state, {
    val: 100,
    duration: 0.85,
    ease: "power2.inOut",
    onUpdate: applyFrame,
    onComplete: () => {
      applyFrame();
      runPreloaderCurtain(onComplete);
    },
  });
}

function skipPreloaderSequence(onComplete) {
  runPreloaderCurtain(onComplete);
}

function initCursorAndSlashes() {
  if (cursorCleanup) return;

  const canvas = document.getElementById("katana-slash-canvas");
  const katanaEl = document.getElementById("katana-cursor-blade");
  const ringEl = document.getElementById("katana-cursor-ring");
  const inspectEl = document.getElementById("katana-inspect-pill");
  const ctx = canvas ? canvas.getContext("2d") : null;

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
  const baseAngle = 0;

  const pos = {
    tx: window.innerWidth * 0.5,
    ty: window.innerHeight * 0.5,
    x: window.innerWidth * 0.5,
    y: window.innerHeight * 0.5,
    angle: baseAngle,
    targetAngle: baseAngle,
    hover: false,
    inspect: false,
    swing: 0,
    visible: false,
  };

  let combo = 0;
  let slashDir = -1;
  let lastClickMs = 0;
  const trail = [];
  const slashes = [];
  const particles = [];

  const onResize = () => {
    if (canvas) {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    desktopActive = syncCursorClass();
  };

  const onPointerMove = (e) => {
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

    const target = e.target;
    pos.hover = Boolean(
      target &&
        typeof target.closest === "function" &&
        target.closest('a, button, input, textarea, select, [role="button"]')
    );
    pos.inspect = Boolean(
      target &&
        typeof target.closest === "function" &&
        target.closest('[data-tale-card], [data-receipt-card]')
    );
  };

  const spawnCut = (cx, cy, angle, length, sparkCount) => {
    slashes.push({
      x: cx,
      y: cy,
      angle,
      length,
      flash: 1,
      scarLife: 1,
    });
    if (slashes.length > 16) slashes.shift();

    const cos = Math.cos(angle);
    const sin = Math.sin(angle);

    for (let i = 0; i < sparkCount; i++) {
      const offset = (Math.random() - 0.5) * length * 0.65;
      const speed = 2.4 + Math.random() * 6.5;
      const scatterAngle = angle + (Math.random() - 0.5) * 1.4;
      const kind = i < Math.ceil(sparkCount * 0.5) ? "spark" : i < Math.ceil(sparkCount * 0.8) ? "drop" : "petal";
      particles.push({
        x: cx + cos * offset,
        y: cy + sin * offset,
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

  const onPointerDown = (e) => {
    const now = performance.now();
    combo = now - lastClickMs < 680 ? Math.min(combo + 1, 6) : 1;
    lastClickMs = now;
    pos.swing = 1;

    // Alternate cleanly: click 1 cuts one diagonal (/), click 2 cuts the opposite diagonal (\)
    const angle = slashDir * (0.58 + (Math.random() - 0.5) * 0.08);
    slashDir = -slashDir;
    const length = 225 + combo * 24;

    spawnCut(e.clientX, e.clientY, angle, length, 14);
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

    if (desktopActive && katanaEl) {
      katanaEl.style.opacity = pos.visible ? "1" : "0";
      katanaEl.style.transform = `translate3d(${pos.x - 4}px, ${pos.y - 4}px, 0) rotate(${finalAngle}deg) scale(${scale})`;
    }

    if (desktopActive && ringEl) {
      ringEl.style.opacity =
        pos.visible && (pos.hover || pos.swing > 0) ? "1" : "0";
      ringEl.style.transform = `translate3d(${pos.x - 16}px, ${pos.y - 16}px, 0) scale(${pos.swing > 0 ? 1.55 : 1})`;
    }

    if (desktopActive && inspectEl) {
      inspectEl.style.opacity = pos.visible && pos.inspect ? "1" : "0";
      inspectEl.style.transform = `translate3d(${pos.x + 28}px, ${pos.y - 10}px, 0)`;
    }

    if (ctx && canvas) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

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

      for (let i = slashes.length - 1; i >= 0; i--) {
        const s = slashes[i];
        s.flash = Math.max(0, s.flash - 0.11);
        s.scarLife = Math.max(0, s.scarLife - 0.0095);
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

        ctx.save();
        ctx.globalAlpha = Math.min(1, s.scarLife * 1.15);
        const cleftW = (1.6 + s.scarLife * 3.8) * (1 + s.flash * 0.6);
        ctx.fillStyle = "#110E0D";
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.quadraticCurveTo(s.x + nx * cleftW, s.y + ny * cleftW, x2, y2);
        ctx.quadraticCurveTo(s.x - nx * cleftW, s.y - ny * cleftW, x1, y1);
        ctx.fill();

        ctx.strokeStyle = "#B52328";
        ctx.lineWidth = 1.6;
        ctx.stroke();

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

  cursorCleanup = () => {
    if (rafId) window.cancelAnimationFrame(rafId);
    document.documentElement.classList.remove("katana-cursor-active");
    window.removeEventListener("resize", onResize);
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("pointerdown", onPointerDown);
    document.removeEventListener("mouseleave", onPointerLeave);
    cursorCleanup = null;
  };
}

function initThreeStage() {
  const container = document.getElementById("tsushima-3d-stage");
  if (!container) return () => {};

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
  } catch {
    return () => {};
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    42,
    window.innerWidth / Math.max(1, window.innerHeight),
    0.1,
    100
  );
  camera.position.set(0, 0, 8.5);

  const maxDpr = window.innerWidth < 1024 ? 1.5 : 2;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.domElement.style.pointerEvents = "none";
  renderer.domElement.style.width = "100%";
  renderer.domElement.style.height = "100%";
  container.innerHTML = "";
  container.appendChild(renderer.domElement);

  scene.add(new THREE.AmbientLight(0xf4efe6, 0.75));
  const keyLight = new THREE.DirectionalLight(0xffe4c4, 1.8);
  keyLight.position.set(5, 6, 7);
  scene.add(keyLight);

  const rimCrimson = new THREE.PointLight(0xb52328, 3.2, 24);
  rimCrimson.position.set(-4, -2, 5);
  scene.add(rimCrimson);

  const rimGold = new THREE.PointLight(0xc98e27, 2.2, 20);
  rimGold.position.set(4, 3, -3);
  scene.add(rimGold);

  const steelMat = new THREE.MeshStandardMaterial({
    color: 0xe8e2d8,
    metalness: 0.88,
    roughness: 0.2,
  });
  const crimsonMat = new THREE.MeshStandardMaterial({
    color: 0xb52328,
    metalness: 0.35,
    roughness: 0.42,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xc98e27,
    metalness: 0.82,
    roughness: 0.24,
  });
  const lacquerMat = new THREE.MeshStandardMaterial({
    color: 0x1a1614,
    metalness: 0.25,
    roughness: 0.5,
  });
  const parchmentMat = new THREE.MeshStandardMaterial({
    color: 0xefe6d8,
    metalness: 0.05,
    roughness: 0.85,
    side: THREE.DoubleSide,
  });

  // Model 1: Articulated Sakai Katana + Unsheathing Lacquered Saya
  const katanaGroup = new THREE.Group();
  const blade = new THREE.Mesh(new THREE.BoxGeometry(0.11, 3.4, 0.036), steelMat);
  blade.position.y = 0.85;
  const hamon = new THREE.Mesh(new THREE.BoxGeometry(0.025, 3.25, 0.042), crimsonMat);
  hamon.position.set(0.045, 0.85, 0);
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.072, 0.38, 4), steelMat);
  tip.position.y = 2.72;
  tip.rotation.y = Math.PI * 0.25;

  // Spoked Gold Tsuba Guard
  const tsuba = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.065, 16), goldMat);
  tsuba.position.y = -0.85;
  const tsubaRim = new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.035, 8, 24), lacquerMat);
  tsubaRim.rotation.x = Math.PI * 0.5;
  tsubaRim.position.y = -0.85;

  // Diamond-wrapped Tsuka Hilt
  const hilt = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.084, 1.12, 12), lacquerMat);
  hilt.position.y = -1.44;
  for (let w = 0; w < 6; w++) {
    const wrapRing = new THREE.Mesh(new THREE.TorusGeometry(0.088, 0.018, 6, 12), crimsonMat);
    wrapRing.rotation.x = Math.PI * 0.5;
    wrapRing.rotation.y = w % 2 === 0 ? 0.35 : -0.35;
    wrapRing.position.y = -1.04 - w * 0.16;
    katanaGroup.add(wrapRing);
  }
  const pommel = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.028, 8, 20), crimsonMat);
  pommel.position.y = -2.02;

  // Separate Lacquered Saya (slides open along blade as you scroll down)
  const sayaGroup = new THREE.Group();
  const sayaBody = new THREE.Mesh(new THREE.BoxGeometry(0.165, 3.65, 0.085), lacquerMat);
  sayaBody.position.y = 1.02;
  const koiguchi = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.14, 12), goldMat);
  koiguchi.position.y = -0.78;
  const sageo = new THREE.Mesh(new THREE.TorusGeometry(0.125, 0.03, 8, 16), crimsonMat);
  sageo.rotation.x = Math.PI * 0.5;
  sageo.position.y = -0.22;
  sayaGroup.add(sayaBody, koiguchi, sageo);
  katanaGroup.add(blade, hamon, tip, tsuba, tsubaRim, hilt, pommel, sayaGroup);
  scene.add(katanaGroup);

  // Model 2: Unrolling Makimono Scroll + 3 Orbiting Faceted Kunai
  const scrollGroup = new THREE.Group();
  const paper = new THREE.Mesh(
    new THREE.CylinderGeometry(0.88, 0.88, 1.95, 28, 1, true, -0.85, 1.7),
    parchmentMat
  );
  paper.rotation.z = Math.PI * 0.5;
  scrollGroup.add(paper);

  const silkTie = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.035, 8, 28, Math.PI * 0.55), crimsonMat);
  silkTie.rotation.z = Math.PI * 0.5;
  silkTie.rotation.x = -0.8;
  scrollGroup.add(silkTie);

  const rollerGeo = new THREE.CylinderGeometry(0.095, 0.095, 2.38, 16);
  const capGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.14, 12);
  const rollerL = new THREE.Mesh(rollerGeo, lacquerMat);
  rollerL.rotation.z = Math.PI * 0.5;
  rollerL.position.set(0, 0.62, 0.62);
  const capL1 = new THREE.Mesh(capGeo, goldMat);
  capL1.rotation.z = Math.PI * 0.5;
  capL1.position.set(-1.18, 0.62, 0.62);
  const capL2 = capL1.clone();
  capL2.position.x = 1.18;

  const rollerR = new THREE.Mesh(rollerGeo, lacquerMat);
  rollerR.rotation.z = Math.PI * 0.5;
  rollerR.position.set(0, -0.62, 0.62);
  const capR1 = capL1.clone();
  capR1.position.set(-1.18, -0.62, 0.62);
  const capR2 = capL1.clone();
  capR2.position.set(1.18, -0.62, 0.62);
  scrollGroup.add(rollerL, capL1, capL2, rollerR, capR1, capR2);

  const kunaiOrbit = new THREE.Group();
  for (let k = 0; k < 3; k++) {
    const kunai = new THREE.Group();
    const kBlade = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.64, 4), steelMat);
    kBlade.position.y = 0.28;
    const kGrip = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.036, 0.34, 8), crimsonMat);
    kGrip.position.y = -0.14;
    const kRing = new THREE.Mesh(new THREE.TorusGeometry(0.088, 0.024, 8, 16), goldMat);
    kRing.position.y = -0.36;
    kunai.add(kBlade, kGrip, kRing);
    const a = (k * Math.PI * 2) / 3;
    kunai.position.set(Math.cos(a) * 1.55, Math.sin(a) * 1.25, 0.25);
    kunai.rotation.z = a - Math.PI * 0.5;
    kunaiOrbit.add(kunai);
  }
  scrollGroup.add(kunaiOrbit);
  scene.add(scrollGroup);

  // Model 3: Layered Roningasa Straw Hat + Twin Samurai Crescent Horns & Torii Halo
  const kasaGroup = new THREE.Group();
  kasaGroup.add(
    new THREE.Mesh(new THREE.ConeGeometry(1.6, 0.56, 32, 1, true), parchmentMat)
  );
  const browBand = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.032, 8, 28), lacquerMat);
  browBand.rotation.x = Math.PI * 0.5;
  browBand.position.y = -0.05;
  const hornGeo = new THREE.ConeGeometry(0.085, 0.78, 4);
  const hornL = new THREE.Mesh(hornGeo, goldMat);
  hornL.position.set(-0.34, 0.32, 0.58);
  hornL.rotation.z = 0.55;
  hornL.rotation.x = -0.25;
  const hornR = new THREE.Mesh(hornGeo, goldMat);
  hornR.position.set(0.34, 0.32, 0.58);
  hornR.rotation.z = -0.55;
  hornR.rotation.x = -0.25;

  const rimTorii = new THREE.Mesh(new THREE.TorusGeometry(1.58, 0.038, 8, 40), crimsonMat);
  rimTorii.rotation.x = Math.PI * 0.5;
  rimTorii.position.y = -0.27;
  const innerHalo = new THREE.Mesh(new THREE.TorusGeometry(1.96, 0.028, 8, 48), goldMat);
  innerHalo.rotation.x = Math.PI * 0.35;
  kasaGroup.add(browBand, hornL, hornR, rimTorii, innerHalo);
  scene.add(kasaGroup);

  // Model 4: Forged Sakai Kamon Twin-Mountain Crest + Orbiting Ember Ring
  const crestGroup = new THREE.Group();
  crestGroup.add(new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.095, 14, 48), crimsonMat));
  crestGroup.add(new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.048, 10, 36), goldMat));
  const peakTop = new THREE.Mesh(new THREE.OctahedronGeometry(0.58, 0), steelMat);
  peakTop.scale.set(1.28, 0.78, 0.36);
  peakTop.position.y = 0.28;
  const peakBot = new THREE.Mesh(new THREE.OctahedronGeometry(0.48, 0), crimsonMat);
  peakBot.scale.set(1.18, 0.72, 0.36);
  peakBot.position.y = -0.32;
  const emberRing = new THREE.Group();
  const emberGeo = new THREE.OctahedronGeometry(0.055, 0);
  for (let eIdx = 0; eIdx < 24; eIdx++) {
    const spark = new THREE.Mesh(emberGeo, eIdx % 2 === 0 ? goldMat : crimsonMat);
    const ea = (eIdx * Math.PI * 2) / 24;
    spark.position.set(Math.cos(ea) * 1.68, Math.sin(ea) * 1.68, Math.sin(ea * 3) * 0.25);
    emberRing.add(spark);
  }
  crestGroup.add(peakTop, peakBot, emberRing);
  scene.add(crestGroup);

  const models = [katanaGroup, scrollGroup, kasaGroup, crestGroup];
  const pointer = { x: 0, y: 0 };

  const onResize = () => {
    camera.aspect = window.innerWidth / Math.max(1, window.innerHeight);
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  };
  const onPointerMove = (e) => {
    pointer.x = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
    pointer.y = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
  };
  window.addEventListener("resize", onResize);
  window.addEventListener("pointermove", onPointerMove, { passive: true });

  let rafId = 0;
  let tick = 0;
  let smoothP = 0;

  const animate = () => {
    tick += 0.012;
    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );
    const liveP = window.scrollY / maxScroll;
    smoothP += (liveP - smoothP) * 0.1;

    const w = window.innerWidth;
    const isMobile = w < 640;
    const isTablet = w >= 640 && w < 1024;
    const offsetX = isMobile ? 1.15 : isTablet ? 2.15 : 3.25;

    // Subtle surface-aware visibility: brighter on obsidian dark chapters, cleaner over Washi paper
    const inDarkBand = (smoothP < 0.23) || (smoothP > 0.44 && smoothP < 0.66) || (smoothP > 0.88);
    container.style.opacity = isMobile ? (inDarkBand ? "0.24" : "0.14") : (inDarkBand ? "0.42" : "0.24");

    const bands = [
      [0.0, 0.30],
      [0.22, 0.54],
      [0.48, 0.78],
      [0.70, 1.05],
    ];

    // Bidirectional sub-articulation tied 1:1 to scroll
    const unsheatheT = Math.max(0, Math.min(1, smoothP / 0.24));
    sayaGroup.position.y = unsheatheT * 1.95;
    sayaGroup.position.x = unsheatheT * 0.16;
    kunaiOrbit.rotation.z = tick * 0.75 + smoothP * Math.PI * 3.0;
    emberRing.rotation.z = -tick * 0.55 - smoothP * Math.PI * 2.5;
    emberRing.rotation.x = Math.sin(tick * 0.8) * 0.35;

    models.forEach((group, idx) => {
      const [start, end] = bands[idx];
      const mid = (start + end) * 0.5;
      const half = (end - start) * 0.5;
      const dist = Math.abs(smoothP - mid);
      const weight = Math.max(0, Math.min(1, 1 - dist / Math.max(0.08, half)));

      if (weight <= 0.01) {
        group.visible = false;
        return;
      }
      group.visible = true;
      const baseScale = (isMobile ? 0.44 : isTablet ? 0.7 : 0.94) * weight;
      group.scale.setScalar(baseScale);

      const sideSign = idx % 2 === 0 ? 1 : -1;
      group.position.x = sideSign * offsetX + pointer.x * 0.38;
      group.position.y = Math.sin(tick + idx) * 0.18 - pointer.y * 0.28;
      group.position.z = -1.5 + weight * 1.35;

      group.rotation.y =
        tick * (idx === 0 ? 0.36 : 0.52) +
        smoothP * Math.PI * 2.4 +
        pointer.x * 0.48;
      group.rotation.x = (idx === 2 ? 0.42 : 0.18) + pointer.y * 0.26;
      group.rotation.z =
        idx === 0 ? -0.42 + smoothP * 0.85 : Math.sin(tick * 0.7) * 0.15;
    });

    renderer.render(scene, camera);
    rafId = window.requestAnimationFrame(animate);
  };

  rafId = window.requestAnimationFrame(animate);

  return () => {
    if (rafId) window.cancelAnimationFrame(rafId);
    window.removeEventListener("resize", onResize);
    window.removeEventListener("pointermove", onPointerMove);
    if (container.contains(renderer.domElement)) {
      container.removeChild(renderer.domElement);
    }
    renderer.dispose();
  };
}

function initHeroParticles() {
  const canvas = document.getElementById("hero-particles-canvas");
  if (!canvas) return () => {};
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};

  const AUTUMN_COLORS = ["#B52328", "#C94336", "#C98E27", "#D9A84E"];
  const GOLD_COLORS = ["#C98E27", "#E5B454", "#F4EFE6", "#B52328"];
  const EMBER_COLORS = ["#FF6B2B", "#FFA834", "#B52328", "#FFD166"];

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);
  const mouse = { x: 0.5, y: 0.5 };

  const leafCount = width < 768 ? 26 : 52;
  const particles = Array.from({ length: leafCount }, (_, i) => ({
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
  const grass = Array.from({ length: grassCount }, (_, i) => ({
    xRatio: i / Math.max(1, grassCount - 1),
    height: 60 + Math.random() * 105,
    swayOffset: Math.random() * Math.PI * 2,
    thickness: 1 + Math.random() * 1.2,
  }));

  const onResize = () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  };
  const onPointerMove = (e) => {
    mouse.x = e.clientX / Math.max(1, window.innerWidth);
    mouse.y = e.clientY / Math.max(1, window.innerHeight);
  };
  window.addEventListener("resize", onResize);
  window.addEventListener("pointermove", onPointerMove, { passive: true });

  let rafId = 0;
  let tick = 0;

  const render = () => {
    tick += 0.016;
    const mode = currentParticleMode || "autumn";
    ctx.clearRect(0, 0, width, height);

    for (const b of grass) {
      const bx = b.xRatio * width;
      const by = height;
      const sway =
        Math.sin(tick * 1.85 + b.swayOffset) * 14 + (mouse.x - 0.5) * 24;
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
}

function initScrollAnimations(onHeroSceneChange) {
  const modes = ["autumn", "maple", "mist", "gold", "embers"];
  const ctx = gsap.context(() => {
    const runway = document.getElementById("opening");
    if (runway) {
      const slashRule = document.querySelector("[data-hero-slash-rule]");
      if (slashRule) {
        gsap.fromTo(
          slashRule,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.85, delay: 0.2, ease: "power3.inOut" }
        );
      }

      const bgs = gsap.utils.toArray("[data-hero-bg]");
      const texts = gsap.utils.toArray("[data-hero-text]");
      bgs.forEach((bg, idx) => {
        gsap.set(bg, {
          clipPath: idx === 0 ? "inset(0% 0% 0% 0%)" : "inset(0% 0% 0% 100%)",
          scale: idx === 0 ? 1.0 : 1.12,
        });
      });
      texts.forEach((txt, idx) => {
        gsap.set(txt, {
          opacity: idx === 0 ? 1 : 0,
          y: idx === 0 ? 0 : 34,
        });
      });

      if (bgs.length > 1) {
        const heroTl = gsap.timeline({
          scrollTrigger: {
            trigger: runway,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.4,
            onUpdate: (self) => {
              const totalSlots = bgs.length - 1;
              const nearest = Math.min(
                bgs.length - 1,
                Math.max(0, Math.round(self.progress * totalSlots))
              );
              currentParticleMode = modes[nearest] || "autumn";
              if (typeof onHeroSceneChange === "function") {
                onHeroSceneChange(nearest);
              }
            },
          },
        });

        for (let i = 0; i < bgs.length - 1; i++) {
          const wipeFrom =
            i % 2 === 0 ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)";
          gsap.set(bgs[i + 1], { clipPath: wipeFrom, scale: 1.12 });
          heroTl
            .to(texts[i], { y: -28, opacity: 0, duration: 0.25, ease: "power2.in" }, i)
            .to(
              bgs[i + 1],
              { clipPath: "inset(0% 0% 0% 0%)", scale: 1.02, duration: 0.55, ease: "power3.inOut" },
              i + 0.1
            )
            .to(texts[i + 1], { y: 0, opacity: 1, duration: 0.35, ease: "power3.out" }, i + 0.35);
        }
        heroTl.to({}, { duration: 0.35 });
      }
    }

    // Hero -> Tales diagonal marquee + Cross-hatched dual marquee bands
    if (document.querySelector("[data-marquee-hero]")) {
      gsap.fromTo(
        "[data-marquee-hero]",
        { xPercent: 0 },
        {
          xPercent: -18,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-marquee-hero]",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        }
      );
    }

    if (document.querySelector("[data-marquee-band-a]")) {
      gsap.fromTo(
        "[data-marquee-band-a]",
        { xPercent: 0 },
        {
          xPercent: -22,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-marquee-cross]",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.65,
          },
        }
      );
    }

    if (document.querySelector("[data-marquee-band-b]")) {
      gsap.fromTo(
        "[data-marquee-band-b]",
        { xPercent: -22 },
        {
          xPercent: 0,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-marquee-cross]",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.65,
          },
        }
      );
    }

    // Chapter 02: Tales header & spreads
    if (document.querySelector("[data-tales-header]")) {
      const hdrTl = gsap.timeline({
        scrollTrigger: {
          trigger: "[data-tales-header]",
          start: "top 92%",
          end: "top 55%",
          scrub: 0.5,
        },
      });
      hdrTl
        .fromTo("[data-tales-kanji]", { x: -36, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, ease: "power2.out" })
        .fromTo("[data-tales-title]", { yPercent: 100 }, { yPercent: 0, duration: 0.65, ease: "power3.out" }, "-=0.35")
        .fromTo("[data-tales-rule]", { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: "power2.inOut" }, "-=0.45");
    }

    gsap.utils.toArray("[data-tale-spread]").forEach((spread) => {
      const slashReveal = spread.querySelector("[data-tale-slash-reveal]");
      const bladeSweep = spread.querySelector("[data-tale-blade-sweep]");
      const num = spread.querySelector("[data-tale-num]");
      const title = spread.querySelector("[data-tale-title]");
      const summary = spread.querySelector("[data-tale-summary]");
      const pills = spread.querySelectorAll("[data-tale-pill]");
      const actions = spread.querySelector("[data-tale-actions]");

      // Unified Left -> Right diagonal reveal on down-scroll, Right -> Left reverse rewind on up-scroll
      const tl = gsap.timeline({
        scrollTrigger: { trigger: spread, start: "top 95%", end: "top 40%", scrub: 0.55 },
      });
      tl.fromTo(
        spread,
        { x: -58, y: 24, opacity: 0.18 },
        { x: 0, y: 0, opacity: 1, duration: 0.65, ease: "power3.out" },
        0
      );
      if (slashReveal) {
        tl.fromTo(
          slashReveal,
          {
            clipPath: "polygon(0% 0%, 10% 0%, 0% 100%, 0% 100%)",
            scale: 1.09,
          },
          {
            clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
            scale: 1,
            duration: 0.9,
            ease: "power2.out",
          },
          0
        );
      }
      if (bladeSweep) {
        tl.fromTo(
          bladeSweep,
          { xPercent: -160, opacity: 0.95 },
          { xPercent: 1450, opacity: 0, duration: 0.9, ease: "power2.out" },
          0
        );
      }
      if (num) tl.fromTo(num, { x: -42, opacity: 0 }, { x: 0, opacity: 1, duration: 0.45, ease: "power2.out" }, 0.12);
      if (title) tl.fromTo(title, { x: -52, opacity: 0 }, { x: 0, opacity: 1, duration: 0.52, ease: "power3.out" }, 0.22);
      if (summary) tl.fromTo(summary, { x: -38, opacity: 0 }, { x: 0, opacity: 1, duration: 0.45, ease: "power2.out" }, 0.34);
      if (pills.length) tl.fromTo(pills, { x: -26, opacity: 0 }, { x: 0, opacity: 1, duration: 0.35, stagger: 0.045, ease: "power2.out" }, 0.42);
      if (actions) tl.fromTo(actions, { x: -32, opacity: 0 }, { x: 0, opacity: 1, duration: 0.38, ease: "power2.out" }, 0.52);
    });

    gsap.utils.toArray("[data-tale-media]").forEach((media) => {
      gsap.fromTo(media, { yPercent: -6 }, {
        yPercent: 6,
        ease: "none",
        scrollTrigger: { trigger: media, start: "top bottom", end: "bottom top", scrub: true },
      });
    });

    if (document.querySelector("[data-tales-scroll]")) {
      gsap.fromTo("[data-tales-scroll]", { clipPath: "inset(0 100% 0 0)", x: -24, opacity: 0 }, {
        clipPath: "inset(0 0% 0 0)", x: 0, opacity: 1, ease: "power2.out",
        scrollTrigger: { trigger: "[data-tales-header]", start: "top 92%", end: "top 52%", scrub: 0.55 },
      });
    }
    if (document.querySelector("[data-tales-katana]")) {
      gsap.fromTo("[data-tales-katana]", { xPercent: -18, opacity: 0.25 }, {
        xPercent: 0, opacity: 1, ease: "power2.out",
        scrollTrigger: { trigger: "[data-tales-katana]", start: "top 94%", end: "top 58%", scrub: 0.5 },
      });
    }
    if (document.querySelector("[data-tales-kunai]")) {
      gsap.fromTo("[data-tales-kunai]", { x: 36, rotation: -35, opacity: 0 }, {
        x: 0, rotation: 0, opacity: 1, ease: "power2.out",
        scrollTrigger: { trigger: "[data-side-grid]", start: "top 96%", end: "top 62%", scrub: 0.5 },
      });
    }
    if (document.querySelector("[data-side-tale]")) {
      gsap.fromTo(
        "[data-side-tale]",
        { clipPath: "polygon(0% 0%, 14% 0%, 0% 100%, 0% 100%)", x: -54, opacity: 0 },
        {
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          x: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-side-grid]", start: "top 95%", end: "top 50%", scrub: 0.55 },
        }
      );
    }

    // Chapter 03: Stack Deck
    const stackEl = document.getElementById("stack");
    if (stackEl && document.querySelector("[data-stack-mask]")) {
      gsap.fromTo("[data-stack-mask]", { rotation: -22, scale: 0.78, opacity: 0.15 }, {
        rotation: 12, scale: 1, opacity: 0.45, ease: "power2.out",
        scrollTrigger: { trigger: stackEl, start: "top 90%", end: "top 40%", scrub: 0.55 },
      });
    }
    const cards = gsap.utils.toArray("[data-stack-card]");
    cards.forEach((card, i) => {
      if (i < cards.length - 1) {
        gsap.to(card, {
          scale: 0.96,
          ease: "none",
          scrollTrigger: { trigger: cards[i + 1], start: "top 80%", end: "top 25%", scrub: true },
        });
      }
      const heading = card.querySelector("[data-stack-title]");
      const chips = card.querySelectorAll("[data-stack-chip]");
      const refs = card.querySelector("[data-stack-refs]");
      const tl = gsap.timeline({
        scrollTrigger: { trigger: card, start: "top 94%", end: "top 52%", scrub: 0.5 },
      });
      if (heading) tl.fromTo(heading, { x: -36, opacity: 0 }, { x: 0, opacity: 1, duration: 0.55, ease: "power3.out" });
      if (chips.length) tl.fromTo(chips, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, stagger: 0.045, ease: "power2.out" }, "-=0.3");
      if (refs) tl.fromTo(refs, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: "power2.out" }, "-=0.2");
    });

    // Cinema Reel & Ghost Duel Aperture Slit (forward slice open, reverse re-sheathe)
    const reelSection = document.getElementById("reel");
    if (reelSection) {
      if (document.querySelector("[data-ghost-slit]")) {
        gsap.fromTo(
          "[data-ghost-slit]",
          { clipPath: "inset(34% 0% 34% 0%)", opacity: 0.55 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: "[data-ghost-slit]",
              start: "top 92%",
              end: "top 40%",
              scrub: 0.55,
            },
          }
        );
      }
      if (document.querySelector("[data-reel-eyes]")) {
        gsap.fromTo(
          "[data-reel-eyes]",
          { scale: 1.0, opacity: 0.35 },
          {
            scale: 1.12,
            opacity: 0.55,
            ease: "none",
            scrollTrigger: {
              trigger: reelSection,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
            },
          }
        );
      }
      gsap.to("[data-stmt-left]", {
        xPercent: -8, ease: "none",
        scrollTrigger: { trigger: reelSection, start: "top bottom", end: "center top", scrub: 0.7 },
      });
      gsap.to("[data-stmt-right]", {
        xPercent: 8, ease: "none",
        scrollTrigger: { trigger: reelSection, start: "top bottom", end: "center top", scrub: 0.7 },
      });
      gsap.fromTo("[data-reel-top]", { xPercent: 0 }, {
        xPercent: -28, ease: "none",
        scrollTrigger: { trigger: "[data-reel-wrap]", start: "top bottom", end: "bottom top", scrub: 0.85 },
      });
      gsap.fromTo("[data-reel-bottom]", { xPercent: -28 }, {
        xPercent: 0, ease: "none",
        scrollTrigger: { trigger: "[data-reel-wrap]", start: "top bottom", end: "bottom top", scrub: 0.85 },
      });
    }

    // Chapter 04: Chronicle
    const storyEl = document.getElementById("story");
    if (storyEl) {
      gsap.fromTo("[data-chronicle-kasa]", { x: 52, y: -18, rotation: 10, opacity: 0 }, {
        x: 0, y: 0, rotation: 0, opacity: 1, ease: "power2.out",
        scrollTrigger: { trigger: storyEl, start: "top 92%", end: "top 64%", scrub: 0.55 },
      });
      gsap.fromTo(
        "[data-chronicle-left]",
        { clipPath: "polygon(0% 0%, 14% 0%, 0% 100%, 0% 100%)", x: -56, opacity: 0 },
        {
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          x: 0,
          opacity: 1,
          duration: 0.65,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-chronicle-top]", start: "top 96%", end: "top 62%", scrub: 0.55 },
        }
      );
      gsap.fromTo(
        "[data-chronicle-right]",
        { clipPath: "polygon(0% 0%, 14% 0%, 0% 100%, 0% 100%)", x: -56, opacity: 0 },
        {
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          x: 0,
          opacity: 1,
          duration: 0.65,
          delay: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-chronicle-top]", start: "top 94%", end: "top 58%", scrub: 0.55 },
        }
      );
      if (document.querySelector("[data-chronicle-spine]")) {
        gsap.fromTo(
          "[data-chronicle-spine]",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-chronicle-milestones]",
              start: "top 88%",
              end: "bottom 55%",
              scrub: 0.5,
            },
          }
        );
      }
      gsap.utils.toArray("[data-experience-row]").forEach((row) => {
        gsap.fromTo(
          row,
          { clipPath: "polygon(0% 0%, 12% 0%, 0% 100%, 0% 100%)", x: -54, opacity: 0 },
          {
            clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
            x: 0,
            opacity: 1,
            duration: 0.65,
            ease: "power3.out",
            scrollTrigger: {
              trigger: row,
              start: "top 94%",
              end: "top 58%",
              scrub: 0.5,
            },
          }
        );
      });
    }

    // Chapter 05: Proof Seals / Bounty Receipts (Left -> Right down-scroll, Right -> Left reverse)
    const receiptsEl = document.getElementById("receipts");
    if (receiptsEl) {
      gsap.fromTo(
        "[data-receipt-card]",
        { clipPath: "polygon(0% 0%, 12% 0%, 0% 100%, 0% 100%)", x: -50, opacity: 0 },
        {
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          x: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-receipts-grid]",
            start: "top 94%",
            end: "top 44%",
            scrub: 0.5,
          },
        }
      );

      gsap.utils.toArray("[data-receipt-stamp]").forEach((stamp) => {
        gsap.fromTo(
          stamp,
          { scale: 2.0, rotation: -22, opacity: 0 },
          {
            scale: 1,
            rotation: -6,
            opacity: 1,
            duration: 0.5,
            ease: "back.out(1.6)",
            scrollTrigger: {
              trigger: stamp,
              start: "top 92%",
              end: "top 66%",
              scrub: 0.45,
            },
          }
        );
      });
    }

    // Chapter 05: Freelance
    const servicesEl = document.getElementById("services");
    if (servicesEl) {
      gsap.fromTo("[data-services-torii]", { y: 38, scaleY: 0.8, opacity: 0 }, {
        y: 0, scaleY: 1, opacity: 0.55, ease: "power2.out",
        scrollTrigger: { trigger: servicesEl, start: "top 95%", end: "top 60%", scrub: 0.5 },
      });
      gsap.fromTo("[data-service-card]", { y: 42, x: -24, scale: 0.94, opacity: 0 }, {
        y: 0, x: 0, scale: 1, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power3.out",
        scrollTrigger: { trigger: "[data-services-grid]", start: "top 96%", end: "top 64%", scrub: 0.5 },
      });
      gsap.fromTo("[data-commission-box]", { y: 48, scale: 0.96, opacity: 0 }, {
        y: 0, scale: 1, opacity: 1, duration: 0.7, ease: "power3.out",
        scrollTrigger: { trigger: "[data-commission-box]", start: "top 95%", end: "top 62%", scrub: 0.5 },
      });
    }

    // Chapter 07: Contact Shrine & Rising Crimson Moon (bidirectional)
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      if (document.querySelector("[data-crimson-moon]")) {
        gsap.fromTo(
          "[data-crimson-moon]",
          { y: 90, scale: 0.72, opacity: 0.2 },
          {
            y: -12,
            scale: 1.08,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: contactEl,
              start: "top 95%",
              end: "center 55%",
              scrub: 0.65,
            },
          }
        );
      }
      gsap.fromTo("[data-contact-reveal]", { y: 36, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.65, stagger: 0.1, ease: "power3.out",
        scrollTrigger: { trigger: contactEl, start: "top 98%", end: "top 72%", scrub: 0.5 },
      });
    }
  });

  return () => ctx.revert();
}

function initPortfolioFx(onScrollProgress, onHeroSceneChange) {
  destroyPortfolioFx();

  const lenis = new Lenis({
    lerp: 0.08,
    smoothWheel: true,
    wheelMultiplier: 0.95,
  });
  lenisInstance = lenis;

  const updateProgress = () => {
    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );
    const p = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    if (typeof onScrollProgress === "function") onScrollProgress(p);
    ScrollTrigger.update();
  };

  lenis.on("scroll", updateProgress);
  const tick = (time) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  const stopThree = initThreeStage();
  const stopHeroParticles = initHeroParticles();
  const stopScrollAnim = initScrollAnimations(onHeroSceneChange);

  const onLoadRefresh = () => ScrollTrigger.refresh();
  window.addEventListener("load", onLoadRefresh);
  const refreshTid = window.setTimeout(() => ScrollTrigger.refresh(), 350);

  activeCleanup = () => {
    window.clearTimeout(refreshTid);
    window.removeEventListener("load", onLoadRefresh);
    stopScrollAnim();
    stopHeroParticles();
    stopThree();
    gsap.ticker.remove(tick);
    lenis.destroy();
    lenisInstance = null;
  };
}

function destroyPortfolioFx() {
  if (activeCleanup) {
    activeCleanup();
    activeCleanup = null;
  }
}

function scrollToSelector(selector) {
  const target = document.querySelector(selector);
  if (!target) return;
  if (lenisInstance) {
    lenisInstance.scrollTo(target, { offset: 0 });
  } else {
    target.scrollIntoView({ behavior: "smooth" });
  }
}

function scrollToY(y) {
  if (lenisInstance) {
    lenisInstance.scrollTo(y);
  } else {
    window.scrollTo({ top: y, behavior: "smooth" });
  }
}

function scrollToHeroScene(idx, total) {
  const runway = document.getElementById("opening");
  if (!runway) return;
  const maxScrollInRunway = Math.max(1, runway.offsetHeight - window.innerHeight);
  const targetProgress = idx / Math.max(1, (total || 5) - 1);
  const y = runway.offsetTop + maxScrollInRunway * Math.min(0.95, targetProgress);
  scrollToY(y);
}

function setScrollLocked(locked) {
  if (!lenisInstance) return;
  if (locked) {
    lenisInstance.stop();
  } else {
    lenisInstance.start();
    ScrollTrigger.refresh();
  }
}

function refreshScrollTriggers() {
  ScrollTrigger.refresh();
}

window.__tsushimaFx = {
  initCursorAndSlashes,
  initPortfolioFx,
  destroyPortfolioFx,
  startPreloaderSequence,
  skipPreloaderSequence,
  scrollToSelector,
  scrollToY,
  scrollToHeroScene,
  setScrollLocked,
  refreshScrollTriggers,
};
