"use client";

import { useEffect, useRef } from "react";

function createParticle() {
  const angle = Math.random() * Math.PI * 2;
  const height = Math.random() * 2 - 1;
  // Uniform volume, so only a few points pass close to the viewer.
  const radius = Math.cbrt(Math.random());
  const ring = radius * Math.sqrt(1 - height * height);
  return {
    x: ring * Math.cos(angle),
    y: height * radius,
    z: ring * Math.sin(angle),
    size: .24 + Math.random() * .17,
  };
}

function animate(canvas: HTMLCanvasElement) {
  const surface = canvas.getContext("2d");
  if (!surface) return;
  const context = surface;

  const points = Array.from({ length: 1250 }, createParticle);
  let width = 0;
  let height = 0;
  let focal = 0;
  let count = 0;
  let frame = 0;
  let previous = performance.now();

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const ratio = Math.min(devicePixelRatio, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.fillStyle = "rgba(255, 255, 255, .86)";
    focal = Math.min(height * .75, width * .56);
    count = Math.min(points.length, Math.round(width * height / 1150));
  }

  function draw(now: number) {
    const dt = Math.min(.05, (now - previous) / 1000);
    previous = now;
    const yaw = dt * .074;
    const pitch = dt * .034;
    const roll = dt * .05;
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    const cr = Math.cos(roll), sr = Math.sin(roll);

    context.clearRect(0, 0, width, height);
    context.beginPath();
    for (let i = 0; i < count; i++) {
      const p = points[i];
      // Rotate in space, then project. Near points grow and cross the screen faster.
      const x = cy * p.x - sy * p.z;
      const z = sy * p.x + cy * p.z;
      const y = cp * p.y - sp * z;
      p.z = sp * p.y + cp * z;
      p.x = cr * x + sr * y;
      p.y = cr * y - sr * x;

      const scale = 1 / (1.04 - p.z);
      const left = width / 2 + p.x * focal * scale;
      const top = height / 2 + p.y * focal * scale;
      const r = Math.min(2.6, p.size * scale);
      if (left < -r || left > width + r || top < -r || top > height + r) continue;
      context.moveTo(left + r, top);
      context.arc(left, top, r, 0, Math.PI * 2);
    }
    context.fill();
    frame = requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener("resize", resize);
  frame = requestAnimationFrame(draw);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("resize", resize);
    canvas.width = canvas.height = 0;
  };
}

export function Particles() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const motion = matchMedia("(width >= 768px) and (prefers-reduced-motion: no-preference)");
    let stop: (() => void) | undefined;
    function configure() {
      stop?.();
      stop = motion.matches && canvas.current ? animate(canvas.current) : undefined;
    }
    configure();
    motion.addEventListener("change", configure);
    return () => {
      stop?.();
      motion.removeEventListener("change", configure);
    };
  }, []);
  return <canvas ref={canvas} className="desktop-only particles" aria-hidden="true" />;
}
