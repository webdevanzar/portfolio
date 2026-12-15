import { bindGestures } from "./gestures";
import { createGallery } from "./gallery";

export function setupMobileScroll(
  stage: HTMLElement,
  sections: HTMLElement[],
  onChange: (id: string) => void,
) {
  const motion = matchMedia("(prefers-reduced-motion: no-preference)");
  const scenes = sections.map((section) => {
    const panel = section.querySelector<HTMLElement>(".panel")!;
    const track = panel.querySelector<HTMLElement>(".track");
    return {
      section,
      panel,
      gallery: track ? createGallery(track) : null,
      start: 0,
      height: 0,
      previous: NaN,
    };
  });
  let viewport = 0;
  let current = 0;
  stage.dataset.enhanced = "";

  function draw() {
    const y = stage.scrollTop;
    let active = 0;
    for (const [i, scene] of scenes.entries()) {
      const { panel, height, start } = scene;
      if (start <= y + viewport / 2) active = i;
      const offset = y - start;
      const edge =
        offset < 0 ? offset : Math.max(0, offset - (height - viewport));
      panel.style.pointerEvents =
        Math.abs(edge) > viewport / 2 ? "none" : "auto";
      const drift = motion.matches
        ? Math.max(-1, Math.min(1, edge / viewport))
        : 0;
      if (scene.previous === drift) continue;
      scene.previous = drift;
      const shift = drift * viewport * 0.76;
      panel.style.setProperty("--shift", `${shift}px`);
      panel.style.setProperty("--depth", String(Math.abs(drift)));
      panel.style.setProperty("--drift", `${drift * 55}px`);
      panel.style.setProperty("--top", `${Math.max(0, -shift)}px`);
      panel.style.setProperty("--bottom", `${Math.max(0, shift)}px`);
    }
    const scene = scenes[active];
    if (current !== active) {
      // A backward swipe enters at the end of a gallery.
      if (scene.gallery)
        scene.gallery.show(current < active ? 0 : scene.gallery.last, true);
      current = active;
    }
    stage.toggleAttribute(
      "data-gallery",
      !!scene.gallery && scene.height <= viewport + 1,
    );
    onChange(scene.section.id);
  }

  function measure() {
    viewport = stage.clientHeight;
    for (const scene of scenes) {
      scene.height = scene.section.offsetHeight;
      scene.start = scene.section.offsetTop;
      scene.gallery?.measure();
      scene.previous = NaN;
    }
    draw();
    alignGallery();
  }

  // Font loading and rotation can leave a stale snap position after reflow.
  function alignGallery() {
    const { start } = scenes[current];
    const error = Math.abs(stage.scrollTop - start);
    if (stage.hasAttribute("data-gallery") && error >= 1 && error < 24) {
      stage.scrollTo({ top: start, behavior: "instant" });
    }
  }

  // While a gallery is active, only its horizontal scroll position changes.
  // A separate gesture at either boundary returns control to the vertical page.
  function step(direction: number, horizontal = false) {
    const { gallery } = scenes[current];
    if (gallery) {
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
    if (destination) stage.scrollTo({ top: destination.start });
  }

  const observer = new ResizeObserver(measure);
  observer.observe(stage);
  for (const scene of scenes) observer.observe(scene.section);
  const controller = new AbortController();
  const { signal } = controller;
  stage.addEventListener("scroll", draw, { passive: true, signal });
  stage.addEventListener("scrollend", alignGallery, { signal });
  bindGestures(stage, () => scenes[current], step, signal);
  motion.addEventListener("change", measure, { signal });
  measure();
  function restoreProject() {
    const card = document.getElementById(location.hash.slice(1));
    if (!card?.classList.contains("project")) return;
    const scene = scenes.find(({ section }) => section.contains(card));
    if (!scene?.gallery) return;
    stage.scrollTo({ top: scene.start, behavior: "instant" });
    draw();
    scene.gallery.show(
      Array.from(scene.gallery.track.children).indexOf(card),
      true,
    );
  }
  restoreProject();
  window.addEventListener("hashchange", restoreProject, { signal });
  function dispose() {
    controller.abort();
    observer.disconnect();
    delete stage.dataset.enhanced;
    delete stage.dataset.gallery;
    for (const { panel, gallery } of scenes) {
      panel.removeAttribute("style");
      gallery?.dispose();
    }
  }
  async function jumpTo(section: HTMLElement) {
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
