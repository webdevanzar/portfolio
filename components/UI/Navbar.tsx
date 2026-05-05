"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useScrollProgress } from "@/hooks/useScrollProgress";

const navLinks = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "system", label: "System" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const { activeSection, progress } = useScrollProgress();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setIsScrolled(progress > 0.01);
  }, [progress]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setMobileOpen(false);
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{
          duration: 0.8,
          delay: 1.5,
          ease: [0.25, 0.46, 0.45, 0.94],
        }}
        className={`fixed top-0 left-0 right-0 z-1000 transition-all duration-500 ${
          isScrolled ? "glass-strong" : ""
        }`}
        style={{
          borderBottom: isScrolled
            ? "1px solid rgba(255,255,255,0.05)"
            : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-4 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => scrollTo("hero")}
            className="text-lg font-semibold tracking-wide"
            style={{ color: "#00CF67" }}
            data-hover
          >
            MAS<span style={{ color: "rgba(255,255,255,0.4)" }}>.</span>
          </button>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="relative text-sm tracking-wide transition-colors duration-300"
                style={{
                  color:
                    activeSection === link.id
                      ? "#00CF67"
                      : "rgba(255,255,255,0.5)",
                }}
                data-hover
              >
                {link.label}
                {activeSection === link.id && (
                  <motion.div
                    layoutId="navIndicator"
                    className="absolute -bottom-1 left-0 right-0 h-px"
                    style={{ backgroundColor: "#00CF67" }}
                    transition={{ duration: 0.3 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden flex flex-col gap-1.5"
            onClick={() => setMobileOpen(!mobileOpen)}
            data-hover
            aria-label="Toggle menu"
          >
            <motion.span
              animate={{
                rotate: mobileOpen ? 45 : 0,
                y: mobileOpen ? 6 : 0,
              }}
              className="block w-6 h-[1.5px]"
              style={{ backgroundColor: "#f0f0f0" }}
            />
            <motion.span
              animate={{ opacity: mobileOpen ? 0 : 1 }}
              className="block w-6 h-[1.5px]"
              style={{ backgroundColor: "#f0f0f0" }}
            />
            <motion.span
              animate={{
                rotate: mobileOpen ? -45 : 0,
                y: mobileOpen ? -6 : 0,
              }}
              className="block w-6 h-[1.5px]"
              style={{ backgroundColor: "#f0f0f0" }}
            />
          </button>
        </div>

        {/* Scroll Progress Bar */}
        <motion.div
          className="absolute bottom-0 left-0 h-px"
          style={{
            width: `${progress * 100}%`,
            background: "linear-gradient(90deg, #00CF67, #00d4ff)",
          }}
        />
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-[999] flex flex-col items-center justify-center gap-8 glass-strong md:hidden"
          >
            {navLinks.map((link, i) => (
              <motion.button
                key={link.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => scrollTo(link.id)}
                className="text-2xl tracking-widest uppercase transition-colors"
                style={{
                  color:
                    activeSection === link.id
                      ? "#00CF67"
                      : "rgba(255,255,255,0.6)",
                }}
              >
                {link.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
