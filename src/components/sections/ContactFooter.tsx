import { ArrowUpRight } from "lucide-react";
import type { Profile } from "@/types/portfolio";
import { CopyEmailButton } from "@/components/primitives/CopyEmailButton";
import { SpotlightSurface } from "@/components/primitives/SpotlightSurface";

interface ContactFooterProps {
  profile: Profile;
}

export function ContactFooter({ profile }: ContactFooterProps) {
  const externalSocials = profile.socials.filter((s) => s.platform !== "email");
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-subtle)] py-20 md:py-28">
      <div className="mx-auto max-w-[1080px] px-6 md:px-12">
        <SpotlightSurface className="p-8 sm:p-10 md:p-12">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <h2 className="text-[length:var(--text-heading)] leading-[1.2] font-medium tracking-[-0.025em] text-[var(--text-primary)]">
                Let&apos;s build reliable software
              </h2>
              <p className="mt-4 max-w-[54ch] text-[length:var(--text-body)] leading-[1.65] text-[var(--text-muted)]">
                Based in {profile.location}. Open to software engineering roles
                across AI systems, backend architecture, and full-stack product
                teams.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 md:col-span-5 md:justify-end">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-[var(--text-primary)] px-6 py-3 text-[length:var(--text-body)] font-medium text-[var(--bg-canvas)] transition-[transform,opacity] duration-150 ease-out hover:opacity-90 active:scale-[0.98]"
              >
                <span>Send an email</span>
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>

              <CopyEmailButton email={profile.email} />
            </div>
          </div>
        </SpotlightSurface>

        <div className="mt-12 flex flex-col justify-between gap-6 pt-4 sm:flex-row sm:items-center">
          <p className="tabular-nums text-[length:var(--text-sm)] text-[var(--text-muted)]">
            © {currentYear} {profile.name} · {profile.location}
          </p>

          <ul role="list" className="flex flex-wrap items-center gap-6">
            {externalSocials.map((social) => (
              <li key={social.platform}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center gap-1 text-[length:var(--text-sm)] text-[var(--text-muted)] transition-[color] duration-150 ease-out hover:text-[var(--text-primary)]"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                </a>
              </li>
            ))}
            <li>
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-1 text-[length:var(--text-sm)] text-[var(--text-muted)] transition-[color] duration-150 ease-out hover:text-[var(--text-primary)]"
              >
                <span>Resume (PDF)</span>
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
