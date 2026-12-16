/** Move the material and artwork inside each link, leaving the hit areas fixed. */
export function createMenuMotion(rail: HTMLElement, horizontal: boolean) {
  const links = Array.from(rail.querySelectorAll("a"));
  const bounds = rail.getBoundingClientRect();
  const center = (link: HTMLAnchorElement) => {
    const rect = link.getBoundingClientRect();
    return horizontal ? rect.left + rect.width / 2 : rect.top + rect.height / 2;
  };
  const first = center(links[0]);
  const step = links.length > 1 ? center(links[1]) - first : bounds.width;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let position = NaN;
  let target = 0;
  let velocity = 0;
  let pressure = 0.28;
  let lastTime = 0;
  let frame = 0;

  function paint(now: number) {
    const dt = Math.max(0, Math.min(0.032, (now - lastTime) / 1000));
    lastTime = now;
    // Integrate in small steps so a quick reversal feels the same at 60 and 120 Hz.
    const steps = Math.max(1, Math.ceil(dt * 120));
    for (let n = 0; n < steps; n++) {
      velocity += ((target - position) * 1900 - velocity * 66) * dt / steps;
      position += velocity * dt / steps;
    }
    pressure = 1 - (1 - pressure) * Math.exp(-24 * dt);
    const speed = Math.tanh(velocity / 9);
    // Adjacent rims meet at the same point. The smoothstep keeps the surface
    // attached to an item near its center and stretches it during the handoff.
    const base = Math.floor(position);
    const t = position - base;
    const blend = t * t * (3 - 2 * t);
    const surface = base + blend;
    const stretch = (0.55 * Math.abs(speed) + 4 * blend * (1 - blend)) * pressure;
    rail.style.setProperty("--stretch", stretch.toFixed(3));
    rail.style.setProperty("--depth", pressure.toFixed(3));
    if (horizontal) {
      rail.style.setProperty("--glint", 50 + Math.tanh(position - surface - speed) * 48 + "%");
    }
    links.forEach((link, index) => {
      const distance = position - index;
      const lift = Math.exp(-3.3 * distance ** 2) * pressure;
      // The nearest item follows the touch. Its neighbors make room for it.
      const push = distance * Math.exp(-1.2 * distance ** 2) * pressure;
      const pull = distance * lift * step * 1.1 - push * 10;
      const reach = surface - index;
      link.style.setProperty("--reach", Math.abs(reach) < 1 ? (reach * step).toFixed(2) + "px" : "0px");
      link.style.setProperty("--weight", Math.max(0, 1 - Math.abs(reach)).toFixed(3));
      link.style.setProperty("--lift", lift.toFixed(3));
      link.style.setProperty("--pull", pull.toFixed(2) + "px");
    });
    const moving = Math.abs(target - position) + Math.abs(velocity) > 0.002;
    frame = moving || pressure < 0.999 ? requestAnimationFrame(paint) : 0;
  }

  function move(x: number, y: number) {
    const raw = ((horizontal ? x : y) - first) / step;
    const index = Math.max(0, Math.min(links.length - 1, raw));
    const initial = Number.isNaN(position);
    if (initial) rail.dataset.tracking = "";
    if (reduced) {
      links.forEach((link, i) => link.toggleAttribute("data-preview", i === Math.round(index)));
      return;
    }
    // A small magnetic pull towards each center and resistance past the ends.
    target = index - Math.sin(index * Math.PI * 2) * 0.065 + Math.tanh(raw - index) * 0.22;
    if (initial) position = target;
    if (!horizontal) {
      const across = Math.max(0, Math.min(1, (x - bounds.left) / bounds.width));
      rail.style.setProperty("--glint", across * 100 + "%");
      rail.style.setProperty("--lean", (across - 0.5) * 14 + "px");
    }
    if (!frame) {
      lastTime = performance.now();
      paint(lastTime);
    }
  }

  function release() {
    cancelAnimationFrame(frame);
    delete rail.dataset.tracking;
    for (const property of ["--glint", "--lean", "--depth", "--stretch"])
      rail.style.removeProperty(property);
    for (const link of links) {
      link.removeAttribute("data-preview");
      for (const property of ["--lift", "--pull", "--weight", "--reach"])
        link.style.removeProperty(property);
    }
  }

  return { move, release };
}
