import { Link } from "wouter";
import { ArrowRight, Check } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ClaritySubscribeForm from "@/components/clarity/ClaritySubscribeForm";
import { usePageTitle } from "@/hooks/use-page-title";
import {
  formatIssueDate,
  issues,
  latestIssue,
  sectionTitle,
} from "@/content/clarity";

const SIGNUP_ID = "clarity-signup";

const eachMonth = [
  "A few stories on AI and the church",
  "A link to the source for every story",
  "Klara's take, when a story raises a question",
  "One Clarity Tip you can try",
];

function goToSignup() {
  const target =
    document.getElementById(`${SIGNUP_ID}-email`) ?? document.getElementById(SIGNUP_ID);
  if (!target) return;
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "center" });
  target.focus({ preventScroll: true });
}

export default function Clarity() {
  usePageTitle("Clarity | AI news for concerned Christians | Klara Project");
  const earlier = issues.slice(1);

  return (
    <div className="min-h-screen bg-cream">
      <Header />
      <main id="main-content">
        <section className="relative overflow-hidden border-b border-border bg-cream-dark">
          <span aria-hidden
            className="pointer-events-none absolute -bottom-[0.26em] right-[3%] hidden select-none font-serif text-[44rem] font-semibold leading-none text-charcoal/[0.07] xl:block">
            C
          </span>
          <div className="relative mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-24">
            <div className="max-w-2xl">
              <p className="text-xs font-medium uppercase tracking-[0.15em] text-primary">
                A monthly letter from the Klara Project
              </p>
              <h1 className="mt-4 font-serif text-7xl font-semibold tracking-tight text-charcoal md:text-8xl">
                Clarity
              </h1>
              <p className="mt-4 font-serif text-2xl text-charcoal md:text-3xl">
                AI news for concerned Christians
              </p>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-charcoal-muted">
                Once a month, we send a short letter with the month's AI news for churches, a
                link to every source and one tip you can use.
              </p>
              <div className="mt-8 max-w-lg">
                <ClaritySubscribeForm id={SIGNUP_ID} />
                <p className="mt-3 text-sm text-charcoal-muted">
                  Free. Once a month. Unsubscribe anytime. See our{" "}
                  <Link href="/privacy-policy" className="underline underline-offset-2 hover:text-primary">
                    Privacy Policy
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="latest-issue" className="py-14 md:py-20">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <h2 id="latest-issue" className="font-serif text-3xl font-semibold text-charcoal">
              Read the latest issue
            </h2>

            <div className="mt-8 grid gap-12 lg:grid-cols-2 lg:gap-20">
              <div>
                <IssueCard />
                <p className="mt-5 text-charcoal-muted" data-testid="text-clarity-support">
                  Clarity is free. If you'd like to help us keep it that way,{" "}
                  <Link href="/donate" className="font-medium text-primary underline underline-offset-2 hover:text-primary/80">
                    support the Klara Project
                  </Link>
                  .
                </p>
              </div>

              <div className="lg:self-center">
                <p className="text-xl leading-relaxed text-charcoal">
                  Each month we read the news on AI and faith and send you:
                </p>
                <ul className="mt-6 space-y-3">
                  {eachMonth.map((item) => (
                    <li key={item} className="flex gap-3 text-lg text-charcoal">
                      <Check aria-hidden className="mt-1.5 h-4 w-4 shrink-0 text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
                <button type="button" onClick={goToSignup}
                  className="group mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-primary px-7 text-base font-semibold text-cream transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  data-testid="button-clarity-subscribe-free">
                  Subscribe free
                  <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {earlier.length > 0 && (
          <section aria-labelledby="all-issues" className="border-t border-border bg-cream-dark py-14 md:py-20">
            <div className="mx-auto max-w-7xl px-6 md:px-10">
              <h2 id="all-issues" className="font-serif text-3xl font-semibold text-charcoal">
                Earlier issues
              </h2>
              <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {earlier.map((issue) => (
                  <li key={issue.slug}>
                    <Link href={`/clarity/${issue.slug}`}
                      className="group flex h-full flex-col rounded-2xl border border-charcoal/10 bg-card p-6 transition-shadow hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                      data-testid={`link-clarity-issue-${issue.slug}`}>
                      <span className="text-xs font-medium uppercase tracking-[0.12em] text-charcoal-muted">
                        {formatIssueDate(issue.date)}
                      </span>
                      <span className="mt-3 font-serif text-xl font-semibold leading-snug text-charcoal group-hover:text-primary">
                        {issue.subject}
                      </span>
                      <span className="mt-2 text-charcoal-muted">{issue.preview}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}

function IssueCard() {
  const issue = latestIssue;
  return (
    <Link href={`/clarity/${issue.slug}`}
      className="group block rounded-2xl border border-primary/20 bg-card p-6 shadow-sm transition-shadow hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 md:p-8"
      data-testid="link-clarity-latest-issue">
      <p className="text-xs font-medium uppercase tracking-[0.12em] text-charcoal-muted">
        Clarity <span aria-hidden>·</span> {formatIssueDate(issue.date)}
      </p>
      <h3 className="mt-3 font-serif text-3xl font-semibold leading-tight text-balance text-charcoal group-hover:text-primary">
        {issue.subject}
      </h3>
      <p className="mt-3 text-lg text-charcoal-muted">{issue.preview}</p>

      <p className="mt-7 text-xs font-medium uppercase tracking-[0.12em] text-charcoal-muted">
        In this issue
      </p>
      <ul className="mt-2 divide-y divide-charcoal/10 border-y border-charcoal/10">
        {issue.sections.map((section) => (
          <li key={section.heading} className="py-3 text-charcoal">
            {sectionTitle(section)}
          </li>
        ))}
      </ul>

      <span className="mt-6 inline-flex items-center gap-2 font-semibold text-primary">
        Read the full issue
        <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
