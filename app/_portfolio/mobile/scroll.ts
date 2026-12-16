import { bindGestures } from "./gestures";
import { createGallery } from "./gallery";
import { createSectionMotion } from "./sectionMotion";
import { bindMenuProgress } from "./menuProgress";

export function setupMobileScroll(
  stage: HTMLElement,
  sections: HTMLElement[],
  onChange: (id: string) => void,
  toggle: HTMLButtonElement,
) {
  const motion = matchMedia("(prefers-reduced-motion: no-preference)");
  const transition = createSectionMotion(stage, motion);
  const nativeParallax = CSS.supports(
    "(animation-timeline: --scene) and (animation-range: entry 0% exit 100%)",
  );
  const scenes = sections.map((section) => {
    const track = section.querySelector<HTMLElement>(".track");
    return {
      section,
      panel: section.querySelector<HTMLElement>(".panel")!,
      progress: NaN,
      visible: false,
      gallery: track ? createGallery(track, nativeParallax) : null,
      start: 0,
      height: 0,
    };
  });
  let viewport = 0;
  let current = -1;
  let frame = 0;
  stage.dataset.enhanced = "";

  function draw(resized = false) {
    const y = stage.scrollTop;
    let active = 0;
    for (const [index, scene] of scenes.entries()) {
      if (scene.start <= y + viewport / 2) active = index;
      // Choose the entry card at the edge, never halfway through a reveal.
      const visible = scene.start < y + viewport && scene.start + scene.height > y;
      if (scene.gallery && visible && !scene.visible) {
        scene.gallery.show(y > scene.start ? scene.gallery.last : 0, true);
      }
      scene.visible = visible;
    }
    // Older mobile browsers lack CSS view timelines. Keep tall sections
    // stationary while the reader scrolls through their interior.
    if (!nativeParallax && viewport) {
      for (const scene of scenes) {
        const start = y - scene.start;
        const distance = Math.min(0, start) + Math.max(0, start + viewport - scene.height);
        const p = motion.matches ? Math.max(-1, Math.min(1, distance / viewport)) : 0;
        if (p === scene.progress) continue;
        scene.progress = p;
        const style = scene.panel.style;
        style.setProperty("--travel", `${p * (p < 0 ? -6 : 44)}svh`);
        style.setProperty("--scale", String(1 - Math.abs(p) * (p < 0 ? .04 : .12)));
        style.setProperty("--depth", `${p * 7}%`);
        style.setProperty("--zoom", String(1 + Math.abs(p) * .16));
      }
    }
    const scene = scenes[active];
    if (current === active && !resized) return;
    if (current !== active) {
      current = active;
      onChange(scene.section.id);
    }
    stage.toggleAttribute("data-gallery", !!scene.gallery);
    stage.toggleAttribute("data-paged", motion.matches && scene.height <= viewport + 1);
  }

  function scheduleDraw() {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      draw();
    });
  }

  function measure() {
    transition.cancel();
    viewport = stage.clientHeight;
    for (const scene of scenes) {
      scene.height = scene.section.offsetHeight;
      scene.start = scene.section.offsetTop;
    }
    for (const scene of scenes) scene.gallery?.measure();
    alignGallery();
  }

  // Font loading and rotation can leave a stale snap position after reflow.
  function alignGallery() {
    if (stage.hasAttribute("data-turning")) return;
    draw(true);
    const { start, gallery, height } = scenes[current];
    const error = Math.abs(stage.scrollTop - start);
    if (gallery && height <= viewport + 1 && error >= 1 && error < 24) {
      stage.scrollTo({ top: start, behavior: "instant" });
    }
  }

  function step(direction: number, horizontal = false) {
    if (transition.handleRepeat(direction)) return;
    const { gallery, start, height } = scenes[current];
    if (gallery) {
      // Keep oversized cards readable without letting native scroll skip slides.
      if (!horizontal && height > viewport + 1) {
        const edge = direction > 0 ? start + height - viewport : start;
        const remaining = (edge - stage.scrollTop) * direction;
        if (remaining > 1 && (direction > 0 || gallery.index === 0)) {
          stage.scrollTo({
            top: stage.scrollTop + direction * Math.min(remaining, viewport * 0.85),
          });
          return;
        }
      }
      const next = gallery.index + direction;
      if (next >= 0 && next <= gallery.last) {
        gallery.show(next);
        return;
      }
      if (horizontal) {
        gallery.show(gallery.index);
        return;
      }
    }
    const destination = scenes[current + direction];
    transition.settle(start, destination?.start ?? start);
  }

  const observer = new ResizeObserver(measure);
  observer.observe(stage);
  for (const scene of scenes) observer.observe(scene.section);
  const controller = new AbortController();
  const { signal } = controller;
  stage.addEventListener("scroll", scheduleDraw, { passive: true, signal });
  stage.addEventListener("scrollend", alignGallery, { signal });
  bindGestures(stage, () => scenes[current], step, transition, signal);
  document.getElementById("menu")?.addEventListener("beforetoggle", transition.cancel, { signal });
  motion.addEventListener("change", measure, { signal });
  measure();
  function restoreGallery() {
    const target = document.getElementById(location.hash.slice(1));
    if (!target) return;
    const scene = scenes.find(({ section }) => section.contains(target));
    if (!scene?.gallery) return;
    const index = target === scene.section
      ? 0
      : Array.from(scene.gallery.track.children).indexOf(target);
    if (index < 0) return;
    transition.cancel();
    stage.scrollTo({ top: scene.start, behavior: "instant" });
    draw();
    scene.gallery.show(index, true);
  }
  restoreGallery();
  bindMenuProgress(stage, toggle, motion, signal, () => viewport, scenes);
  window.addEventListener("hashchange", restoreGallery, { signal });
  function dispose() {
    controller.abort();
    transition.cancel();
    observer.disconnect();
    cancelAnimationFrame(frame);
    delete stage.dataset.enhanced;
    delete stage.dataset.gallery;
    delete stage.dataset.paged;
    for (const { gallery, panel } of scenes) {
      gallery?.dispose();
      if (!nativeParallax)
        for (const name of ["--travel", "--scale", "--depth", "--zoom"])
          panel.style.removeProperty(name);
    }
  }
  async function jumpTo(section: HTMLElement) {
    transition.cancel();
    await goToSection(section);
    draw();
    scenes[current].gallery?.show(0, true);
  }
  return { dispose, jumpTo };
}

// Direct navigation skips the intermediate slides, even on a long jump.
async function goToSection(section: HTMLElement) {
  const stage = section.parentElement!;
  const animate = matchMedia("(prefers-reduced-motion: no-preference)").matches;
  const ease = "cubic-bezier(.2,.75,.2,1)";
  const direction = Math.sign(section.offsetTop - stage.scrollTop);
  if (animate && direction) {
    const exit = stage.animate(
      [
        { opacity: 1, transform: "none" },
        {
          opacity: 0,
          transform: `translateY(${-direction * 12}px) scale(.97)`,
        },
      ],
      { duration: 150, easing: "ease-in", fill: "forwards" },
    );
    await exit.finished;
    exit.cancel();
  }
  stage.scrollTo({ top: section.offsetTop, behavior: "instant" });
  section.focus({ preventScroll: true });
  if (location.hash !== "#" + section.id)
    history.pushState(null, "", "#" + section.id);
  if (animate && direction) {
    stage.animate(
      [
        { opacity: 0, transform: `translateY(${direction * 22}px) scale(.98)` },
        { opacity: 1, transform: "none" },
      ],
      { duration: 410, easing: ease },
    );
  }
}
