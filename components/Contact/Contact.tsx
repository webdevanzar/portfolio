"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/animations/variants";

const socialLinks = [
  {
    label: "Email",
    href: "mailto:anzarshah@example.com",
    value: "anzarshah@example.com",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    href: "https://github.com",
    value: "github.com/anzarshah",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    value: "linkedin.com/in/anzarshah",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 md:py-32 md:px-12 lg:px-24 relative overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(0,207,103,0.03) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-3xl mx-auto relative z-10 text-center">
        {/* Section header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
          custom={0}
          className="mb-16"
        >
          <p
            className="text-sm tracking-[0.3em] uppercase mb-4"
            style={{ color: "#00CF67" }}
          >
            Get In Touch
          </p>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span style={{ color: "#f0f0f0" }}>Let&apos;s </span>
            <span className="gradient-text">Connect</span>
          </h2>
          <p
            className="text-base max-w-md mx-auto"
            style={{ color: "rgba(255,255,255,0.4)" }}
          >
            Have a project in mind or want to collaborate? I&apos;d love to hear
            from you.
          </p>
        </motion.div>

        {/* Links */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="flex flex-col gap-4 max-w-md mx-auto"
        >
          {socialLinks.map((link, i) => (
            <motion.a
              key={link.label}
              variants={fadeInUp}
              custom={i * 0.1}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="group glass rounded-xl px-6 py-5 flex items-center gap-5 glow-border glow-border-hover transition-all duration-500 hover:bg-white/2"
              data-hover
            >
              <div
                className="shrink-0 transition-colors duration-300"
                style={{ color: "rgba(255,255,255,0.4)" }}
              >
                {link.icon}
              </div>
              <div className="text-left">
                <p
                  className="text-xs tracking-wider uppercase mb-0.5"
                  style={{ color: "rgba(255,255,255,0.3)" }}
                >
                  {link.label}
                </p>
                <p
                  className="text-sm font-medium transition-colors duration-300 group-hover:text-primary"
                  style={{ color: "rgba(255,255,255,0.7)" }}
                >
                  {link.value}
                </p>
              </div>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="rgba(255,255,255,0.15)"
                strokeWidth="1.5"
                className="ml-auto transition-all duration-300 group-hover:translate-x-1 group-hover:stroke-primary"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </motion.a>
          ))}
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-24 pt-8"
          style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
        >
          <p
            className="text-xs tracking-wider"
            style={{ color: "rgba(255,255,255,0.25)" }}
          >
            Designed & Built by{" "}
            <span style={{ color: "#00CF67" }}>Muhammed Anzar Shah</span>
          </p>
          <p
            className="text-xs mt-1"
            style={{ color: "rgba(255,255,255,0.15)" }}
          >
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
