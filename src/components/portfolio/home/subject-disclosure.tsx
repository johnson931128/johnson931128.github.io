"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { BookOpen, ChevronDown } from "lucide-react";
import styles from "./portfolio.module.css";

const previewDelay = 130;
const closeDelay = 170;

export default function SubjectDisclosure({ title, children, tone }: { title: string; children: ReactNode; tone?: "blue" | "gold" | "red" | "orange" }) {
  const details = useRef<HTMLDetailsElement>(null);
  const pinned = useRef(false);
  const dismissed = useRef(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function cancelPending() {
    window.clearTimeout(timer.current);
    timer.current = undefined;
  }

  function toggle() {
    const panel = details.current;
    if (!panel) return;
    cancelPending();
    pinned.current = !pinned.current;
    dismissed.current = !pinned.current;
    panel.open = pinned.current;
  }

  return (
    <details ref={details} className={styles.subject} data-tone={tone}
      onPointerEnter={cancelPending}
      onPointerLeave={(event) => {
        if (event.pointerType !== "mouse") return;
        cancelPending();
        dismissed.current = false;
        const panel = event.currentTarget;
        if (!pinned.current && panel.open) {
          timer.current = window.setTimeout(() => {
            timer.current = undefined;
            if (!panel.querySelector("a:focus")) panel.open = false;
          }, closeDelay);
        }
      }}
      onBlur={(event) => {
        if (!pinned.current && !event.currentTarget.contains(event.relatedTarget) && !event.currentTarget.matches(":hover")) {
          cancelPending();
          event.currentTarget.open = false;
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && (event.currentTarget.open || timer.current !== undefined)) {
          event.preventDefault();
          cancelPending();
          event.currentTarget.open = false;
          pinned.current = false;
          dismissed.current = event.currentTarget.matches(":hover");
          event.currentTarget.querySelector("summary")?.focus();
        }
      }}>
      <summary onPointerMove={(event) => {
        const panel = details.current;
        // Start the preview on actual pointer movement, not when another row shifts under the cursor.
        if (event.pointerType !== "mouse" || !panel || panel.open || dismissed.current || timer.current !== undefined) return;
        timer.current = window.setTimeout(() => {
          timer.current = undefined;
          panel.open = true;
        }, previewDelay);
      }} onClick={(event) => {
        event.preventDefault();
        toggle();
      }}>
        <BookOpen size={18} aria-hidden />{title}<ChevronDown size={16} aria-hidden />
      </summary>
      <div className={styles.disclosureClip}><div className={styles.chapters}>{children}</div></div>
    </details>
  );
}
