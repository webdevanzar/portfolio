"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { setupMobileScroll } from "./mobile/scroll";
import { MenuRail } from "./mobile/MenuRail";

const sections = [
  ["home", "Home"],
  ["projects", "Projects"],
  ["about", "About"],
  ["experience", "Experience"],
  ["skills", "Tech Stack"],
  ["contact", "Contact"],
];

export function Navigation({ children }: { children: ReactNode }) {
  const [active, setActive] = useState("home");
  const menu = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const mobileScroll = useRef<ReturnType<typeof setupMobileScroll> | null>(
    null,
  );

  useEffect(() => {
    const stage = document.querySelector<HTMLElement>(".frame > .stages")!;
    const targets = sections.map(([id]) => document.getElementById(id)!);
    const phone = matchMedia("(width < 768px)");
    let offsets: number[] = [];
    let bottom = 0;
    function update() {
      const y = window.scrollY;
      let index = 0;
      while (index < offsets.length - 1 && y >= offsets[index + 1]) index++;
      setActive(y >= bottom ? "contact" : targets[index].id);
    }
    function measure() {
      if (phone.matches) return;
      const { scrollY, innerHeight } = window;
      offsets = targets.map(target =>
        target.getBoundingClientRect().top + scrollY - innerHeight * 0.45
      );
      bottom = document.documentElement.scrollHeight - innerHeight - 2;
      update();
    }
    const observer = new ResizeObserver(measure);
    const configure = () => {
      mobileScroll.current?.dispose();
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", measure);
      mobileScroll.current = phone.matches
        ? setupMobileScroll(stage, targets, setActive, toggle.current!)
        : null;
      if (!phone.matches) {
        measure();
        observer.observe(stage);
        for (const section of targets) observer.observe(section);
        window.addEventListener("scroll", update, { passive: true });
        window.addEventListener("resize", measure);
      }
    };
    configure();

    const initial = targets.find((target) => "#" + target.id === location.hash);
    if (phone.matches && initial) {
      stage.scrollTo({ top: initial.offsetTop, behavior: "instant" });
    }
    phone.addEventListener("change", configure);
    return () => {
      mobileScroll.current?.dispose();
      mobileScroll.current = null;
      phone.removeEventListener("change", configure);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", measure);
      observer.disconnect();
    };
  }, []);

  function links(mobile: boolean) {
    const current =
      !mobile && ["experience", "skills"].includes(active) ? "about" : active;
    return sections.map(([id, label]) => {
      if (!mobile && ["experience", "skills"].includes(id)) return null;
      return (
        <a
          key={id}
          href={`#${id}`}
          aria-current={id === current ? "location" : undefined}
          onClick={(event) => {
            if (!mobile || event.ctrlKey || event.metaKey || event.shiftKey)
              return;
            event.preventDefault();
            menu.current?.hidePopover();
            void mobileScroll.current?.jumpTo(document.getElementById(id)!);
          }}
        >
          {mobile ? <span>{label}</span> : label}
        </a>
      );
    });
  }

  return (
    <>
      <nav className="dock" aria-label="Primary sections">
        {links(false)}
      </nav>
      <button
        ref={toggle}
        type="button"
        className="menu-toggle"
        aria-label="Toggle navigation menu"
        popoverTarget="menu"
      >
        <svg className="menu-progress" aria-hidden="true" viewBox="0 0 44 44">
          <circle cx="22" cy="22" r="19" />
          <circle cx="22" cy="22" r="19" pathLength="1" />
        </svg>
        <span className="menu-glyph" aria-hidden="true" />
      </button>
      <nav id="menu" ref={menu} popover="auto" aria-label="Mobile sections">
        <MenuRail>{links(true)}</MenuRail>
        <MenuRail horizontal>{children}</MenuRail>
      </nav>
    </>
  );
}
