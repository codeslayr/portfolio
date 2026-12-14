"use client";

import { motion } from "framer-motion";
import type { Experience as ExperienceItem } from "@/types/portfolio";
import { Section } from "@/components/primitives/Section";
import { SpotlightSurface } from "@/components/primitives/SpotlightSurface";
import { crispEase } from "@/lib/motion";

interface ExperienceProps {
  experience: ExperienceItem[];
}

export function Experience({ experience }: ExperienceProps) {
  return (
    <Section id="experience" heading="Experience">
      <div className="relative space-y-8 before:absolute before:top-4 before:bottom-4 before:left-6 before:hidden before:w-px before:bg-[var(--border-strong)] md:before:block">
        {experience.map((job) => (
          <motion.article
            key={job.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={crispEase}
            className="relative md:pl-20"
          >
            {/* Connected architectural timeline node (victoreke.com Job.tsx inspiration) */}
            <div
              aria-hidden="true"
              className="absolute top-6 left-0 hidden h-12 w-12 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface-elevated)] text-[length:var(--text-sm)] font-semibold text-[var(--accent)] shadow-sm md:flex"
            >
              {job.monogram}
            </div>

            <SpotlightSurface className="p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-2 border-b border-[var(--border-subtle)] pb-5 sm:flex-row sm:items-baseline">
                <div>
                  <h3 className="text-[length:var(--text-body)] font-semibold text-[var(--text-primary)]">
                    {job.role} · {job.company}
                  </h3>
                  <p className="mt-0.5 text-[length:var(--text-sm)] text-[var(--text-muted)]">
                    {job.location}
                  </p>
                </div>
                <p className="tabular-nums text-[length:var(--text-sm)] font-medium text-[var(--accent)]">
                  {job.period}
                </p>
              </div>

              <ul
                role="list"
                className="mt-5 max-w-[65ch] space-y-3 text-[length:var(--text-body)] leading-[1.65] text-[var(--text-muted)]"
              >
                {job.highlights.map((bullet) => (
                  <li
                    key={bullet}
                    className="relative pl-5 before:absolute before:top-[0.68em] before:left-0 before:h-1.5 before:w-1.5 before:rounded-full before:bg-[var(--accent)]/75"
                  >
                    {bullet}
                  </li>
                ))}
              </ul>

              <p className="mt-6 border-t border-[var(--border-subtle)] pt-4 text-[length:var(--text-sm)] text-[var(--text-muted)]">
                {job.techUsed.join(" · ")}
              </p>
            </SpotlightSurface>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
