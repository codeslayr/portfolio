import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import type { Profile, WorkbenchScenario } from "@/types/portfolio";
import { CopyEmailButton } from "@/components/primitives/CopyEmailButton";
import { SystemWorkbench } from "@/components/primitives/SystemWorkbench";

interface HeroProps {
  profile: Profile;
  workbenchScenarios: WorkbenchScenario[];
}

export function Hero({ profile, workbenchScenarios }: HeroProps) {
  const externalSocials = profile.socials.filter((s) => s.platform !== "email");

  return (
    <section className="relative pt-14 pb-24 md:pt-24 md:pb-32">
      <div className="mx-auto max-w-[1080px] px-6 md:px-12">
        <h1
          id="hero-heading"
          tabIndex={-1}
          className="hero-reveal-1 max-w-[19ch] text-[clamp(2.5rem,5.8vw,4.85rem)] leading-[1.02] font-medium tracking-[-0.035em] text-[var(--text-primary)] focus:outline-none"
        >
          {profile.headline}
        </h1>

        <p className="hero-reveal-1 mt-6 max-w-[58ch] text-[length:var(--text-body)] leading-[1.65] text-[var(--text-muted)]">
          {profile.supportingCopy}
        </p>

        <div className="hero-reveal-2 mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a
            href="#work"
            className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-[var(--text-primary)] px-6 py-3 text-[length:var(--text-body)] font-medium text-[var(--bg-canvas)] transition-[transform,opacity] duration-150 ease-out hover:opacity-90 active:scale-[0.98]"
          >
            <span>View selected work</span>
            <ArrowDownRight aria-hidden="true" className="h-4 w-4" />
          </a>

          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center gap-1.5 px-2 text-[length:var(--text-body)] font-medium text-[var(--text-primary)] underline decoration-[var(--border-strong)] decoration-1 underline-offset-6 transition-[color,text-decoration-color,transform] duration-150 ease-out hover:text-[var(--accent)] hover:decoration-[var(--accent)] active:scale-[0.98]"
          >
            <span>Resume (PDF)</span>
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </a>

          <CopyEmailButton email={profile.email} />

          {externalSocials.map((social) => (
            <a
              key={social.platform}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-1 px-2 text-[length:var(--text-body)] text-[var(--text-muted)] underline decoration-[var(--border-subtle)] decoration-1 underline-offset-6 transition-[color,text-decoration-color] duration-150 ease-out hover:text-[var(--text-primary)] hover:decoration-[var(--text-primary)]"
            >
              <span>{social.label}</span>
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
          ))}
        </div>

        <div className="hero-reveal-3">
          <SystemWorkbench scenarios={workbenchScenarios} />
        </div>
      </div>
    </section>
  );
}
