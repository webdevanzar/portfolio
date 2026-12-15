import { Icon } from "@/app/_components/Icon";
import type { ReactNode } from "react";

export function Gallery({
  title,
  count,
  description,
  children,
}: {
  title: string;
  count: number;
  description?: string;
  children: ReactNode;
}) {
  return (
    <>
      <div className="gallery-heading">
        <h2>{title}</h2>
        {description && <p className="desktop-only">{description}</p>}
        <button
          type="button"
          className="mono mobile-only"
          aria-label={`Next slide in ${title}`}
          data-gallery-next
        >
          <span aria-live="polite">01 / {String(count).padStart(2, "0")}</span>
          <Icon name="arrow" size={14} />
        </button>
      </div>
      <div className="track" role="group" aria-label={title}>
        {children}
      </div>
    </>
  );
}
