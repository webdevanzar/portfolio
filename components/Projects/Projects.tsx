"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/animations/variants";
import { projects } from "@/data/projects";
import Image from "next/image";

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-24 px-6 md:py-32 md:px-12 lg:px-24 relative overflow-hidden"
    >
      {/* Background accent */}
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(168,85,247,0.03) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
          custom={0}
          className="text-center mb-16 md:mb-20"
        >
          <p
            className="text-sm tracking-[0.3em] uppercase mb-4"
            style={{ color: "#00CF67" }}
          >
            Featured Work
          </p>
          <h2 className="text-3xl md:text-5xl font-bold">
            <span style={{ color: "#f0f0f0" }}>My </span>
            <span className="gradient-text">Projects</span>
          </h2>
        </motion.div>

        {/* Project Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              variants={fadeInUp}
              custom={i * 0.15}
              whileHover={{ y: -6 }}
              className={`group glass rounded-2xl overflow-hidden glow-border glow-border-hover transition-all duration-500 ${
                i === 0 ? "lg:col-span-2" : ""
              }`}
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <div
                  className={`relative ${i === 0 ? "h-64 md:h-80" : "h-52 md:h-64"}`}
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes={i === 0 ? "100vw" : "50vw"}
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Overlay */}
                  <div
                    className="absolute inset-0 transition-opacity duration-500 opacity-40 group-hover:opacity-20"
                    style={{
                      background:
                        "linear-gradient(to top, #0A0A0A, transparent 60%)",
                    }}
                  />
                </div>
              </div>

              {/* Content */}
              <div className="p-6 md:p-8">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h3
                    className="text-xl md:text-2xl font-semibold"
                    style={{ color: "#f0f0f0" }}
                  >
                    {project.title}
                  </h3>

                  {/* Links */}
                  <div className="flex gap-3 shrink-0">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg transition-all duration-300 hover:bg-white/5"
                      data-hover
                      aria-label={`${project.title} GitHub`}
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="rgba(255,255,255,0.5)"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                      </svg>
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg transition-all duration-300 hover:bg-white/5"
                      data-hover
                      aria-label={`${project.title} Live Demo`}
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="rgba(255,255,255,0.5)"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                        <polyline points="15 3 21 3 21 9" />
                        <line x1="10" y1="14" x2="21" y2="3" />
                      </svg>
                    </a>
                  </div>
                </div>

                <p
                  className="text-sm mb-4 leading-relaxed"
                  style={{ color: "rgba(255,255,255,0.5)" }}
                >
                  {project.description}
                </p>

                {/* Key Feature */}
                <div
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs mb-4"
                  style={{
                    backgroundColor: "rgba(0,207,103,0.08)",
                    color: "#00CF67",
                  }}
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                  {project.keyFeature}
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-full text-xs"
                      style={{
                        backgroundColor: "rgba(255,255,255,0.04)",
                        color: "rgba(255,255,255,0.5)",
                        border: "1px solid rgba(255,255,255,0.06)",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
