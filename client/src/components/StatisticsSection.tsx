interface Source {
  name: string;
  detail: string;
  href: string;
}

const stats: { value: string; label: string; sources: Source[] }[] = [
  {
    value: "Around 2030",
    label:
      "When the leaders of OpenAI, Anthropic, and Google DeepMind have said AI may match human abilities. Some have said it could come sooner.",
    sources: [
      {
        name: "OpenAI",
        detail: "Bloomberg, January 2025",
        href: "https://www.bloomberg.com/features/2025-sam-altman-interview/",
      },
      {
        name: "Anthropic",
        detail: "company statement, February 2025",
        href: "https://www.anthropic.com/news/paris-ai-summit",
      },
      {
        name: "Google DeepMind",
        detail: "Axios, May 2026",
        href: "https://www.axios.com/2026/05/26/deepmind-ceo-demis-hassabis",
      },
    ],
  },
  {
    value: "92 million",
    label:
      "Jobs the World Economic Forum projects will be displaced by 2030, as technology, the economy, and populations change. It projects 170 million new jobs.",
    sources: [
      {
        name: "World Economic Forum",
        detail: "Future of Jobs Report, January 2025",
        href: "https://reports.weforum.org/docs/WEF_Future_of_Jobs_Report_2025.pdf",
      },
    ],
  },
  {
    value: "Over 1 billion",
    label: "People who use the AI chatbot ChatGPT each week, according to its maker, OpenAI",
    sources: [
      {
        name: "OpenAI",
        detail: "August 2026",
        href: "https://openai.com/index/expanding-access-to-ai-with-chatgpt-ads/",
      },
    ],
  },
];

function Sources({ sources }: { sources: Source[] }) {
  return (
    <p className="mt-3 text-base leading-relaxed text-cream/75">
      {sources.length > 1 ? "Sources: " : "Source: "}
      {sources.map((source, i) => (
        <span key={source.href}>
          {i > 0 && "; "}
          <a
            href={source.href}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-cream/40 underline-offset-4 hover:text-cream hover:decoration-cream"
          >
            {source.name}
          </a>
          , {source.detail}
        </span>
      ))}
    </p>
  );
}

export default function StatisticsSection() {
  return (
    <section className="bg-charcoal text-cream py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <h2 className="section-title max-w-[24ch]">
          AI is already changing work and daily life
        </h2>

        <dl className="mt-10 md:mt-14 border-t border-cream/25">
          {stats.map((stat) => (
            <div
              key={stat.value}
              className="py-6 md:py-8 border-b border-cream/25 md:grid md:grid-cols-12 md:gap-x-16 md:items-center"
            >
              <dt className="md:col-span-6 lg:col-span-5 font-serif font-semibold text-5xl lg:text-6xl tracking-[-0.02em] leading-none whitespace-nowrap lining-nums">
                {stat.value}
              </dt>
              <dd className="mt-3 md:mt-0 md:col-span-6 lg:col-span-7 text-cream/85 text-lg md:text-xl leading-normal max-w-[46ch] [text-wrap:pretty]">
                {stat.label}
                <Sources sources={stat.sources} />
              </dd>
            </div>
          ))}
        </dl>

        <blockquote className="mt-12 md:mt-16 max-w-[46rem]">
          <p className="scripture">
            “Possibly by 2026 or 2027 (and almost certainly no later than 2030), the capabilities of
            AI systems will be best thought of as akin to an entirely new state populated by highly
            intelligent people appearing on the global stage…”
          </p>
          <cite className="mt-5 block text-cream/85 text-lg not-italic leading-normal">
            Dario Amodei, chief executive of Anthropic,{" "}
            <a
              href="https://www.anthropic.com/news/paris-ai-summit"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-cream/40 underline-offset-4 hover:text-cream hover:decoration-cream"
            >
              February 2025
            </a>
          </cite>
        </blockquote>
      </div>
    </section>
  );
}
