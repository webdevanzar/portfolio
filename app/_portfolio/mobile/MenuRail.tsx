import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";
import { createMenuMotion } from "./menuMotion";

type Drag = {
  id: number;
  x: number;
  y: number;
  axis?: "x" | "y";
  motion: ReturnType<typeof createMenuMotion>;
};

export function MenuRail({
  horizontal = false,
  children,
}: {
  horizontal?: boolean;
  children: ReactNode;
}) {
  const drag = useRef<Drag | null>(null);

  useEffect(() => () => drag.current?.motion.release(), []);

  function start(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    drag.current?.motion.release();
    const { currentTarget, clientX, clientY } = event;
    const motion = createMenuMotion(currentTarget, horizontal);
    drag.current = { id: event.pointerId, x: clientX, y: clientY, motion };
    motion.move(clientX, clientY);
  }

  function follow(event: PointerEvent<HTMLDivElement>) {
    const gesture = drag.current;
    if (!gesture || gesture.id !== event.pointerId) return;
    const dx = Math.abs(event.clientX - gesture.x);
    const dy = Math.abs(event.clientY - gesture.y);
    if (!gesture.axis && Math.max(dx, dy) > 7) {
      gesture.axis = dx > dy ? "x" : "y";
      // Capture only drags so taps retain native link handling.
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    gesture.motion.move(event.clientX, event.clientY);
  }

  function finish(event: PointerEvent<HTMLDivElement>) {
    const gesture = drag.current;
    if (!gesture || gesture.id !== event.pointerId) return;
    drag.current = null;
    gesture.motion.release();
    if (event.type !== "pointerup" || gesture.axis !== (horizontal ? "x" : "y")) return;
    // Pointer capture can end outside the menu or between two icons.
    const target = document.elementFromPoint(event.clientX, event.clientY);
    const link = target?.closest("a");
    if (link && event.currentTarget.contains(link)) link.click();
  }

  return (
    <div
      className={horizontal ? "menu-rail menu-social" : "menu-rail menu-sections"}
      onPointerDown={start}
      onPointerMove={follow}
      onPointerUp={finish}
      onPointerCancel={finish}
      onLostPointerCapture={(event) => {
        if (event.target === event.currentTarget) finish(event);
      }}
      onDragStart={(event) => event.preventDefault()}
    >
      {children}
    </div>
  );
}
