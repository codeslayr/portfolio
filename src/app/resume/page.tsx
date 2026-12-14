"use client";

import Link from "next/link";
import { ArrowLeft, Printer } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function ResumePage() {
  const { profile, education, experience, projects, skillGroups } =
    portfolioData;

  return (
    <div className="min-h-dvh bg-[var(--bg-canvas)] text-[var(--text-primary)] print:bg-white print:text-black">
      <div className="mx-auto flex max-w-[840px] items-center justify-between border-b border-[var(--border-subtle)] px-6 py-4 print:hidden">
        <Link
          href="/"
          className="inline-flex min-h-12 items-center gap-2 text-[length:var(--text-sm)] font-medium text-[var(--text-muted)] transition-[color] duration-150 ease-out hover:text-[var(--text-primary)]"
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          <span>Back to portfolio</span>
        </Link>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-lg bg-[var(--text-primary)] px-4 py-2 text-[length:var(--text-sm)] font-medium text-[var(--bg-canvas)] transition-[transform,opacity] duration-150 ease-out hover:opacity-90 active:scale-[0.98]"
        >
          <Printer aria-hidden="true" className="h-4 w-4" />
          <span>Print or save PDF</span>
        </button>
      </div>

      <main
        id="main-content"
        className="mx-auto max-w-[840px] space-y-8 px-6 py-12 print:max-w-none print:space-y-5 print:px-0 print:py-0"
      >
        <header className="border-b border-[var(--border-subtle)] pb-6 print:border-neutral-300 print:pb-4">
          <h1 className="text-[clamp(1.75rem,3vw,2.25rem)] font-semibold tracking-[-0.025em]">
            {profile.name}
          </h1>
          <p className="mt-2 text-[length:var(--text-sm)] text-[var(--text-muted)] print:text-neutral-700">
            {profile.location} · {profile.email} · {profile.phone} ·{" "}
            {profile.socials
              .filter((s) => s.platform !== "email")
              .map((s) => s.href.replace(/^https?:\/\/(www\.)?/, ""))
              .join(" · ")}
          </p>
        </header>

        <section className="space-y-3">
          <h2 className="text-[length:var(--text-body)] font-semibold">
            Education
          </h2>
          <div className="space-y-3">
            {education.map((edu) => (
              <div
                key={edu.id}
                className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline"
              >
                <div>
                  <p className="text-[length:var(--text-sm)] font-medium">
                    {edu.institution} · {edu.degree}
                    {edu.detail ? ` (${edu.detail})` : ""}
                  </p>
                </div>
                <p className="tabular-nums text-[length:var(--text-sm)] text-[var(--text-muted)] print:text-neutral-600">
                  {edu.location} · {edu.graduationDate}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-[length:var(--text-body)] font-semibold">
            Experience
          </h2>
          <div className="space-y-5">
            {experience.map((job) => (
              <div key={job.id} className="space-y-2">
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <h3 className="text-[length:var(--text-sm)] font-semibold">
                    {job.role} · {job.company}
                  </h3>
                  <p className="tabular-nums text-[length:var(--text-sm)] text-[var(--text-muted)] print:text-neutral-600">
                    {job.location} · {job.period}
                  </p>
                </div>
                <ul
                  role="list"
                  className="list-disc space-y-1.5 pl-5 text-[length:var(--text-sm)] text-[var(--text-muted)] print:text-neutral-800"
                >
                  {job.highlights.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-[length:var(--text-body)] font-semibold">
            Projects and research
          </h2>
          <div className="space-y-4">
            {projects
              .filter((p) => p.featured)
              .map((project) => (
                <div key={project.slug} className="space-y-1">
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                    <h3 className="text-[length:var(--text-sm)] font-semibold">
                      {project.title}: {project.subtitle}
                    </h3>
                    <p className="tabular-nums text-[length:var(--text-sm)] text-[var(--text-muted)] print:text-neutral-600">
                      {project.year}
                    </p>
                  </div>
                  <p className="text-[length:var(--text-sm)] text-[var(--text-muted)] print:text-neutral-700">
                    {project.techStack.join(", ")}
                  </p>
                  <p className="text-[length:var(--text-sm)] text-[var(--text-muted)] print:text-neutral-800">
                    {project.outcome}
                  </p>
                </div>
              ))}
          </div>
        </section>

        <section className="space-y-2">
          <h2 className="text-[length:var(--text-body)] font-semibold">
            Technical skills
          </h2>
          <div className="space-y-1.5 text-[length:var(--text-sm)]">
            {skillGroups.map((group) => (
              <p
                key={group.category}
                className="text-[var(--text-muted)] print:text-neutral-800"
              >
                <strong className="font-medium text-[var(--text-primary)] print:text-black">
                  {group.category}:{" "}
                </strong>
                {group.skills.join(", ")}
              </p>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
