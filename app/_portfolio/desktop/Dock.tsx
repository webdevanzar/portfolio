import { Icon } from "@/app/_components/Icon";
import { profiles } from "@/app/_data/profile";
import { useEffect, useRef } from "react";

const destinations = [
  { id: "home", label: "Home", path: "M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-8H9v8H4a1 1 0 0 1-1-1Z" },
  { id: "experience", label: "Experience", path: "M3 7h18v13H3z M8 7V4h8v3 M3 11q9 4 18 0 M12 12v3" },
  { id: "projects", label: "Projects", path: "m8 6-6 6 6 6m8-12 6 6-6 6" },
];

function useDockMotion() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const dock = ref.current!;
    const motion = matchMedia("(width >= 768px) and (prefers-reduced-motion: no-preference)");
    const links = Array.from(dock.querySelectorAll("a"));
    const amounts = links.map(() => 0);
    let pointerX: number | null = null;
    let frame = 0;
    let lastTime = 0;

    function animate(time: number) {
      const ease = 1 - Math.exp(-Math.max(1, time - lastTime) / 52);
      lastTime = time;
      frame = 0;

      // The pill expands around its midpoint. Sample all moving centers before resizing.
      const centers = links.map(link => {
        const rect = link.getBoundingClientRect();
        return rect.left + rect.width / 2;
      });
      const x = pointerX ?? centers[links.findIndex(link => link.matches(":focus-visible"))];
      let moving = false;
      links.forEach((link, i) => {
        const distance = x === undefined ? 1 : Math.min(1, Math.abs(x - centers[i]) / 132);
        const target = (1 + Math.cos(distance * Math.PI)) / 2;
        const delta = target - amounts[i];
        if (Math.abs(delta) < .001) {
          amounts[i] = target;
        } else {
          amounts[i] += delta * ease;
          moving = true;
        }
        link.style.setProperty("--proximity", amounts[i].toFixed(4));
      });
      if (moving) frame = requestAnimationFrame(animate);
    }

    function update() {
      if (frame || !motion.matches) return;
      lastTime = performance.now();
      frame = requestAnimationFrame(animate);
    }
    function track(event: PointerEvent) {
      if (event.pointerType === "touch" || !motion.matches) return;
      pointerX = event.clientX;
      update();
    }
    function leave() {
      pointerX = null;
      update();
    }
    function reset() {
      cancelAnimationFrame(frame);
      frame = 0;
      pointerX = null;
      amounts.fill(0);
      links.forEach(link => link.style.removeProperty("--proximity"));
    }

    const controller = new AbortController();
    const options = { signal: controller.signal };
    dock.addEventListener("pointermove", track, options);
    dock.addEventListener("pointerleave", leave, options);
    dock.addEventListener("pointercancel", leave, options);
    dock.addEventListener("focusin", update, options);
    dock.addEventListener("focusout", update, options);
    motion.addEventListener("change", reset, options);
    window.addEventListener("blur", reset, options);
    window.addEventListener("resize", reset, options);
    return () => {
      controller.abort();
      reset();
    };
  }, []);

  return ref;
}

export function Dock({ active }: { active: string }) {
  const ref = useDockMotion();
  const current = active === "about" ? "home" : active === "skills" ? "experience" : active;
  const location = (id: string) => current === id ? "location" : undefined;
  return (
    <nav ref={ref} className="dock" aria-label="Portfolio shortcuts">
      {destinations.map(({ id, label, path }) => (
        <a key={id} href={`#${id}`} aria-label={label} aria-current={location(id)}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d={path} />
          </svg>
        </a>
      ))}
      <span aria-hidden="true" />
      {profiles.map(({ name, url }) => (
        <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name}>
          <Icon name={name} size={19} />
        </a>
      ))}
      <a href="#contact" aria-label="Contact" aria-current={location("contact")}>
        <Icon name="mail" size={20} />
      </a>
      <span aria-hidden="true" />
      <a href="/Anzar-Shah-CV.pdf" download="Muhammed-Anzar-Shah-CV.pdf" aria-label="Download CV">
        <Icon name="download" size={20} />
      </a>
    </nav>
  );
}
