"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Cpu, GitBranch } from "lucide-react";
import type { PortfolioData, SkillGroup } from "@/types/portfolio";
import { Section } from "@/components/primitives/Section";
import { SpotlightSurface } from "@/components/primitives/SpotlightSurface";
import { crispEase } from "@/lib/motion";

interface CapabilitiesProps {
  skillGroups: SkillGroup[];
  workflow: PortfolioData["engineeringWorkflow"];
  githubHandle: string;
}

export function Capabilities({
  skillGroups,
  workflow,
  githubHandle,
}: CapabilitiesProps) {
  return (
    <Section id="capabilities" heading="Capabilities and workflow">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
          {skillGroups.map((group) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={crispEase}
            >
              <SpotlightSurface className="h-full p-6">
                <h3 className="text-[length:var(--text-body)] font-semibold text-[var(--text-primary)]">
                  {group.category}
                </h3>
                <p className="mt-3 text-[length:var(--text-body)] leading-[1.65] text-[var(--text-muted)]">
                  {group.skills.join(" · ")}
                </p>
              </SpotlightSurface>
            </motion.div>
          ))}

          {/* Open-source GitHub engineering pulse (inspired by victoreke.com) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={crispEase}
            className="sm:col-span-2"
          >
            <SpotlightSurface className="p-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="space-y-1">
                  <h3 className="flex items-center gap-2 text-[length:var(--text-body)] font-semibold text-[var(--text-primary)]">
                    <GitBranch
                      aria-hidden="true"
                      className="h-4 w-4 text-[var(--accent)]"
                    />
                    <span>Open-source systems on GitHub</span>
                  </h3>
                  <p className="text-[length:var(--text-sm)] text-[var(--text-muted)]">
                    20+ public repositories spanning Multi-Hop GraphRAG, clinical
                    NLP benchmarks, and cross-platform apps.
                  </p>
                </div>

                <a
                  href={`https://github.com/${githubHandle}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface-elevated)] px-4 py-2 text-[length:var(--text-sm)] font-medium text-[var(--text-primary)] transition-[border-color,color,transform] duration-150 ease-out hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-[0.98]"
                >
                  <span>@{githubHandle}</span>
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </a>
              </div>
            </SpotlightSurface>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={crispEase}
          className="lg:col-span-5"
        >
          <SpotlightSurface className="h-full p-7 sm:p-8">
            <div className="flex items-center gap-2.5">
              <Cpu
                aria-hidden="true"
                className="h-5 w-5 shrink-0 text-[var(--accent)]"
              />
              <h3 className="text-[length:var(--text-body)] font-semibold text-[var(--text-primary)]">
                {workflow.heading}
              </h3>
            </div>

            <p className="mt-3 text-[length:var(--text-body)] leading-[1.65] text-[var(--text-muted)]">
              {workflow.summary}
            </p>

            <ul
              role="list"
              className="mt-7 divide-y divide-[var(--border-subtle)]"
            >
              {workflow.principles.map((principle, index) => (
                <li
                  key={principle.title}
                  className={index === 0 ? "pb-5" : "pt-5 pb-5 last:pb-0"}
                >
                  <p className="flex items-center gap-2 text-[length:var(--text-body)] font-medium text-[var(--text-primary)]">
                    <CheckCircle2
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-[var(--accent-secondary)]"
                    />
                    <span>{principle.title}</span>
                  </p>
                  <p className="mt-1.5 pl-6 text-[length:var(--text-body)] leading-[1.65] text-[var(--text-muted)]">
                    {principle.description}
                  </p>
                </li>
              ))}
            </ul>
          </SpotlightSurface>
        </motion.div>
      </div>
    </Section>
  );
}
