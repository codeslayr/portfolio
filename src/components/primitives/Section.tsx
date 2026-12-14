import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  heading: string;
  children: ReactNode;
  className?: string;
}

export function Section({ id, heading, children, className = "" }: SectionProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-24 border-t border-[var(--border-subtle)] py-20 md:py-28 ${className}`}
    >
      <div className="mx-auto max-w-[1080px] px-6 md:px-12">
        <h2 className="mb-12 text-[length:var(--text-heading)] leading-[1.2] font-medium tracking-[-0.025em] text-[var(--text-primary)] md:mb-14">
          {heading}
        </h2>
        {children}
      </div>
    </section>
  );
}
