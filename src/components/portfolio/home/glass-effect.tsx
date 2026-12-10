"use client";

import { useEffect, useRef, useState } from "react";
import { GlassLayer, type GlassOptics } from "@/components/liquid-glass/glass-layer";

// A single interactive surface at a time. Static CSS is always available.
let activeOwner: (() => void) | null = null;
const optics: GlassOptics = {
  light: .68, inner: .28, bevel: .65, rim: .8, reflection: .4,
  caustic: 0, shadow: .18, cursorLight: false,
};

export default function GlassEffect() {
  const marker = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(false);
  const [pulse, setPulse] = useState(0);

  useEffect(() => {
    const host = marker.current?.parentElement;
    if (!host) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let exitTimer: ReturnType<typeof setTimeout> | undefined;
    let hovered = false;
    let keyboardFocus = false;
    function release() {
      clearTimeout(exitTimer);
      if (activeOwner === release) activeOwner = null;
      setActive(false);
    }
    function activate() {
      if (reduced.matches || host?.matches(":disabled, [aria-disabled=true]")) return;
      clearTimeout(exitTimer);
      if (activeOwner === release) return;
      activeOwner?.();
      activeOwner = release;
      setActive(true);
    }
    function leaveSoon() {
      if (!hovered && !keyboardFocus) exitTimer = setTimeout(release, 160);
    }
    const enter = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
      hovered = true;
      activate();
    };
    const leave = () => { hovered = false; leaveSoon(); };
    const focus = () => { keyboardFocus = !!host?.matches(":focus-visible"); if (keyboardFocus) activate(); };
    const blur = () => { keyboardFocus = false; leaveSoon(); };
    host.addEventListener("pointerenter", enter);
    host.addEventListener("pointerleave", leave);
    host.addEventListener("focus", focus);
    host.addEventListener("blur", blur);
    reduced.addEventListener("change", release);
    return () => {
      clearTimeout(exitTimer);
      if (activeOwner === release) activeOwner = null;
      host.removeEventListener("pointerenter", enter);
      host.removeEventListener("pointerleave", leave);
      host.removeEventListener("focus", focus);
      host.removeEventListener("blur", blur);
      reduced.removeEventListener("change", release);
    };
  }, []);

  useEffect(() => {
    if (!active) return;
    // Mount the upstream surface first, then trigger its own spring response.
    const frame = requestAnimationFrame(() => setPulse(value => value + 1));
    const cancel = () => { activeOwner?.(); };
    window.addEventListener("scroll", cancel, { passive: true, capture: true });
    window.addEventListener("blur", cancel);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", cancel, true);
      window.removeEventListener("blur", cancel);
    };
  }, [active]);

  return <>
    {active && <GlassLayer material="tinted" pull={false} pulse={pulse} pulseHold={.08} optics={optics} />}
    <span ref={marker} hidden aria-hidden="true" />
  </>;
}
