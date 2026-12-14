"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

interface SpotlightSurfaceProps {
  children: ReactNode;
  className?: string;
}

export function SpotlightSurface({
  children,
  className = "",
}: SpotlightSurfaceProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  function handlePointerMove(e: PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  }

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      className={`spotlight-surface rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/88 transition-[border-color,background-color] duration-200 ease-out hover:border-[var(--border-strong)] ${className}`}
    >
      <div className="relative z-10">{children}</div>
    </div>
  );
}
