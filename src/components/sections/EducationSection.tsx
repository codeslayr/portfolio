"use client";

import { motion } from "framer-motion";
import type { Education } from "@/types/portfolio";
import { Section } from "@/components/primitives/Section";
import { SpotlightSurface } from "@/components/primitives/SpotlightSurface";
import { crispEase } from "@/lib/motion";

interface EducationSectionProps {
  education: Education[];
}

export function EducationSection({ education }: EducationSectionProps) {
  return (
    <Section id="education" heading="Education">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {education.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={crispEase}
          >
            <SpotlightSurface className="flex h-full flex-col justify-between gap-6 p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <span
                  aria-hidden="true"
                  className="inline-flex h-11 items-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface-elevated)] px-3.5 text-[length:var(--text-sm)] font-semibold text-[var(--accent)]"
                >
                  {item.monogram}
                </span>
                <div className="text-right">
                  <p className="tabular-nums text-[length:var(--text-sm)] font-medium text-[var(--text-primary)]">
                    {item.graduationDate}
                  </p>
                  <p className="text-[length:var(--text-sm)] text-[var(--text-muted)]">
                    {item.location}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-[length:var(--text-body)] font-semibold text-[var(--text-primary)]">
                  {item.degree}
                </h3>
                <p className="mt-1.5 text-[length:var(--text-body)] text-[var(--text-muted)]">
                  {item.institution}
                  {item.detail ? (
                    <span className="tabular-nums font-medium text-[var(--accent-secondary)]">
                      {" "}
                      · {item.detail}
                    </span>
                  ) : null}
                </p>
              </div>
            </SpotlightSurface>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
