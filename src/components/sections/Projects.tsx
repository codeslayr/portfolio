"use client";

import { useState, type KeyboardEvent, useRef } from "react";
import { motion } from "framer-motion";
import type { Project, ProjectCategory } from "@/types/portfolio";
import { ProjectRow } from "@/components/primitives/ProjectRow";

interface ProjectsProps {
  projects: Project[];
}

type FilterOption = "all" | ProjectCategory;

const FILTERS: { value: FilterOption; label: string }[] = [
  { value: "all", label: "All work" },
  { value: "ai-systems", label: "AI & GraphRAG" },
  { value: "research", label: "Research & ML" },
];

export function Projects({ projects }: ProjectsProps) {
  const [filter, setFilter] = useState<FilterOption>("all");
  const radioRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const visibleProjects =
    filter === "all"
      ? projects
      : projects.filter((project) => project.category === filter);

  function handleKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    const len = FILTERS.length;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      const next = (index + 1) % len;
      setFilter(FILTERS[next].value);
      radioRefs.current[next]?.focus();
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      const prev = (index - 1 + len) % len;
      setFilter(FILTERS[prev].value);
      radioRefs.current[prev]?.focus();
    }
  }

  return (
    <section
      id="work"
      className="scroll-mt-24 border-t border-[var(--border-subtle)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1080px] px-6 md:px-12">
        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end md:mb-14">
          <h2 className="text-[length:var(--text-heading)] leading-[1.2] font-medium tracking-[-0.025em] text-[var(--text-primary)]">
            Selected work
          </h2>

          <div
            role="radiogroup"
            aria-label="Filter projects by domain"
            className="inline-flex self-start rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1"
          >
            {FILTERS.map((option, index) => {
              const isChecked = filter === option.value;
              return (
                <button
                  key={option.value}
                  ref={(el) => {
                    radioRefs.current[index] = el;
                  }}
                  type="button"
                  role="radio"
                  aria-checked={isChecked}
                  tabIndex={isChecked ? 0 : -1}
                  onClick={() => setFilter(option.value)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  className={`relative min-h-11 cursor-pointer rounded-lg px-4 py-2 text-[length:var(--text-sm)] font-medium transition-[color] duration-150 ease-out ${
                    isChecked
                      ? "text-[var(--text-primary)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {isChecked && (
                    <motion.span
                      layoutId="project-filter-pill"
                      aria-hidden="true"
                      className="absolute inset-0 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface-elevated)]"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{option.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-8">
          {visibleProjects.map((project) => (
            <ProjectRow key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
