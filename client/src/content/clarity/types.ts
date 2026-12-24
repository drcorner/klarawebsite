import type { ReactNode } from "react";

export interface ClaritySection {
  heading: string;
  // A tip is set apart from the news stories. Its label reads before the heading.
  tipLabel?: string;
  body: ReactNode;
}

export interface ClarityIssue {
  // Web address of the issue: /clarity/<slug>
  slug: string;
  // Publication date as YYYY-MM-DD
  date: string;
  // Email subject line, used as the web headline
  subject: string;
  // Email preview line, used as the summary under the headline
  preview: string;
  sections: ClaritySection[];
  postscript?: ReactNode;
}
