const duration = 1100;

export function createSectionMotion(stage: HTMLElement, motion: MediaQueryList) {
  let frame = 0;
  let target = 0;
  let origin = 0;

  function cancel() {
    cancelAnimationFrame(frame);
    frame = 0;
    delete stage.dataset.turning;
  }

  function preview(start: number, delta: number) {
    if (frame || !motion.matches) return;
    // Keep the current scene active while the finger is down.
    const limit = stage.clientHeight * 0.36;
    stage.toggleAttribute("data-turning", true);
    const top = start + limit * Math.tanh(delta * 0.5 / limit);
    stage.scrollTo({ top, behavior: "instant" });
  }

  function dragExit(start: number, delta: number) {
    if (!motion.matches) return;
    stage.toggleAttribute("data-turning", true);
    const top = start + Math.max(0, Math.min(delta, stage.clientHeight));
    stage.scrollTo({ top, behavior: "instant" });
  }

  function settle(start: number, end: number, followThrough = false) {
    const from = stage.scrollTop;
    cancelAnimationFrame(frame);
    if (!motion.matches || Math.abs(end - from) < 1) {
      stage.scrollTo({ top: end, behavior: "instant" });
      cancel();
      return;
    }

    origin = start;
    target = end;
    stage.toggleAttribute("data-turning", true);
    const began = performance.now();
    const distance = Math.min(1, Math.abs(end - from) / stage.clientHeight);
    const time = (followThrough ? 700 : duration) * Math.sqrt(distance);
    function tick(now: number) {
      const t = Math.max(0, Math.min(1, (now - began) / time));
      // Start moving immediately, then slow to rest at the snap point.
      const eased = 1 - (1 - t) ** 2 * (followThrough ? 1 : 1 + 1.5 * t);
      stage.scrollTo({ top: from + (end - from) * eased, behavior: "instant" });
      if (t < 1) frame = requestAnimationFrame(tick);
      else cancel();
    }
    frame = requestAnimationFrame(tick);
  }

  function handleRepeat(direction: number) {
    if (!frame) return false;
    if (direction * (target - origin) < 0) settle(target, origin);
    return true;
  }

  return { preview, dragExit, settle, cancel, handleRepeat };
}
