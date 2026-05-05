"use client";

import { motion, useScroll, useTransform, useSpring, MotionValue } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const TOTAL_FRAMES = 240;

interface Skill {
  title: string;
  description: string;
  position: "top" | "right" | "bottom" | "left";
  range: [number, number];
}

const skills: Skill[] = [
  {
    title: "Frontend Engineering",
    description: "Architecting high-performance UIs with React, Next.js, and modern CSS frameworks. Focused on core web vitals and immersive UX.",
    position: "top",
    range: [0.1, 0.3],
  },
  {
    title: "Backend & Systems",
    description: "Building scalable Node.js microservices, complex API ecosystems, and real-time event-driven architectures with Socket.io.",
    position: "right",
    range: [0.35, 0.55],
  },
  {
    title: "Data Architecture",
    description: "Designing efficient schemas for MongoDB and PostgreSQL. Implementing caching layers and complex aggregation pipelines.",
    position: "bottom",
    range: [0.6, 0.8],
  },
  {
    title: "DevOps & Cloud",
    description: "Containerizing applications with Docker and managing automated deployment pipelines for seamless production delivery.",
    position: "left",
    range: [0.85, 0.95],
  },
];

export default function Skills() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Preload images
  useEffect(() => {
    let loadedCount = 0;
    const loadedImages: HTMLImageElement[] = [];

    const preload = () => {
      for (let i = 1; i <= TOTAL_FRAMES; i++) {
        const img = new Image();
        const frameIndex = i.toString().padStart(3, "0");
        img.src = `/skills/ezgif-frame-${frameIndex}.png`;
        img.onload = () => {
          loadedCount++;
          if (loadedCount === TOTAL_FRAMES) {
            setIsLoading(false);
          }
        };
        loadedImages.push(img);
      }
      setImages(loadedImages);
    };

    preload();
  }, []);

  // Draw frame on canvas
  useEffect(() => {
    if (images.length === 0 || !canvasRef.current) return;

    const render = () => {
      const context = canvasRef.current?.getContext("2d");
      if (!context) return;

      const frameIndex = Math.min(
        TOTAL_FRAMES - 1,
        Math.floor(smoothProgress.get() * TOTAL_FRAMES)
      );

      if (images[frameIndex]) {
        const img = images[frameIndex];
        const canvas = canvasRef.current!;
        
        context.clearRect(0, 0, canvas.width, canvas.height);
        
        const hRatio = canvas.width / img.width;
        const vRatio = canvas.height / img.height;
        const ratio = Math.min(hRatio, vRatio);
        const centerShift_x = (canvas.width - img.width * ratio) / 2;
        const centerShift_y = (canvas.height - img.height * ratio) / 2;
        
        context.drawImage(
          img,
          0, 0, img.width, img.height,
          centerShift_x, centerShift_y, img.width * ratio, img.height * ratio
        );
      }
    };

    const unsubscribe = smoothProgress.on("change", render);
    render();

    return () => unsubscribe();
  }, [images, smoothProgress]);

  return (
    <section id="skills" ref={containerRef} className="h-[400vh] relative">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden bg-black">
        {/* Progress indicator */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 z-20 text-[10px] tracking-[0.4em] uppercase text-primary opacity-50">
          Neural Core Synced: {Math.floor(smoothProgress.get() * 100)}%
        </div>

        {/* Loading state */}
        {isLoading && (
          <div className="absolute inset-0 z-loader flex items-center justify-center bg-black">
            <div className="text-center">
              <div className="w-12 h-12 border-2 border-primary border-t-transparent animate-spin rounded-full mx-auto mb-4" />
              <p className="text-xs uppercase tracking-widest text-primary/60">Initializing Skills Sequencer...</p>
            </div>
          </div>
        )}

        {/* Canvas for image sequence */}
        <div className="relative w-full h-full flex items-center justify-center">
           <canvas
            ref={canvasRef}
            width={1920}
            height={1080}
            className="w-full h-full object-contain opacity-60"
          />
          
          <div className="absolute inset-0 bg-radial-gradient from-transparent via-black/40 to-black pointer-events-none" />
        </div>

        {/* Text Overlays */}
        {skills.map((skill) => (
          <SkillOverlay 
            key={skill.title} 
            skill={skill} 
            progress={smoothProgress} 
          />
        ))}

        {/* Static Background Accents */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <div className="absolute top-1/4 left-10 w-px h-32 bg-gradient-to-b from-transparent via-primary/20 to-transparent" />
          <div className="absolute bottom-1/4 right-10 w-px h-32 bg-gradient-to-b from-transparent via-primary/20 to-transparent" />
        </div>
      </div>
    </section>
  );
}

function SkillOverlay({ skill, progress }: { skill: Skill; progress: MotionValue<number> }) {
  const opacity = useTransform(
    progress,
    [
      skill.range[0],
      skill.range[0] + 0.05,
      skill.range[1] - 0.05,
      skill.range[1],
    ],
    [0, 1, 1, 0]
  );

  const y = useTransform(
    progress,
    [skill.range[0], skill.range[0] + 0.1, skill.range[1] - 0.1, skill.range[1]],
    [20, 0, 0, -20]
  );

  const x = useTransform(
    progress,
    [skill.range[0], skill.range[0] + 0.1, skill.range[1] - 0.1, skill.range[1]],
    [
      skill.position === "right" ? 20 : skill.position === "left" ? -20 : 0,
      0,
      0,
      0,
    ]
  );

  const posClasses: Record<string, string> = {
    top: "top-20 left-1/2 -translate-x-1/2 text-center",
    right: "right-10 md:right-20 top-1/2 -translate-y-1/2 text-right",
    bottom: "bottom-24 left-1/2 -translate-x-1/2 text-center",
    left: "left-10 md:left-20 top-1/2 -translate-y-1/2 text-left",
  };

  const currentPosClass = posClasses[skill.position];

  return (
    <motion.div
      style={{ opacity, y, x }}
      className={`absolute ${currentPosClass} z-20 max-w-xs md:max-w-sm px-6`}
    >
      <motion.div 
        className="glass p-6 rounded-2xl glow-border"
        whileHover={{ scale: 1.02 }}
      >
        <span className="text-[10px] tracking-[0.3em] uppercase text-primary mb-2 block">Skill Matrix</span>
        <h3 className="text-xl md:text-2xl font-bold mb-3 text-white">{skill.title}</h3>
        <p className="text-sm text-white/50 leading-relaxed">
          {skill.description}
        </p>
      </motion.div>
    </motion.div>
  );
}
