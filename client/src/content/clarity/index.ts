import type { ClarityIssue, ClaritySection } from "./types";
import january2027 from "./2027-01";

// To publish an issue, add its file and list it here. Order does not matter.
const all: ClarityIssue[] = [january2027];

// Newest first.
export const issues = [...all].sort((a, b) => b.date.localeCompare(a.date));

export const latestIssue = issues[0];

export function findIssue(slug: string) {
  return issues.find((issue) => issue.slug === slug);
}

// Reads "2027-01-01" as a calendar date, so no time zone can shift the day.
export function formatIssueDate(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function sectionTitle(section: ClaritySection) {
  return section.tipLabel ? `${section.tipLabel}: ${section.heading}` : section.heading;
}

export type { ClarityIssue, ClaritySection };
