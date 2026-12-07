"use client";

import { useRef, type ReactNode } from "react";
import { BookOpen, ChevronDown } from "lucide-react";
import styles from "./portfolio.module.css";

export default function SubjectDisclosure({ title, children }: { title: string; children: ReactNode }) {
  const details = useRef<HTMLDetailsElement>(null);
  const pinned = useRef(false);

  return (
    <details ref={details} className={styles.subject}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse" && window.matchMedia("(hover: hover)").matches) {
          event.currentTarget.open = true;
        }
      }}
      onPointerLeave={(event) => {
        if (!pinned.current && !event.currentTarget.querySelector("a:focus")) event.currentTarget.open = false;
      }}
      onBlur={(event) => {
        if (!pinned.current && !event.currentTarget.contains(event.relatedTarget) && !event.currentTarget.matches(":hover")) {
          event.currentTarget.open = false;
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && event.currentTarget.open) {
          event.currentTarget.open = false;
          pinned.current = false;
          event.currentTarget.querySelector("summary")?.focus();
        }
      }}>
      <summary onClick={(event) => {
        if (!details.current) return;
        event.preventDefault();
        pinned.current = !pinned.current;
        details.current.open = pinned.current;
      }}>
        <BookOpen size={18} aria-hidden />{title}<ChevronDown size={16} aria-hidden />
      </summary>
      <div className={styles.chapters}>{children}</div>
    </details>
  );
}
