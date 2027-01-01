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

const quietLink =
  "inline-flex min-h-11 items-center gap-2 font-medium text-primary hover:text-primary/80";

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
            <div className="mx-auto max-w-[44rem] px-6 pb-12 pt-8 md:pb-16 md:pt-10">
              <Link href="/clarity" className={quietLink} data-testid="link-clarity-home">
                <ArrowLeft aria-hidden className="h-4 w-4" />
                Clarity
              </Link>
              <h1 className="mt-6 text-balance font-serif text-4xl font-bold leading-tight tracking-tight text-charcoal md:text-5xl md:leading-[1.08]">
                {issue.subject}
              </h1>
              <p className="mt-4 text-xl leading-relaxed text-charcoal-muted">{issue.preview}</p>
              <p className="mt-6 text-charcoal-muted">
                <time dateTime={issue.date}>{formatIssueDate(issue.date)}</time>
                <span aria-hidden> · </span>A monthly letter from the Klara Project
              </p>
            </div>
          </header>

          <div className={`mx-auto max-w-[44rem] px-6 py-12 text-lg leading-[1.65] text-charcoal md:py-16 [&_p]:mb-5 [&_p]:text-pretty ${issueLinks}`}>
            {issue.sections.map((section) =>
              section.tip ? (
                <section key={section.heading} className="mt-14 border-t-2 border-primary pt-8">
                  <h2 className="mb-5 text-balance font-serif text-2xl font-semibold leading-snug text-charcoal md:text-3xl">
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
              <p className="font-semibold text-charcoal">The Klara Project</p>
              {issue.postscript && (
                <p className="!mb-0 text-charcoal-muted">{issue.postscript}</p>
              )}
            </footer>
          </div>
        </article>

        {(newer || older) && (
          <nav aria-label="More issues" className="border-t border-border">
            <div className="mx-auto flex max-w-[44rem] flex-col gap-2 px-6 py-6 sm:flex-row sm:justify-between">
              {older ? (
                <Link href={`/clarity/${older.slug}`} className={quietLink}>
                  <ArrowLeft aria-hidden className="h-4 w-4 shrink-0" />
                  {formatIssueDate(older.date)}
                </Link>
              ) : <span />}
              {newer && (
                <Link href={`/clarity/${newer.slug}`} className={quietLink}>
                  {formatIssueDate(newer.date)}
                  <ArrowRight aria-hidden className="h-4 w-4 shrink-0" />
                </Link>
              )}
            </div>
          </nav>
        )}

        <section aria-labelledby="clarity-subscribe" className="bg-primary py-14 md:py-20">
          <div className="mx-auto max-w-[44rem] px-6">
            <h2 id="clarity-subscribe" className="font-serif text-3xl font-semibold text-cream">
              Get Clarity each month
            </h2>
            <p className="mt-3 text-lg text-cream/80">
              AI news for concerned Christians, sent once a month.
            </p>
            <div className="mt-7 max-w-lg">
              <ClaritySubscribeForm id="clarity-issue-signup" tone="dark" />
              <p className="mt-3 text-sm text-cream/80">Free. Unsubscribe anytime.</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
