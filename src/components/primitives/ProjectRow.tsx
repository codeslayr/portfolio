"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types/portfolio";
import { SpotlightSurface } from "@/components/primitives/SpotlightSurface";
import { ProjectVisual } from "@/components/primitives/ProjectVisual";
import { crispEase } from "@/lib/motion";

interface ProjectRowProps {
  project: Project;
}

export function ProjectRow({ project }: ProjectRowProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={crispEase}
      className="group"
    >
      <SpotlightSurface className="p-6 sm:p-8 md:p-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="space-y-4">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-[length:var(--text-body)] font-semibold text-[var(--text-primary)]">
                  {project.title}
                </h3>
                <span className="tabular-nums text-[length:var(--text-sm)] text-[var(--text-muted)]">
                  {project.year}
                </span>
              </div>
              <p className="text-[length:var(--text-body)] text-[var(--text-muted)]">
                {project.subtitle}
              </p>

              <ProjectVisual variant={project.visualVariant} />
            </div>

            <div className="space-y-4">
              <p className="text-[length:var(--text-sm)] leading-[1.6] text-[var(--text-muted)]">
                {project.techStack.join(" · ")}
              </p>

              {(project.liveUrl || project.repoUrl) && (
                <div className="flex flex-wrap items-center gap-5">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Live site for ${project.title}`}
                      className="inline-flex min-h-12 items-center gap-1.5 text-[length:var(--text-sm)] font-medium text-[var(--text-primary)] underline decoration-[var(--border-strong)] underline-offset-6 transition-[color,text-decoration-color,transform] duration-150 ease-out hover:text-[var(--accent)] hover:decoration-[var(--accent)] active:scale-[0.98]"
                    >
                      <span>Live site</span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 transition-[transform] duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Source code for ${project.title}`}
                      className="inline-flex min-h-12 items-center gap-1.5 text-[length:var(--text-sm)] font-medium text-[var(--text-muted)] underline decoration-[var(--border-subtle)] underline-offset-6 transition-[color,text-decoration-color,transform] duration-150 ease-out hover:text-[var(--text-primary)] hover:decoration-[var(--text-primary)] active:scale-[0.98]"
                    >
                      <span>Source code</span>
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-8 lg:col-span-7">
            {project.metrics.length > 0 && (
              <ul
                role="list"
                className="grid grid-cols-1 gap-6 border-b border-[var(--border-subtle)] pb-7 sm:grid-cols-3"
              >
                {project.metrics.map((metric) => (
                  <li
                    key={`${project.slug}-${metric.label}`}
                    className="border-l-2 border-[var(--accent)]/60 pl-4"
                  >
                    <p className="tabular-nums text-[length:var(--text-heading)] leading-[1.15] font-medium tracking-[-0.025em] text-[var(--text-primary)]">
                      {metric.value}
                    </p>
                    <p className="mt-1.5 text-[length:var(--text-sm)] text-[var(--text-muted)]">
                      {metric.label}
                    </p>
                  </li>
                ))}
              </ul>
            )}

            <div className="max-w-[62ch] space-y-4 text-[length:var(--text-body)] leading-[1.65]">
              <p className="text-[var(--text-muted)]">
                <strong className="font-medium text-[var(--text-primary)]">
                  Problem:{" "}
                </strong>
                {project.problem}
              </p>
              <p className="text-[var(--text-muted)]">
                <strong className="font-medium text-[var(--text-primary)]">
                  Outcome:{" "}
                </strong>
                {project.outcome}
              </p>
            </div>
          </div>
        </div>
      </SpotlightSurface>
    </motion.article>
  );
}
