"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export type ImmersiveVariant = "hero" | "ambient";

/**
 * Interactive Three.js WebGL backdrop combining a flowing botanical contour wave
 * with pointer-reactive golden pollen particles. Automatically pauses off-screen
 * and respects prefers-reduced-motion.
 */
export function ImmersiveParticles({
  className,
  variant = "hero",
}: {
  className?: string;
  variant?: ImmersiveVariant;
}) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "low-power",
      });
    } catch {
      return;
    }

    const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.75);
    renderer.setPixelRatio(pixelRatio);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    renderer.domElement.setAttribute("aria-hidden", "true");
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 120);
    camera.position.set(0, 1.2, 16);

    let waveGeo: THREE.PlaneGeometry | null = null;
    let waveMat: THREE.MeshBasicMaterial | null = null;
    let waveBaseZ: Float32Array | null = null;
    let waveMesh: THREE.Mesh | null = null;

    let crestGeo: THREE.PlaneGeometry | null = null;
    let crestMat: THREE.MeshBasicMaterial | null = null;
    let crestMesh: THREE.Mesh | null = null;

    if (variant === "hero") {
      const segX = window.innerWidth < 768 ? 34 : 58;
      const segY = window.innerWidth < 768 ? 16 : 26;
      waveGeo = new THREE.PlaneGeometry(44, 22, segX, segY);
      const posAttr = waveGeo.getAttribute("position") as THREE.BufferAttribute;
      waveBaseZ = new Float32Array(posAttr.count);
      for (let i = 0; i < posAttr.count; i++) {
        const x = posAttr.getX(i);
        const y = posAttr.getY(i);
        const z = Math.sin(x * 0.24) * 1.1 + Math.cos(y * 0.32) * 0.7;
        waveBaseZ[i] = z;
        posAttr.setZ(i, z);
      }
      waveMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color("#b8894a"),
        wireframe: true,
        transparent: true,
        opacity: 0.12,
        depthWrite: false,
      });
      waveMesh = new THREE.Mesh(waveGeo, waveMat);
      waveMesh.rotation.x = -Math.PI * 0.34;
      waveMesh.position.set(0, -3.4, -2.5);
      scene.add(waveMesh);

      crestGeo = new THREE.PlaneGeometry(44, 20, segX, segY);
      crestMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color("#8fa98f"),
        wireframe: true,
        transparent: true,
        opacity: 0.065,
        depthWrite: false,
      });
      crestMesh = new THREE.Mesh(crestGeo, crestMat);
      crestMesh.rotation.x = -Math.PI * 0.36;
      crestMesh.position.set(1.5, -2.8, -5.0);
      scene.add(crestMesh);
    }

    const isMobile = window.innerWidth < 768;
    const count =
      variant === "hero"
        ? isMobile
          ? 220
          : 440
        : isMobile
          ? 120
          : 220;

    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    const phases = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 34;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 12;
      speeds[i] = 0.22 + Math.random() * 0.75;
      phases[i] = Math.random() * Math.PI * 2;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );

    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 64;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      gradient.addColorStop(0, "rgba(255,255,255,1)");
      gradient.addColorStop(0.35, "rgba(255,244,214,0.45)");
      gradient.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 64, 64);
    }
    const sprite = new THREE.CanvasTexture(canvas);

    const particleMat = new THREE.PointsMaterial({
      color: new THREE.Color("#e2b76a"),
      size: variant === "hero" ? 0.34 : 0.28,
      map: sprite,
      transparent: true,
      opacity: variant === "hero" ? 0.74 : 0.56,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const points = new THREE.Points(particleGeo, particleMat);
    scene.add(points);

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    function onPointer(event: PointerEvent) {
      pointer.tx = (event.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (event.clientY / window.innerHeight - 0.5) * 2;
    }
    window.addEventListener("pointermove", onPointer, { passive: true });

    function resize() {
      if (!mount) return;
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
    }
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(mount);

    let visible = true;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(mount);

    let raf = 0;
    const clock = new THREE.Clock();

    function render() {
      raf = requestAnimationFrame(render);
      if (!visible) return;

      const t = clock.getElapsedTime();

      if (waveGeo && waveBaseZ && waveMesh && crestGeo && crestMesh) {
        const wAttr = waveGeo.getAttribute("position") as THREE.BufferAttribute;
        for (let i = 0; i < wAttr.count; i++) {
          const x = wAttr.getX(i);
          const y = wAttr.getY(i);
          wAttr.setZ(
            i,
            waveBaseZ[i] +
              Math.sin(x * 0.22 + t * 0.55) * 0.65 +
              Math.cos(y * 0.3 + t * 0.42) * 0.45
          );
        }
        wAttr.needsUpdate = true;

        const cAttr = crestGeo.getAttribute(
          "position"
        ) as THREE.BufferAttribute;
        for (let i = 0; i < cAttr.count; i++) {
          const x = cAttr.getX(i);
          const y = cAttr.getY(i);
          cAttr.setZ(
            i,
            Math.cos(x * 0.18 - t * 0.4) * 0.8 +
              Math.sin(y * 0.26 + t * 0.35) * 0.55
          );
        }
        cAttr.needsUpdate = true;

        waveMesh.rotation.z = pointer.x * 0.04;
        crestMesh.rotation.z = -pointer.x * 0.03;
      }

      const pAttr = particleGeo.getAttribute(
        "position"
      ) as THREE.BufferAttribute;
      const arr = pAttr.array as Float32Array;
      for (let i = 0; i < count; i++) {
        arr[i * 3 + 1] += 0.0045 * speeds[i];
        arr[i * 3] += Math.sin(t * speeds[i] + phases[i]) * 0.0018;
        if (arr[i * 3 + 1] > 10) arr[i * 3 + 1] = -10;
      }
      pAttr.needsUpdate = true;

      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;

      points.rotation.y = pointer.x * 0.14;
      points.rotation.x = pointer.y * 0.09;
      camera.position.x = pointer.x * 0.6;
      camera.position.y = 1.2 - pointer.y * 0.35;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    }

    if (reduceMotion) {
      renderer.render(scene, camera);
    } else {
      render();
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointer);
      observer.disconnect();
      io.disconnect();
      waveGeo?.dispose();
      waveMat?.dispose();
      crestGeo?.dispose();
      crestMat?.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      sprite.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [variant]);

  return <div ref={mountRef} className={className} />;
}
