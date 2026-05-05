"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/animations/variants";

const cards = [
  {
    title: "Who I Am",
    description:
      "A passionate Full-Stack Developer focused on creating impactful digital experiences. I thrive on solving complex problems with elegant solutions.",
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#00CF67"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
  {
    title: "What I Build",
    description:
      "Real-time applications, scalable REST APIs, responsive SPAs, and full-stack platforms using the MERN stack and modern frameworks.",
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#00d4ff"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    title: "What I Focus On",
    description:
      "Performance, clean architecture, and user experience. Every line of code serves a purpose — to build systems that scale and delight.",
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#a855f7"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    ),
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="py-24 px-6 md:py-32 md:px-12 lg:px-24 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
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
            About Me
          </p>
          <h2 className="text-3xl md:text-5xl font-bold">
            <span style={{ color: "#f0f0f0" }}>Know </span>
            <span className="gradient-text">Who I Am</span>
          </h2>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
        >
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              variants={fadeInUp}
              custom={i * 0.15}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group glass rounded-2xl p-8 md:p-10 glow-border glow-border-hover transition-all duration-500"
              style={{ perspective: "1000px" }}
            >
              {/* Icon */}
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110"
                style={{ backgroundColor: "rgba(0, 207, 103, 0.08)" }}
              >
                {card.icon}
              </div>

              {/* Title */}
              <h3
                className="text-xl font-semibold mb-4"
                style={{ color: "#f0f0f0" }}
              >
                {card.title}
              </h3>

              {/* Description */}
              <p
                className="text-sm leading-relaxed"
                style={{ color: "rgba(255,255,255,0.5)" }}
              >
                {card.description}
              </p>

              {/* Bottom glow line */}
              <div
                className="mt-8 h-px w-0 group-hover:w-full transition-all duration-700"
                style={{
                  background: "linear-gradient(90deg, #00CF67, transparent)",
                }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
