"use client";

import type { MouseEvent } from "react";
import { Icon } from "@/app/_components/Icon";
import { scrollToProjects } from "./scrollToProjects";

function animatePress(event: MouseEvent<HTMLAnchorElement>) {
  if (
    event.defaultPrevented || event.metaKey || event.ctrlKey ||
    event.shiftKey || event.altKey ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) return;

  const button = event.currentTarget;
  const rect = button.getBoundingClientRect();
  const x = event.detail ? event.clientX - rect.left : rect.width / 2;
  const y = event.detail ? event.clientY - rect.top : rect.height / 2;
  const ripple = button.querySelector<HTMLElement>(".ripple");
  if (ripple) {
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    ripple.animate(
      [
        { transform: "scale(0)", opacity: 0.9 },
        { opacity: 0.7, offset: 0.4 },
        { transform: "scale(1)", opacity: 0 },
      ],
      { duration: 900, easing: "cubic-bezier(.2,.6,.35,1)" },
    );
  }
  button.animate(
    [
      { transform: "scale(1)" },
      { transform: "scale(.97, .94)", offset: 0.25 },
      { transform: "scale(1)" },
    ],
    { duration: 600, easing: "ease-in-out" },
  );
  if (button.hash === "#projects" && scrollToProjects()) {
    event.preventDefault();
  }
}

export function HeroActions() {
  return (
    <div className="actions">
      <a href="#projects" className="pill primary" onClick={animatePress}>
        <span className="ripple-clip" aria-hidden="true"><span className="ripple" /></span>
        View Projects
      </a>
      <a
        href="/Anzar-Shah-CV.pdf"
        download="Muhammed-Anzar-Shah-CV.pdf"
        className="pill"
        onClick={animatePress}
      >
        <span className="ripple-clip" aria-hidden="true"><span className="ripple" /></span>
        <Icon name="download" />
        Download CV
      </a>
    </div>
  );
}
