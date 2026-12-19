"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./project.module.css";

export function Preview({ title, children }: { title: string; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const desktop = matchMedia("(width >= 768px)");
    const preview = dialog.current;
    const close = () => preview?.close();
    desktop.addEventListener("change", close);
    return () => {
      desktop.removeEventListener("change", close);
      close();
    };
  }, []);

  return (
    <>
      <button
        className={`desktop-only ${styles.zoom}`}
        aria-label={`Enlarge ${title} preview`}
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M14 4h6v6M20 4l-7 7M10 20H4v-6m0 6 7-7" />
        </svg>
      </button>
      <dialog
        ref={dialog}
        className={styles.preview}
        aria-label={title}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        {children}
        <button aria-label="Close preview" onClick={() => dialog.current?.close()}>×</button>
      </dialog>
    </>
  );
}
