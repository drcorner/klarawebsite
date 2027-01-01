import { Link } from "wouter";
import { ArrowRight, Check } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import ClaritySubscribeForm from "@/components/clarity/ClaritySubscribeForm";
import { usePageTitle } from "@/hooks/use-page-title";
import { formatIssueDate, issues, latestIssue } from "@/content/clarity";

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
  const issue = latestIssue;
  const earlier = issues.slice(1);

  return (
    <div className="min-h-screen bg-cream">
      <Header />
      <main id="main-content">
        <section className="border-b border-border bg-cream-dark py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <div className="max-w-2xl">
              <h1 className="font-serif text-4xl font-bold tracking-tight text-charcoal md:text-5xl">
                Clarity
              </h1>
              <p className="mt-4 text-xl text-charcoal md:text-2xl">
                AI news for concerned Christians
              </p>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-charcoal-muted">
                A monthly letter from the Klara Project. Each issue has the month's AI news
                for churches, a link to every source and one tip you can use.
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
                <article className="rounded-xl border border-border bg-card p-6 shadow-sm md:p-8">
                  <p className="text-sm text-charcoal-muted">
                    <time dateTime={issue.date}>{formatIssueDate(issue.date)}</time>
                  </p>
                  <h3 className="mt-2 text-balance font-serif text-2xl font-semibold leading-tight text-charcoal md:text-3xl">
                    {issue.subject}
                  </h3>
                  <p className="mt-3 text-lg text-charcoal-muted">{issue.preview}</p>

                  <h4 className="mt-7 text-sm font-semibold text-charcoal">In this issue</h4>
                  <ul className="mt-3 divide-y divide-charcoal/10 border-y border-charcoal/10">
                    {issue.sections.map((section) => (
                      <li key={section.heading} className="py-3 text-charcoal">
                        {section.heading}
                      </li>
                    ))}
                  </ul>

                  <Button asChild variant="outline"
                    className="group mt-6 min-h-11 rounded-full border-primary px-6 font-semibold text-primary">
                    <Link href={`/clarity/${issue.slug}`} data-testid="link-clarity-latest-issue">
                      Read the full issue
                      <ArrowRight aria-hidden className="transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
                </article>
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
                <Button type="button" size="lg" onClick={goToSignup}
                  className="group mt-8 rounded-full font-semibold text-cream"
                  data-testid="button-clarity-subscribe-free">
                  Subscribe free
                  <ArrowRight aria-hidden className="transition-transform group-hover:translate-x-1" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {earlier.length > 0 && (
          <section aria-labelledby="earlier-issues" className="border-t border-border bg-cream-dark py-14 md:py-20">
            <div className="mx-auto max-w-7xl px-6 md:px-10">
              <h2 id="earlier-issues" className="font-serif text-3xl font-semibold text-charcoal">
                Earlier issues
              </h2>
              <ul className="mt-8 border-t border-charcoal/20">
                {earlier.map((past) => (
                  <li key={past.slug}
                    className="grid gap-2 border-b border-charcoal/20 py-6 md:grid-cols-[12rem_1fr] md:gap-8">
                    <p className="text-charcoal-muted md:pt-1">
                      <time dateTime={past.date}>{formatIssueDate(past.date)}</time>
                    </p>
                    <div>
                      <h3 className="font-serif text-2xl font-semibold leading-snug">
                        <Link href={`/clarity/${past.slug}`}
                          className="rounded-sm text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-cream-dark"
                          data-testid={`link-clarity-issue-${past.slug}`}>
                          {past.subject}
                        </Link>
                      </h3>
                      <p className="mt-2 max-w-2xl text-lg text-charcoal-muted">{past.preview}</p>
                    </div>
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
