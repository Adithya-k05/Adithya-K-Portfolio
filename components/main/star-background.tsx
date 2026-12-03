"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

type GraphicsTier = "low" | "standard";

function detectGraphicsProfile(): {
  tier: GraphicsTier;
  particleCount: number;
  targetFps: number;
  maxDpr: number;
} {
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  const lowCores =
    typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency <= 4;
  const lowMemory = typeof nav.deviceMemory === "number" && nav.deviceMemory <= 4;
  const smallViewport = window.matchMedia("(max-width: 768px)").matches;
  const saveData = Boolean(nav.connection?.saveData);

  if (lowCores || lowMemory || smallViewport || saveData) {
    return {
      tier: "low",
      particleCount: 550,
      targetFps: 20,
      maxDpr: 1,
    };
  }

  return {
    tier: "standard",
    particleCount: 1000,
    targetFps: 30,
    maxDpr: 1.25,
  };
}

function createStarTexture(): THREE.CanvasTexture | null {
  const canvas = document.createElement("canvas");
  canvas.width = 16;
  canvas.height = 16;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
  grad.addColorStop(0, "rgba(255, 255, 255, 1)");
  grad.addColorStop(0.45, "rgba(255, 255, 255, 0.85)");
  grad.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 16, 16);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function createSpherePositions(count: number, radius: number): Float32Array {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const u = Math.random();
    const v = Math.random();
    const theta = 2 * Math.PI * u;
    const phi = Math.acos(2 * v - 1);
    const r = radius * Math.cbrt(Math.random());
    const sinPhi = Math.sin(phi);

    const x = r * sinPhi * Math.cos(theta);
    const y = r * sinPhi * Math.sin(theta);
    const z = r * Math.cos(phi);

    positions[i * 3] = Number.isFinite(x) ? x : 0;
    positions[i * 3 + 1] = Number.isFinite(y) ? y : 0;
    positions[i * 3 + 2] = Number.isFinite(z) ? z : 0;
  }
  return positions;
}

export const StarsCanvas = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const { tier, particleCount, targetFps, maxDpr } = detectGraphicsProfile();
    container.dataset.tier = tier;
    container.dataset.targetFps = String(targetFps);
    container.dataset.particles = String(particleCount);

    const width = Math.max(container.clientWidth || window.innerWidth, 1);
    const height = Math.max(container.clientHeight || window.innerHeight, 1);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: "low-power",
        stencil: false,
        depth: false,
        preserveDrawingBuffer: false,
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height, false);
    renderer.domElement.className = "h-full w-full block";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 10);
    camera.position.set(0, 0, 1);

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      "position",
      new THREE.BufferAttribute(createSpherePositions(particleCount, 1.2), 3)
    );

    const starTexture = createStarTexture();
    const material = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.008,
      sizeAttenuation: true,
      transparent: true,
      depthWrite: false,
      map: starTexture ?? undefined,
      alphaTest: 0.02,
    });

    const points = new THREE.Points(geometry, material);
    const group = new THREE.Group();
    group.rotation.z = Math.PI / 4;
    group.add(points);
    scene.add(group);

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const frameIntervalMs = 1000 / targetFps;
    let rafId: number | null = null;
    let lastRenderTime = performance.now();

    const isPaused = () =>
      document.hidden ||
      motionQuery.matches ||
      document.documentElement.dataset.scrollLocked === "true";

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const renderFrame = (now: number) => {
      rafId = null;
      if (isPaused()) return;

      const elapsed = now - lastRenderTime;
      if (elapsed >= frameIntervalMs) {
        const deltaSec = Math.min(elapsed / 1000, 0.1);
        lastRenderTime = now - (elapsed % frameIntervalMs);
        points.rotation.x -= deltaSec / 10;
        points.rotation.y -= deltaSec / 15;
        renderer.render(scene, camera);
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    const syncPlayback = () => {
      if (isPaused()) {
        stopLoop();
        return;
      }
      if (rafId === null) {
        lastRenderTime = performance.now();
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    // Draw initial crisp starfield immediately (also covers reduced motion statically)
    renderer.render(scene, camera);
    syncPlayback();

    const handleResize = () => {
      const nextWidth = Math.max(container.clientWidth || window.innerWidth, 1);
      const nextHeight = Math.max(
        container.clientHeight || window.innerHeight,
        1
      );
      const nextDpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      camera.aspect = nextWidth / nextHeight;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(nextDpr);
      renderer.setSize(nextWidth, nextHeight, false);
      renderer.render(scene, camera);
    };

    const lockObserver = new MutationObserver(syncPlayback);
    lockObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-scroll-locked"],
    });

    window.addEventListener("resize", handleResize, { passive: true });
    document.addEventListener("visibilitychange", syncPlayback);
    motionQuery.addEventListener("change", syncPlayback);

    return () => {
      stopLoop();
      lockObserver.disconnect();
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", syncPlayback);
      motionQuery.removeEventListener("change", syncPlayback);

      geometry.dispose();
      material.dispose();
      starTexture?.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      data-testid="stars-canvas"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
    />
  );
};
