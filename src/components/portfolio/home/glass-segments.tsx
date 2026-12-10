"use client";

import { type KeyboardEvent } from "react";
import { GlassLens } from "@/components/liquid-glass/glass-lens";
import styles from "./portfolio.module.css";

type Option = { value: string; label: string };
export default function GlassSegments({ label, value, options, onChange, compact = false }: {
  label: string; value: string; options: readonly Option[];
  onChange: (value: string) => void; compact?: boolean;
}) {
  function move(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = options.length - 1;
    const next = event.key === "ArrowRight" || event.key === "ArrowDown" ? (index + 1) % options.length :
      event.key === "ArrowLeft" || event.key === "ArrowUp" ? (index + last) % options.length :
      event.key === "Home" ? 0 : event.key === "End" ? last : -1;
    if (next < 0) return;
    event.preventDefault();
    onChange(options[next].value);
    event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role="radio"]')[next]?.focus();
  }
  return <div className={styles.glassSegments + (compact ? " " + styles.glassSegmentsCompact : "")} role="radiogroup" aria-label={label} data-glass-host="">
    <GlassLens value={value} orientation="horizontal" />
    {options.map((option,index) => <button key={option.value} type="button" role="radio" aria-checked={option.value===value}
      tabIndex={option.value===value?0:-1} onKeyDown={event=>move(event,index)} onClick={()=>onChange(option.value)}>
      {option.value===value && <span data-glass-highlight="" aria-hidden="true" className={styles.glassSegmentHighlight}/>}
      <span className={styles.glassSegmentLabel}>{option.label}</span>
    </button>)}
  </div>;
}
