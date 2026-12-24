import { Link, useRoute } from "wouter";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NotFound from "@/pages/not-found";
import ClaritySubscribeForm from "@/components/clarity/ClaritySubscribeForm";
import { usePageTitle } from "@/hooks/use-page-title";
import { findIssue, formatIssueDate, issues } from "@/content/clarity";
import type { ClarityIssue as Issue } from "@/content/clarity";

// Links inside an issue, wherever they appear in its text.
const issueLinks =
  "[&_a]:font-medium [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-primary/80";

export default function ClarityIssue() {
  const [, params] = useRoute("/clarity/:slug");
  const issue = params ? findIssue(params.slug) : undefined;
  return issue ? <IssuePage issue={issue} /> : <NotFound />;
}

function IssuePage({ issue }: { issue: Issue }) {
  usePageTitle(`${issue.subject} | Clarity | Klara Project`);
  const position = issues.indexOf(issue);
  const newer = issues[position - 1];
  const older = issues[position + 1];

  return (
    <div className="min-h-screen bg-cream">
      <Header />
      <main id="main-content">
        <article>
          <header className="border-b border-border bg-cream-dark">
            <div className="mx-auto max-w-3xl px-6 py-12 md:py-16">
              <Link href="/clarity"
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-primary hover:text-primary/80"
                data-testid="link-clarity-home">
                <ArrowLeft aria-hidden className="h-4 w-4" />
                Clarity
              </Link>
              <p className="mt-4 text-xs font-medium uppercase tracking-[0.15em] text-charcoal-muted">
                AI news for concerned Christians <span aria-hidden>·</span>{" "}
                <time dateTime={issue.date}>{formatIssueDate(issue.date)}</time>
              </p>
              <h1 className="mt-3 font-serif text-4xl font-semibold text-balance leading-tight tracking-tight text-charcoal md:text-5xl">
                {issue.subject}
              </h1>
              <p className="mt-4 text-xl leading-relaxed text-charcoal-muted">{issue.preview}</p>
              <p className="mt-6 text-sm text-charcoal-muted">
                A monthly letter from the Klara Project
              </p>
            </div>
          </header>

          <div className={`mx-auto max-w-3xl px-6 py-12 text-[1.0625rem] leading-[1.75] text-charcoal md:py-16 md:text-lg md:leading-[1.75] [&_p]:mb-5 ${issueLinks}`}>
            {issue.sections.map((section) =>
              section.tipLabel ? (
                <section key={section.heading}
                  className="mt-14 rounded-2xl bg-cream-darker/60 p-6 md:p-10 [&>p:last-child]:mb-0">
                  <p className="!mb-2 text-xs font-medium uppercase tracking-[0.15em] text-primary">
                    {section.tipLabel}
                  </p>
                  <h2 className="mb-5 font-serif text-2xl font-semibold leading-snug text-charcoal md:text-3xl">
                    {section.heading}
                  </h2>
                  {section.body}
                </section>
              ) : (
                <section key={section.heading} className="mt-12 first:mt-0">
                  <h2 className="mb-4 text-balance font-serif text-2xl font-semibold leading-snug text-charcoal md:text-3xl">
                    {section.heading}
                  </h2>
                  {section.body}
                </section>
              ),
            )}

            <footer className="mt-12">
              <p className="font-serif text-xl text-charcoal">The Klara Project</p>
              {issue.postscript && (
                <p className="!mb-0 text-charcoal-muted">{issue.postscript}</p>
              )}
            </footer>
          </div>
        </article>

        {(newer || older) && (
          <nav aria-label="More issues" className="border-t border-border">
            <div className="mx-auto flex max-w-3xl flex-col gap-4 px-6 py-8 sm:flex-row sm:justify-between">
              {older ? (
                <Link href={`/clarity/${older.slug}`}
                  className="inline-flex min-h-[44px] items-center gap-2 font-medium text-primary hover:text-primary/80">
                  <ArrowLeft aria-hidden className="h-4 w-4 shrink-0" />
                  {formatIssueDate(older.date)}
                </Link>
              ) : <span />}
              {newer && (
                <Link href={`/clarity/${newer.slug}`}
                  className="inline-flex min-h-[44px] items-center gap-2 font-medium text-primary hover:text-primary/80">
                  {formatIssueDate(newer.date)}
                  <ArrowRight aria-hidden className="h-4 w-4 shrink-0" />
                </Link>
              )}
            </div>
          </nav>
        )}

        <section aria-labelledby="clarity-subscribe" className="bg-primary py-14 md:py-20">
          <div className="mx-auto max-w-3xl px-6">
            <h2 id="clarity-subscribe" className="font-serif text-3xl font-semibold text-cream md:text-4xl">
              Get Clarity each month
            </h2>
            <p className="mt-3 text-lg text-cream/80">
              AI news for concerned Christians, sent once a month.
            </p>
            <div className="mt-7 max-w-lg">
              <ClaritySubscribeForm id="clarity-issue-signup" tone="dark" />
              <p className="mt-3 text-sm text-cream/70">Free. Unsubscribe anytime.</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
