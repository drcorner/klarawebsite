const inDevelopment = [
  {
    title: "Student essay contest",
    description: "Our first project. College students will use AI to write about how it is affecting the church and Christian life, and judges will score both the essay and the AI conversations. We hope to start at one Christian college in 2027.",
  },
  {
    title: "Video-based curriculum",
    description: "A 13-week series for small groups and Sunday school. Each session introduces key concepts, then guides participants in applying biblical principles to AI challenges in their families and workplaces.",
  },
  {
    title: "Conversation guides",
    description: "Practical frameworks for church leaders: \"When AI Takes Jobs,\" \"Raising Children in the Age of AI,\" \"Christian Ethics for Everyday AI Decisions,\" and \"Relationships in an AI World.\"",
  },
];

const comingSoon = [
  {
    title: "Family resources",
    description: "Biblically grounded guidance for parents making decisions about AI tools, educational technology, and home robotics.",
  },
  {
    title: "Public engagement",
    description: "Research, talks, and media that show Christians as constructive partners in AI development. In the future, we hope to form a coalition to speak with technology companies and policymakers.",
  },
];

export default function WhatWereBuildingSection() {
  return (
    <section className="bg-cream-dark py-16 md:py-28">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <h2 className="section-title text-charcoal">What we’re building</h2>

        {/* Work under way leads; later work sits beside it at a quieter size. */}
        <div className="mt-10 md:mt-14 grid lg:grid-cols-12 gap-y-14 lg:gap-x-16">
          <div className="lg:col-span-7">
            <h3 className="pb-4 border-b-2 border-primary font-semibold text-lg text-primary">
              In development
            </h3>
            {inDevelopment.map((item) => (
              <div key={item.title} className="py-7 border-b border-charcoal/20">
                <h4 className="font-serif font-semibold text-2xl md:text-3xl tracking-[-0.01em] text-charcoal">
                  {item.title}
                </h4>
                <p className="mt-3 text-charcoal text-lg leading-relaxed max-w-[60ch]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5">
            <h3 className="pb-4 border-b-2 border-charcoal/30 font-semibold text-lg text-charcoal-muted">
              Coming soon
            </h3>
            {comingSoon.map((item) => (
              <div key={item.title} className="py-7 border-b border-charcoal/20">
                <h4 className="font-serif font-semibold text-xl text-charcoal">{item.title}</h4>
                <p className="mt-2 text-charcoal-muted leading-relaxed max-w-[52ch]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
