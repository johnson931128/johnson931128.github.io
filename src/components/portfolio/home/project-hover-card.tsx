"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./portfolio.module.css";

const previewDelay = 130;
const closeDelay = 170;

export default function ProjectHoverCard({ id, children }: { id: string; children: ReactNode }) {
  const previewed = useRef(false);
  const dismissed = useRef(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function cancelPending() {
    window.clearTimeout(timer.current);
    timer.current = undefined;
  }

  return (
    <article id={id} className={styles.projectRow}
      onPointerEnter={cancelPending}
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse" || dismissed.current || timer.current !== undefined) return;
        const details = event.currentTarget.querySelector("details");
        if (!details || details.open) return;
        // Wait for actual movement so expanding a neighboring card cannot trigger a preview.
        timer.current = window.setTimeout(() => {
          timer.current = undefined;
          previewed.current = true;
          details.open = true;
        }, previewDelay);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== "mouse") return;
        cancelPending();
        dismissed.current = false;
        const details = event.currentTarget.querySelector("details");
        if (!details?.open || !previewed.current) return;
        timer.current = window.setTimeout(() => {
          timer.current = undefined;
          previewed.current = false;
          details.open = false;
        }, closeDelay);
      }}
      onClick={(event) => {
        const summary = (event.target as Element).closest("summary");
        if (!(summary?.parentElement instanceof HTMLDetailsElement)) return;
        cancelPending();
        previewed.current = false;
        dismissed.current = summary.parentElement.open;
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        const details = event.currentTarget.querySelector("details");
        if (!details?.open && timer.current === undefined) return;
        cancelPending();
        dismissed.current = event.currentTarget.matches(":hover");
        previewed.current = false;
        if (details?.open) {
          event.preventDefault();
          details.open = false;
          details.querySelector("summary")?.focus({ preventScroll: true });
        }
      }}
    >
      {children}
    </article>
  );
}
