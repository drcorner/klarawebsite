import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { Check, Copy } from "lucide-react";

// A link that leaves the site. Used for sources and help pages inside an issue.
export function Out({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

// Klara's short comment on a story.
export function KlarasTake({ children }: { children: ReactNode }) {
  return (
    <aside className="my-6 border-l-[3px] border-gold pl-5 text-charcoal">
      <p className="!mb-0">
        <strong className="font-semibold">Klara's take:</strong> {children}
      </p>
    </aside>
  );
}

// Text the reader is meant to copy, such as a prompt.
export function CopyBlock({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      // Copying can be blocked by the browser. The text stays selectable.
    }
  }

  return (
    <div className="my-6 rounded-xl border border-charcoal/10 bg-card">
      <blockquote className="px-5 pt-5 font-serif text-[1.0625rem] leading-relaxed text-charcoal">
        {text}
      </blockquote>
      <div className="flex justify-end px-3 pb-3 pt-2">
        <button
          type="button"
          onClick={copy}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-sm font-medium text-primary transition-colors hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {copied ? <Check aria-hidden className="h-4 w-4" /> : <Copy aria-hidden className="h-4 w-4" />}
          <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
    </div>
  );
}
