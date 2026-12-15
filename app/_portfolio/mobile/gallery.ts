const clamp = (v: number, max: number) => Math.max(0, Math.min(v, max));

export function createGallery(track: HTMLElement) {
  const button = track.parentElement!.querySelector<HTMLButtonElement>(
    "[data-gallery-next]",
  )!;
  const counter = button.querySelector("span")!;
  const count = track.childElementCount;
  const last = count - 1;
  const number = (value: number) => String(value).padStart(2, "0");
  let width = 0;
  let index = 0;
  button.style.setProperty("--unit", `${100 / count}%`);

  function show(next: number, instant = false) {
    index = clamp(next, last);
    track.scrollTo({
      left: index * width,
      behavior:
        instant || matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
    });
    counter.textContent = `${number(index + 1)} / ${number(count)}`;
    button.toggleAttribute("data-last", index === last);
    button.setAttribute(
      "aria-label",
      index === last
        ? "Next section"
        : `Next slide in ${track.getAttribute("aria-label")}`,
    );
  }

  function progress() {
    if (width)
      button.style.setProperty("--index", String(track.scrollLeft / width));
  }
  function focusCard(event: FocusEvent) {
    const card = (event.target as Element).closest("article");
    if (
      card &&
      event.target instanceof HTMLElement &&
      event.target.matches(":focus-visible")
    ) {
      show(Array.from(track.children).indexOf(card), true);
    }
  }
  track.addEventListener("scroll", progress, { passive: true });
  track.addEventListener("focusin", focusCard);
  return {
    track,
    last,
    show,
    get index() {
      return index;
    },
    get width() {
      return width;
    },
    measure() {
      width = last > 0 ? (track.scrollWidth - track.clientWidth) / last : 0;
      show(index, true);
      progress();
    },
    dispose() {
      track.removeEventListener("scroll", progress);
      track.removeEventListener("focusin", focusCard);
      button.removeAttribute("style");
    },
  };
}
