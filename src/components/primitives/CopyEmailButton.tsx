"use client";

import { useState, useRef, useEffect } from "react";
import { Check, Copy } from "lucide-react";

interface CopyEmailButtonProps {
  email: string;
}

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex min-h-12 cursor-pointer items-center gap-2 px-2 text-[length:var(--text-body)] font-medium text-[var(--text-muted)] underline decoration-[var(--border-subtle)] decoration-1 underline-offset-6 transition-[color,transform,text-decoration-color] duration-150 ease-out hover:text-[var(--text-primary)] hover:decoration-[var(--text-primary)] active:scale-[0.98]"
      >
        {copied ? (
          <Check
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-[var(--accent)]"
          />
        ) : (
          <Copy aria-hidden="true" className="h-4 w-4 shrink-0" />
        )}
        <span>{copied ? "Email copied" : "Copy email"}</span>
      </button>
      <span className="visually-hidden" role="status" aria-live="polite">
        {copied ? `Copied ${email} to clipboard` : ""}
      </span>
    </>
  );
}
