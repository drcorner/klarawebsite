import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";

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
    <aside className="my-6 rounded-lg bg-cream-dark px-5 py-4 text-charcoal">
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
    <div className="my-6 rounded-lg border border-border bg-card p-5">
      <blockquote className="text-pretty text-charcoal">{text}</blockquote>
      <Button type="button" variant="outline" size="sm" onClick={copy}
        className="mt-4 min-h-11 border-primary/40 text-primary">
        {copied ? <Check aria-hidden /> : <Copy aria-hidden />}
        <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
      </Button>
    </div>
  );
}
