"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Moon, Sun } from "lucide-react";

interface NavItem {
  label: string;
  href: string;
}

interface HeaderNavProps {
  wordmark: string;
  items: NavItem[];
  resumeUrl: string;
}

export function HeaderNav({ wordmark, items, resumeUrl }: HeaderNavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("");
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const current = document.documentElement.dataset.theme;
    if (current === "light" || current === "dark") {
      setTheme(current);
    }
  }, []);

  useEffect(() => {
    const node = sentinelRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setScrolled(!entry.isIntersecting);
      },
      { threshold: 0 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const sectionIds = items
      .map((item) => item.href.replace(/^#/, ""))
      .filter(Boolean);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch {
      // storage blocked
    }
  }

  return (
    <>
      <div
        ref={sentinelRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-3 w-px"
      />

      <div
        aria-hidden="true"
        className="scroll-progress-bar fixed top-0 left-0 z-50 h-[2px] w-full bg-[var(--accent)]"
      />

      <header
        className={`sticky top-0 z-40 w-full transition-[background-color,border-color] duration-200 ease-out ${
          scrolled
            ? "border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/88 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <a
          href="#hero-heading"
          className="visually-hidden focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[var(--text-primary)] focus:px-4 focus:py-2.5 focus:text-[length:var(--text-sm)] focus:font-semibold focus:text-[var(--bg-canvas)]"
        >
          Skip to main content
        </a>

        <div className="mx-auto flex max-w-[1080px] items-center justify-between gap-3 px-6 py-3 md:px-12">
          <a
            href="#"
            onClick={() => setActiveHref("")}
            className="inline-flex min-h-12 items-center text-[1.125rem] font-semibold tracking-[-0.02em] text-[var(--text-primary)] transition-[color] duration-150 ease-out hover:text-[var(--accent)]"
          >
            {wordmark}
          </a>

          <div className="flex items-center gap-1 sm:gap-3">
            <nav aria-label="Primary" className="flex items-center">
              <ul role="list" className="flex items-center gap-0.5 sm:gap-1.5">
                {items.map((item) => {
                  const isActive = activeHref === item.href;
                  return (
                    <li
                      key={item.href}
                      className={
                        item.href === "#education"
                          ? "hidden lg:block"
                          : item.href === "#capabilities"
                            ? "hidden sm:block"
                            : "block"
                      }
                    >
                      <a
                        href={item.href}
                        aria-current={isActive ? "location" : undefined}
                        className={`relative inline-flex min-h-12 items-center rounded-lg px-3 py-2 text-[0.9375rem] transition-[color] duration-150 ease-out ${
                          isActive
                            ? "font-medium text-[var(--text-primary)]"
                            : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="nav-active-pill"
                            aria-hidden="true"
                            className="absolute inset-0 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)]"
                            transition={{
                              type: "spring",
                              stiffness: 380,
                              damping: 32,
                            }}
                          />
                        )}
                        <span className="relative z-10">{item.label}</span>
                      </a>
                    </li>
                  );
                })}
                <li>
                  <a
                    href={resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center gap-1 px-2.5 py-2 text-[0.9375rem] font-medium text-[var(--text-primary)] transition-[color] duration-150 ease-out hover:text-[var(--accent)]"
                  >
                    <span>Resume</span>
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </a>
                </li>
              </ul>
            </nav>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === "dark"
                  ? "Switch to light color theme"
                  : "Switch to dark color theme"
              }
              className="inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)] transition-[color,border-color,transform] duration-150 ease-out hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] active:scale-[0.96]"
            >
              {theme === "dark" ? (
                <Sun aria-hidden="true" className="h-4 w-4" />
              ) : (
                <Moon aria-hidden="true" className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
