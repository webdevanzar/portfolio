"use client";

import { useLinkStatus } from "next/link";

export function ProjectPending() {
  const { pending } = useLinkStatus();
  return pending ? <span hidden data-project-pending /> : null;
}
