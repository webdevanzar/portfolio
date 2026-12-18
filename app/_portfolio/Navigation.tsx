"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { setupMobileScroll } from "./mobile/scroll";
import { MenuRail } from "./mobile/MenuRail";
import { Dock } from "./desktop/Dock";
import { setupDesktopScroll } from "./desktop/scroll";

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

  useEffect(setupDesktopScroll, []);

  useEffect(() => {
    const stage = document.querySelector<HTMLElement>(".frame > .stages")!;
    const targets = sections.map(([id]) => document.getElementById(id)!);
    const phone = matchMedia("(width < 768px)");
    let offsets: { top: number; id: string }[] = [];
    let bottom = 0;
    function update() {
      const y = window.scrollY;
      let index = 0;
      while (index < offsets.length - 1 && y >= offsets[index + 1].top) index++;
      setActive(y >= bottom ? "contact" : offsets[index].id);
    }
    function measure() {
      if (phone.matches) return;
      const { scrollY, innerHeight } = window;
      // Desktop puts the project grid after the résumé. Keep mobile's
      // gesture order intact when measuring the desktop layout.
      offsets = targets.map(target => ({
        top: target.getBoundingClientRect().top + scrollY - innerHeight * .3,
        id: target.id,
      })).sort((a, b) => a.top - b.top);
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

  function mobileLinks() {
    return sections.map(([id, label]) => {
      return (
        <a
          key={id}
          href={`#${id}`}
          aria-current={id === active ? "location" : undefined}
          onClick={(event) => {
            if (event.ctrlKey || event.metaKey || event.shiftKey)
              return;
            event.preventDefault();
            menu.current?.hidePopover();
            void mobileScroll.current?.jumpTo(document.getElementById(id)!);
          }}
        >
          <span>{label}</span>
        </a>
      );
    });
  }

  return (
    <>
      <Dock active={active} />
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
        <MenuRail>{mobileLinks()}</MenuRail>
        <MenuRail horizontal>{children}</MenuRail>
      </nav>
    </>
  );
}
