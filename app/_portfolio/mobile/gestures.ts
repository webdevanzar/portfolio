import type { createGallery } from "./gallery";

type Scene = {
  gallery: ReturnType<typeof createGallery> | null;
  height: number;
};

export function bindGestures(
  stage: HTMLElement,
  activeScene: () => Scene,
  step: (direction: number, horizontal?: boolean) => void,
  signal: AbortSignal,
) {
  let drag: {
    x: number;
    y: number;
    pointer: number;
    axis?: "x" | "y";
    startLeft: number;
  } | null = null;
  function down(event: PointerEvent) {
    if (!event.isPrimary || event.button !== 0 || !activeScene().gallery)
      return;
    drag = {
      x: event.clientX,
      y: event.clientY,
      pointer: event.pointerId,
      startLeft: 0,
    };
  }
  function move(event: PointerEvent) {
    const { gallery } = activeScene();
    if (!drag || event.pointerId !== drag.pointer || !gallery) return;
    const dx = drag.x - event.clientX;
    const dy = drag.y - event.clientY;
    if (!drag.axis) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 6) return;
      drag.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      stage.setPointerCapture(event.pointerId);
      // If the previous card is still settling, continue from what is visible.
      drag.startLeft = gallery.track.scrollLeft;
    }
    const delta = drag.axis === "x" ? dx : dy;
    gallery.track.scrollLeft =
      drag.startLeft +
      Math.sign(delta) * Math.min(gallery.width, Math.abs(delta));
  }
  function up(event: PointerEvent) {
    if (!drag || drag.pointer !== event.pointerId) return;
    const start = drag;
    drag = null;
    if (!start.axis) return;
    const horizontal = start.axis === "x";
    const delta = horizontal
      ? start.x - event.clientX
      : start.y - event.clientY;
    if (event.type === "pointercancel" || Math.abs(delta) < 32) {
      const gallery = activeScene().gallery;
      gallery?.show(gallery.index);
      return;
    }
    step(Math.sign(delta), horizontal);
  }
  function click(event: MouseEvent) {
    if ((event.target as Element).closest("[data-gallery-next]")) {
      const gallery = activeScene().gallery;
      if (gallery && gallery.index < gallery.last) gallery.show(gallery.index + 1);
      else step(1);
    }
  }
  function key(event: KeyboardEvent) {
    if (
      !activeScene().gallery ||
      event.altKey ||
      event.metaKey ||
      event.ctrlKey
    )
      return;
    if (
      ![
        "ArrowRight",
        "ArrowLeft",
        "ArrowUp",
        "ArrowDown",
        "PageDown",
        "PageUp",
      ].includes(event.key)
    )
      return;
    event.preventDefault();
    step(["ArrowRight", "ArrowDown", "PageDown"].includes(event.key) ? 1 : -1);
  }

  let lastWheel = 0;
  let accumulated = 0;
  let stepped = false;
  function wheel(event: WheelEvent) {
    if (
      event.ctrlKey ||
      !event.cancelable ||
      (event.target as Element).closest("textarea")
    )
      return;
    const horizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY);
    const scene = activeScene();
    if (
      (horizontal && !scene.gallery) ||
      (!scene.gallery && scene.height > stage.clientHeight + 1)
    )
      return;
    const delta = horizontal ? event.deltaX : event.deltaY;
    if (!delta) return;
    event.preventDefault();
    if (event.timeStamp - lastWheel > 150 || delta * accumulated < 0) {
      accumulated = 0;
      stepped = false;
    }
    lastWheel = event.timeStamp;
    accumulated += delta * (event.deltaMode ? 32 : 1);
    if (stepped || Math.abs(accumulated) < 28) return;
    stepped = true;
    step(Math.sign(delta), horizontal);
  }

  stage.addEventListener("pointerdown", down, { signal });
  stage.addEventListener("pointermove", move, { signal });
  stage.addEventListener("pointerup", up, { signal });
  stage.addEventListener("pointercancel", up, { signal });
  stage.addEventListener("click", click, { signal });
  stage.addEventListener("keydown", key, { signal });
  stage.addEventListener("wheel", wheel, { passive: false, signal });
}
