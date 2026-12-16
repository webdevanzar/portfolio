/** One turn per viewport or card. Track actual travel, including cancelled swipes. */
export function bindMenuProgress(
  stage: HTMLElement,
  button: HTMLButtonElement,
  motion: MediaQueryList,
  signal: AbortSignal,
) {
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

  function watch(element: HTMLElement, horizontal: boolean) {
    const position = () => horizontal ? element.scrollLeft : element.scrollTop;
    let last = position();
    function update() {
      const offset = position();
      const previous = last;
      last = offset;
      const unit = horizontal
        ? (element.scrollWidth - element.clientWidth) / (element.childElementCount - 1)
        : stage.clientHeight;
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
      button.style.setProperty("--turn", progress.toFixed(4));
      button.dataset.direction = horizontal
        ? (delta > 0 ? "right" : "left")
        : (delta > 0 ? "down" : "up");
      scheduleHide();
    }
    element.addEventListener("scroll", update, { passive: true, signal });
  }

  watch(stage, false);
  stage.querySelectorAll<HTMLElement>(".track").forEach(track => watch(track, true));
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
    button.style.removeProperty("--turn");
  });
}
