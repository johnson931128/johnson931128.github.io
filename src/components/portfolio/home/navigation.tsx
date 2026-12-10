"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, FileText } from "lucide-react";
import type { PortfolioLink, PortfolioSection, PortfolioSectionId } from "@/data/portfolio";
import GlassEffect from "./glass-effect";
import styles from "./portfolio.module.css";

type Props = { name: string; sections: readonly PortfolioSection[]; cv?: PortfolioLink };

export default function Navigation({ name, sections, cv }: Props) {
  const [active, setActive] = useState<PortfolioSectionId>("about");
  const menu = useRef<HTMLDetailsElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const targets = sections.map(({ id }) => document.getElementById(id));
    let frame = 0;
    function update() {
      frame = 0;
      const edge = (header.current?.offsetHeight ?? 64) + 32;
      let current = sections[0].id;
      if (window.scrollY > 8) {
        targets.forEach((target, index) => {
          if (target && target.getBoundingClientRect().top <= edge) current = sections[index].id;
        });
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
          current = sections[sections.length - 1].id;
        }
      }
      setActive(current);
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    function closeOutside(event: PointerEvent) {
      if (menu.current?.open && !menu.current.contains(event.target as Node)) menu.current.open = false;
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape" && menu.current?.open) {
        menu.current.open = false;
        menu.current.querySelector("summary")?.focus();
      }
    }
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", escape);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", escape);
    };
  }, [sections]);

  const links = sections.map(({ id, label }) => (
    <li key={id}>
      <a href={`#${id}`} aria-current={id === active ? "location" : undefined}
        onClick={() => {
          if (menu.current?.open) {
            menu.current.open = false;
            document.getElementById(id)?.focus({ preventScroll: true });
          }
        }}>{label}</a>
    </li>
  ));

  return (
    <header ref={header} className={styles.header}>
      <div className={styles.headerInner}>
        <a href="#about" className={styles.wordmark}>
          <span className={styles.monogram} aria-hidden="true">JF</span>{name}
        </a>
        <nav aria-label="Primary navigation" className={styles.nav}>
          <ul className={styles.desktopNav}>{links}</ul>
          <details ref={menu} className={styles.menu}>
            <summary data-glass-host="" data-portfolio-glass=""><GlassEffect />Menu <ChevronDown size={15} aria-hidden /></summary>
            <ul>{links}</ul>
          </details>
          {cv && <a href={cv.href} className={styles.cv} data-glass-host="" data-portfolio-glass=""><GlassEffect /><FileText size={15} aria-hidden />CV</a>}
        </nav>
      </div>
    </header>
  );
}
