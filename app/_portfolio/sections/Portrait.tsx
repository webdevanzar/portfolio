"use client";

import type { ComponentPropsWithoutRef } from "react";

// getImageProps generates the blur on the server. Decode also handles a
// preloaded portrait that finished downloading before hydration.
function reveal(image: HTMLImageElement | null) {
  if (!image) return;
  image.decode().then(() => {
    image.style.removeProperty("background-image");
  }).catch(() => {
    // Keep the placeholder if the portrait cannot be displayed.
  });
}

export function Portrait(props: ComponentPropsWithoutRef<"img">) {
  // eslint-disable-next-line @next/next/no-img-element -- Server-generated getImageProps for a precompressed, preloaded WebP.
  return <img {...props} alt="" ref={reveal} />;
}
