"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, pathDraw } from "@/animations/variants";

const diagrams = [
  {
    title: "JWT Auth Flow",
    description:
      "Stateless authentication with access & refresh token rotation",
    steps: [
      { label: "Client Login", color: "#00CF67" },
      { label: "Server Validates", color: "#00d4ff" },
      { label: "JWT Issued", color: "#a855f7" },
      { label: "Token Refresh", color: "#F7DF1E" },
    ],
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#00CF67"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    ),
  },
  {
    title: "API Lifecycle",
    description:
      "Request → Middleware → Controller → Service → Response pipeline",
    steps: [
      { label: "Request", color: "#00CF67" },
      { label: "Middleware", color: "#00d4ff" },
      { label: "Controller", color: "#a855f7" },
      { label: "Response", color: "#F7DF1E" },
    ],
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#00d4ff"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
  {
    title: "Real-time Architecture",
    description: "WebSocket event-driven communication with pub/sub pattern",
    steps: [
      { label: "Client Event", color: "#00CF67" },
      { label: "Socket Server", color: "#00d4ff" },
      { label: "Pub/Sub", color: "#a855f7" },
      { label: "Broadcast", color: "#F7DF1E" },
    ],
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#a855f7"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
  },
];

export default function SystemThinking() {
  return (
    <section
      id="system"
      className="py-24 px-6 md:py-32 md:px-12 lg:px-24 relative overflow-hidden"
    >
      {/* Background glow */}
      <div
        className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(0,212,255,0.03) 0%, transparent 70%)",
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
            Engineering Depth
          </p>
          <h2 className="text-3xl md:text-5xl font-bold">
            <span style={{ color: "#f0f0f0" }}>System </span>
            <span className="gradient-text-purple">Thinking</span>
          </h2>
          <p
            className="text-base mt-4 max-w-xl mx-auto"
            style={{ color: "rgba(255,255,255,0.4)" }}
          >
            I don&apos;t just write code — I design systems that scale
          </p>
        </motion.div>

        {/* Diagram Cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
        >
          {diagrams.map((diagram, i) => (
            <motion.div
              key={diagram.title}
              variants={fadeInUp}
              custom={i * 0.15}
              whileHover={{ y: -6 }}
              className="group glass rounded-2xl p-8 glow-border glow-border-hover transition-all duration-500"
            >
              {/* Icon */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
                style={{ backgroundColor: "rgba(0, 207, 103, 0.06)" }}
              >
                {diagram.icon}
              </div>

              {/* Title */}
              <h3
                className="text-lg font-semibold mb-2"
                style={{ color: "#f0f0f0" }}
              >
                {diagram.title}
              </h3>

              <p
                className="text-sm mb-6 leading-relaxed"
                style={{ color: "rgba(255,255,255,0.4)" }}
              >
                {diagram.description}
              </p>

              {/* Flow Steps */}
              <div className="space-y-3">
                {diagram.steps.map((step, j) => (
                  <motion.div
                    key={step.label}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: j * 0.15 + i * 0.1, duration: 0.4 }}
                    className="flex items-center gap-3"
                  >
                    {/* Step indicator */}
                    <div className="flex items-center gap-2 shrink-0">
                      <div
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: step.color }}
                      />
                      {j < diagram.steps.length - 1 && (
                        <motion.div
                          variants={pathDraw}
                          className="absolute ml-[3px] mt-6 w-px h-4"
                          style={{ backgroundColor: "rgba(255,255,255,0.1)" }}
                        />
                      )}
                    </div>
                    <span
                      className="text-sm font-medium"
                      style={{ color: step.color }}
                    >
                      {step.label}
                    </span>
                    {j < diagram.steps.length - 1 && (
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="rgba(255,255,255,0.15)"
                        strokeWidth="1.5"
                        className="ml-auto"
                      >
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
