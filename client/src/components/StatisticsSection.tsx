const stats = [
  {
    value: "2026–2030",
    label: "When the leaders of OpenAI, Anthropic, and Google DeepMind have predicted AI will match human abilities",
  },
  {
    value: "92 Million",
    label: "Jobs the World Economic Forum projects will be displaced by 2030, even as new ones emerge",
  },
  {
    value: "190 Million",
    label: "People using the AI chatbot ChatGPT daily",
  },
];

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
              </dd>
            </div>
          ))}
        </dl>

        <blockquote className="mt-12 md:mt-16 md:grid md:grid-cols-12 md:gap-x-16">
          <p className="scripture md:col-span-6 lg:col-span-5">
            “Almost all humans at almost everything”
          </p>
          <cite className="mt-4 md:mt-2 md:col-span-6 lg:col-span-7 block text-cream/85 text-lg not-italic leading-normal max-w-[46ch]">
            What AI could surpass within two to three years, according to Dario Amodei, chief executive of Anthropic, in January 2025
          </cite>
        </blockquote>
      </div>
    </section>
  );
}
