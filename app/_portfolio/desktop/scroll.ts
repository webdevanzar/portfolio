export function setupDesktopScroll() {
  const motion = matchMedia("(width >= 768px) and (prefers-reduced-motion: no-preference)");
  const frame = document.querySelector<HTMLElement>(".frame")!;
  let controller: AbortController | undefined;
  let animation = 0;
  let idle = 0;
  let target = 0;
  let position = 0;
  let lastTime = 0;
  let preciseUntil = 0;
  let previousY = window.scrollY;

  function stop() {
    cancelAnimationFrame(animation);
    animation = 0;
  }

  function advance(now: number) {
    const elapsed = Math.min(40, Math.max(1, now - lastTime));
    lastTime = now;
    position += (target - position) * (1 - Math.exp(-elapsed / 72));
    const done = Math.abs(target - position) < .75;
    window.scrollTo({ top: done ? target : position, behavior: "instant" });
    animation = done ? 0 : requestAnimationFrame(advance);
  }

  function wheel(event: WheelEvent) {
    // Keep a trackpad gesture native even when its middle steps are large.
    const pixels = event.deltaMode === WheelEvent.DOM_DELTA_PIXEL;
    const precise = pixels && (event.deltaX !== 0 || Math.abs(event.deltaY) < 48 ||
      event.timeStamp < preciseUntil);
    if (precise) preciseUntil = event.timeStamp + 160;
    if (
      precise || !event.cancelable || event.defaultPrevented ||
      event.ctrlKey || event.metaKey || event.altKey || event.shiftKey ||
      event.deltaX || !event.deltaY || event.deltaMode === WheelEvent.DOM_DELTA_PAGE ||
      (event.target instanceof Element && event.target.closest("input, textarea, select, [contenteditable]"))
    ) {
      stop();
      return;
    }

    const y = window.scrollY;
    const delta = event.deltaY * (pixels ? 1 : 16);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    // Reverse immediately and limit how far a burst can coast after release.
    const pending = animation && (target - y) * delta > 0 ? target - y : 0;
    const limit = window.innerHeight * .45;
    const step = Math.max(-limit, Math.min(limit, pending + delta * .8));
    target = Math.max(0, Math.min(max, y + step));
    if (target === y) return stop();

    event.preventDefault();
    if (!animation) {
      position = y;
      lastTime = performance.now();
      animation = requestAnimationFrame(advance);
    }
  }

  function respond() {
    const y = window.scrollY;
    const direction = y > previousY ? "down" : "up";
    previousY = y;
    if (frame.dataset.scrolling !== direction) frame.dataset.scrolling = direction;
    clearTimeout(idle);
    idle = window.setTimeout(() => delete frame.dataset.scrolling, 100);
  }

  function dispose() {
    controller?.abort();
    stop();
    preciseUntil = 0;
    clearTimeout(idle);
    delete frame.dataset.scrolling;
  }

  function configure() {
    dispose();
    if (!motion.matches) return;
    previousY = window.scrollY;
    controller = new AbortController();
    const { signal } = controller;
    window.addEventListener("wheel", wheel, { signal, passive: false });
    window.addEventListener("scroll", respond, { signal, passive: true });
    for (const type of ["pointerdown", "keydown", "touchstart", "resize", "popstate", "blur"]) {
      window.addEventListener(type, stop, { signal, passive: true });
    }
  }

  configure();
  motion.addEventListener("change", configure);
  return () => {
    motion.removeEventListener("change", configure);
    dispose();
  };
}
