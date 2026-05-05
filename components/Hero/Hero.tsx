"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/animations/variants";
import dynamic from "next/dynamic";

const HeroScene = dynamic(() => import("@/scenes/HeroScene"), { ssr: false });

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* 3D Background */}
      <HeroScene />

      {/* Gradient overlays */}
      <div
        className="absolute inset-0 z-1 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 0%, #0A0A0A 70%)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-40 z-1 pointer-events-none"
        style={{
          background: "linear-gradient(to top, #0A0A0A, transparent)",
        }}
      />

      {/* Content */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center px-6 max-w-4xl"
      >
        {/* Greeting */}
        <motion.p
          variants={fadeInUp}
          custom={0}
          className="text-sm md:text-base tracking-[0.4em] uppercase mb-6"
          style={{ color: "#00CF67" }}
        >
          Full-Stack Developer
        </motion.p>

        {/* Name */}
        <motion.h1
          variants={fadeInUp}
          custom={0.1}
          className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight"
        >
          <span style={{ color: "#f0f0f0" }}>Muhammed</span>
          <br />
          <span className="gradient-text">Anzar Shah</span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          variants={fadeInUp}
          custom={0.2}
          className="text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{ color: "rgba(255,255,255,0.5)" }}
        >
          Building scalable, real-time web systems with modern technologies and
          clean architecture
        </motion.p>

        {/* CTA */}
        <motion.div
          variants={fadeInUp}
          custom={0.3}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <button
            onClick={() =>
              document
                .getElementById("projects")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="group relative px-8 py-3.5 rounded-full text-sm font-medium tracking-wide uppercase overflow-hidden transition-all duration-300"
            style={{
              backgroundColor: "#00CF67",
              color: "#0A0A0A",
            }}
            data-hover
          >
            <span className="relative z-10">View Projects</span>
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background: "linear-gradient(135deg, #00CF67, #00d4ff)",
              }}
            />
          </button>

          <button
            onClick={() =>
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="px-8 py-3.5 rounded-full text-sm font-medium tracking-wide uppercase transition-all duration-300 glow-border glow-border-hover"
            style={{
              color: "rgba(255,255,255,0.7)",
              backgroundColor: "transparent",
            }}
            data-hover
          >
            Get in Touch
          </button>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span
          className="text-xs tracking-widest uppercase"
          style={{ color: "rgba(255,255,255,0.3)" }}
        >
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-1px h-8"
          style={{ backgroundColor: "rgba(0, 207, 103, 0.4)" }}
        />
      </motion.div>
    </section>
  );
}
