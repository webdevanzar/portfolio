import type { createGallery } from "./gallery";

/** One turn per viewport or card. Track actual travel, including cancelled swipes. */
export function bindMenuProgress(
  stage: HTMLElement,
  button: HTMLButtonElement,
  motion: MediaQueryList,
  signal: AbortSignal,
  viewport: () => number,
  scenes: { gallery: ReturnType<typeof createGallery> | null }[],
) {
  const ring = button.querySelector<SVGCircleElement>(".menu-progress circle:last-child")!;
  let source: HTMLElement | null = null;
  let origin = 0;
  let timer = 0;
  let touching = false;

  function hide() {
    window.clearTimeout(timer);
    source = null;
    delete button.dataset.direction;
  }

  function scheduleHide() {
    window.clearTimeout(timer);
    if (!touching) timer = window.setTimeout(hide, 240);
  }

  function watch(element: HTMLElement, gallery?: ReturnType<typeof createGallery>) {
    const horizontal = !!gallery;
    const position = () => horizontal ? element.scrollLeft : element.scrollTop;
    let last = position();
    function update() {
      const offset = position();
      const previous = last;
      last = offset;
      // Reuse dimensions kept current by the scene ResizeObserver.
      const unit = gallery ? gallery.width : viewport();
      const delta = offset - previous;
      // Ignore instant route restoration and offscreen gallery resets.
      if (!motion.matches || !unit || !delta || Math.abs(delta) >= unit * .95) return;
      const completed = Math.abs(previous - origin) >= unit - 1 &&
        Math.abs(offset - origin) > unit + 1;
      if (source !== element || completed) {
        source = element;
        origin = previous;
      }
      const progress = Math.min(1, Math.abs(offset - origin) / unit);
      ring.style.setProperty("--turn", progress.toFixed(4));
      const direction = horizontal
        ? (delta > 0 ? "right" : "left")
        : (delta > 0 ? "down" : "up");
      if (button.dataset.direction !== direction) button.dataset.direction = direction;
      scheduleHide();
    }
    element.addEventListener("scroll", update, { passive: true, signal });
  }

  watch(stage);
  for (const { gallery } of scenes) {
    if (gallery) watch(gallery.track, gallery);
  }
  stage.addEventListener("pointerdown", () => {
    touching = true;
    window.clearTimeout(timer);
  }, { signal });
  function release() {
    touching = false;
    if (source) scheduleHide();
  }
  window.addEventListener("pointerup", release, { signal });
  window.addEventListener("pointercancel", release, { signal });
  button.nextElementSibling?.addEventListener("beforetoggle", hide, { signal });
  motion.addEventListener("change", hide, { signal });
  signal.addEventListener("abort", () => {
    hide();
    ring.style.removeProperty("--turn");
  });
}
