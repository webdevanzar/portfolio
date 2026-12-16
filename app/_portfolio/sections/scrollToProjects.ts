const delay = 460;
const duration = 1350;

export function scrollToProjects() {
  const projects = document.getElementById("projects");
  const stage = projects?.parentElement;
  if (!projects || !stage) return false;

  const mobile = matchMedia("(width < 768px)").matches;
  const scroller = mobile ? stage : document.documentElement;
  const from = scroller.scrollTop;
  const to = mobile
    ? projects.offsetTop
    : projects.getBoundingClientRect().top + from -
      parseFloat(getComputedStyle(projects).scrollMarginTop);
  const start = performance.now() + delay;
  const controller = new AbortController();
  const snap = scroller.style.scrollSnapType;
  let frame = 0;

  function stop() {
    controller.abort();
    cancelAnimationFrame(frame);
    if (mobile) scroller.style.scrollSnapType = snap;
  }

  // Let the next gesture take over even before the scroll starts.
  for (const type of ["pointerdown", "wheel", "keydown", "resize", "popstate"]) {
    window.addEventListener(type, stop, {
      signal: controller.signal,
      passive: true,
      capture: true,
    });
  }

  // Native snapping would round intermediate frames to the closest section.
  if (mobile) scroller.style.scrollSnapType = "none";
  const draw = (now: number) => {
    if (!projects.isConnected) return stop();
    const progress = Math.min(1, Math.max(0, (now - start) / duration));
    const eased = (1 - Math.cos(Math.PI * progress)) / 2;
    scroller.scrollTo({ top: from + (to - from) * eased, behavior: "instant" });
    if (progress < 1) {
      frame = requestAnimationFrame(draw);
      return;
    }
    stop();
    if (location.hash !== "#projects") history.pushState(null, "", "#projects");
    projects.focus({ preventScroll: true });
  };
  frame = requestAnimationFrame(draw);
  return true;
}
