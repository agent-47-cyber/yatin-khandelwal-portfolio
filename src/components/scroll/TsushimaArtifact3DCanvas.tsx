"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

interface TsushimaArtifact3DCanvasProps {
  scrollProgress: number;
}

/**
 * Single shared WebGL Three.js stage rendering floating procedural Ghost of Tsushima
 * 3D models in the background periphery (Katana, Rolling Bamboo Scroll & Kunai Trio,
 * Roningasa Straw Hat silhouette & Torii Beam, Sakai Hanko Crest), smoothly transitioning
 * forward and backward 1:1 with scrollProgress and pointer tilt.
 */
export function TsushimaArtifact3DCanvas({
  scrollProgress,
}: TsushimaArtifact3DCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<number>(scrollProgress);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    progressRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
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
    container.appendChild(renderer.domElement);

    // Three-point Tsushima studio lighting (cool moonlight + warm crimson/amber rim)
    const ambient = new THREE.AmbientLight(0xf4efe6, 0.75);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffe4c4, 1.8);
    keyLight.position.set(5, 6, 7);
    scene.add(keyLight);

    const rimCrimson = new THREE.PointLight(0xb52328, 3.2, 24);
    rimCrimson.position.set(-4, -2, 5);
    scene.add(rimCrimson);

    const rimGold = new THREE.PointLight(0xc98e27, 2.2, 20);
    rimGold.position.set(4, 3, -3);
    scene.add(rimGold);

    // Shared authentic materials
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

    // MODEL 1: 3D Sakai Katana (Chapters 1-2: Hero & Tales)
    const katanaGroup = new THREE.Group();
    const bladeGeo = new THREE.BoxGeometry(0.11, 3.3, 0.035);
    const blade = new THREE.Mesh(bladeGeo, steelMat);
    blade.position.y = 0.8;
    katanaGroup.add(blade);

    const tipGeo = new THREE.ConeGeometry(0.065, 0.35, 4);
    const tip = new THREE.Mesh(tipGeo, steelMat);
    tip.position.y = 2.6;
    tip.rotation.y = Math.PI * 0.25;
    katanaGroup.add(tip);

    const tsubaGeo = new THREE.CylinderGeometry(0.28, 0.28, 0.06, 8);
    const tsuba = new THREE.Mesh(tsubaGeo, goldMat);
    tsuba.position.y = -0.85;
    katanaGroup.add(tsuba);

    const hiltGeo = new THREE.CylinderGeometry(0.075, 0.08, 1.05, 12);
    const hilt = new THREE.Mesh(hiltGeo, lacquerMat);
    hilt.position.y = -1.4;
    katanaGroup.add(hilt);

    const pommelRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.11, 0.025, 8, 20),
      crimsonMat
    );
    pommelRing.position.y = -1.96;
    katanaGroup.add(pommelRing);

    scene.add(katanaGroup);

    // MODEL 2: 3D Makimono Scroll + Orbiting Kunai Trio (Chapter 3: Stack)
    const scrollGroup = new THREE.Group();
    const paperGeo = new THREE.CylinderGeometry(0.85, 0.85, 1.85, 24, 1, true, -0.7, 1.4);
    const paperSheet = new THREE.Mesh(paperGeo, parchmentMat);
    paperSheet.rotation.z = Math.PI * 0.5;
    scrollGroup.add(paperSheet);

    const rollerGeo = new THREE.CylinderGeometry(0.09, 0.09, 2.25, 14);
    const rollerL = new THREE.Mesh(rollerGeo, lacquerMat);
    rollerL.rotation.z = Math.PI * 0.5;
    rollerL.position.set(0, 0.56, 0.6);
    scrollGroup.add(rollerL);

    const rollerR = new THREE.Mesh(rollerGeo, lacquerMat);
    rollerR.rotation.z = Math.PI * 0.5;
    rollerR.position.set(0, -0.56, 0.6);
    scrollGroup.add(rollerR);

    for (let k = 0; k < 3; k++) {
      const kunai = new THREE.Group();
      const kBlade = new THREE.Mesh(
        new THREE.ConeGeometry(0.12, 0.58, 4),
        steelMat
      );
      kBlade.position.y = 0.25;
      const kRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.08, 0.02, 8, 16),
        goldMat
      );
      kRing.position.y = -0.25;
      kunai.add(kBlade, kRing);
      const a = (k * Math.PI * 2) / 3;
      kunai.position.set(Math.cos(a) * 1.45, Math.sin(a) * 1.15, 0.3);
      kunai.rotation.z = a - Math.PI * 0.5;
      scrollGroup.add(kunai);
    }

    scene.add(scrollGroup);

    // MODEL 3: 3D Roningasa Conical Hat & Torii Archway (Chapters 4-5: Reel & Chronicle)
    const kasaGroup = new THREE.Group();
    const hatCone = new THREE.Mesh(
      new THREE.ConeGeometry(1.55, 0.52, 28, 1, true),
      parchmentMat
    );
    kasaGroup.add(hatCone);

    const rimTorii = new THREE.Mesh(
      new THREE.TorusGeometry(1.54, 0.035, 8, 36),
      crimsonMat
    );
    rimTorii.rotation.x = Math.PI * 0.5;
    rimTorii.position.y = -0.25;
    kasaGroup.add(rimTorii);

    const innerHalo = new THREE.Mesh(
      new THREE.TorusGeometry(1.9, 0.025, 8, 48),
      goldMat
    );
    innerHalo.rotation.x = Math.PI * 0.35;
    kasaGroup.add(innerHalo);

    scene.add(kasaGroup);

    // MODEL 4: 3D Sakai Twin-Crest Seal & Embossed Ring (Chapters 6-7: Freelance & Contact)
    const crestGroup = new THREE.Group();
    const outerStamp = new THREE.Mesh(
      new THREE.TorusGeometry(1.25, 0.09, 14, 48),
      crimsonMat
    );
    crestGroup.add(outerStamp);

    const innerGold = new THREE.Mesh(
      new THREE.TorusGeometry(0.92, 0.045, 10, 36),
      goldMat
    );
    crestGroup.add(innerGold);

    const peakTop = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.55, 0),
      steelMat
    );
    peakTop.scale.set(1.25, 0.75, 0.35);
    peakTop.position.y = 0.25;
    crestGroup.add(peakTop);

    const peakBot = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.45, 0),
      crimsonMat
    );
    peakBot.scale.set(1.15, 0.7, 0.35);
    peakBot.position.y = -0.3;
    crestGroup.add(peakBot);

    scene.add(crestGroup);

    const models = [katanaGroup, scrollGroup, kasaGroup, crestGroup];

    const onResize = () => {
      camera.aspect = window.innerWidth / Math.max(1, window.innerHeight);
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      pointerRef.current.y = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let rafId = 0;
    let tick = 0;
    let smoothP = progressRef.current;

    const animate = () => {
      tick += 0.012;
      smoothP += (progressRef.current - smoothP) * 0.1;

      const w = window.innerWidth;
      const isMobile = w < 640;
      const isTablet = w >= 640 && w < 1024;
      const offsetX = isMobile ? 0 : isTablet ? 2.0 : 2.95;

      // Cross-scale 4 3D Tsushima artifact assemblies cleanly by scroll band
      // Bands: [0..0.34] Katana, [0.24..0.60] Scroll+Kunai, [0.50..0.82] Kasa, [0.72..1.0] Crest
      const bands: [number, number][] = [
        [0.0, 0.32],
        [0.26, 0.58],
        [0.52, 0.8],
        [0.74, 1.05],
      ];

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

        const baseScale = (isMobile ? 0.52 : isTablet ? 0.72 : 0.92) * weight;
        group.scale.setScalar(baseScale);

        // Alternate left/right subtle peripheral placement so it frames content dynamically
        const sideSign = idx % 2 === 0 ? 1 : -1;
        group.position.x = sideSign * offsetX + pointerRef.current.x * 0.35;
        group.position.y =
          Math.sin(tick + idx) * 0.16 - pointerRef.current.y * 0.28;
        group.position.z = -1.6 + weight * 1.4;

        group.rotation.y =
          tick * (idx === 0 ? 0.38 : 0.55) +
          smoothP * Math.PI * 2.2 +
          pointerRef.current.x * 0.45;
        group.rotation.x =
          (idx === 2 ? 0.42 : 0.18) + pointerRef.current.y * 0.25;
        group.rotation.z = idx === 0 ? -0.45 + smoothP * 0.8 : Math.sin(tick * 0.7) * 0.15;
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
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[15] opacity-35"
    />
  );
}
