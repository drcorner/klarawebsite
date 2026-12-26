import founderImage from "@assets/optimized/pisani-speaking-1000w.jpg";

export default function FounderSection() {
  return (
    <section className="bg-cream py-16 md:py-28">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:grid lg:grid-cols-12 lg:gap-x-16 lg:items-center">
        <img
          src={founderImage}
          alt="Dr. Anthony R. Pisani, founder of Klara Project, speaking at a podium"
          width={1000}
          height={1000}
          loading="lazy"
          className="w-full h-auto aspect-[4/3] lg:aspect-[4/5] object-cover object-top rounded-lg lg:col-span-6"
        />

        <div className="mt-10 lg:mt-0 lg:col-span-6">
          <h2 className="section-title text-charcoal">About the founder</h2>

          <p className="mt-6 font-serif text-[1.375rem] md:text-2xl leading-[1.45] text-primary">
            The idea for Klara Project was born when Dr. Pisani taught a Sunday school class
            on faith and AI and watched people young and old leave encouraged, strengthened in their
            faith and in the reality that the core of our humanity is relationship with God.
          </p>

          <p className="mt-8 text-charcoal text-lg leading-relaxed max-w-[62ch]">
            <strong>Anthony R. Pisani, Ph.D.</strong>, is a clinical psychologist, internationally
            recognized leader in suicide prevention, and entrepreneur. A committed Christian, he
            came to faith as an adult while in graduate school. He has been married for 25 years and
            is the father of three.
          </p>

          <p className="mt-4 text-charcoal text-lg leading-relaxed max-w-[62ch]">
            Dr. Pisani is the founder of SafeSide Prevention, a mission-driven company providing
            suicide prevention training to government agencies, military branches, and health
            systems across the United States, Australia, New Zealand, and the United Kingdom.
          </p>

          <p className="mt-6 pt-6 border-t border-charcoal/20 text-charcoal-muted leading-relaxed max-w-[62ch]">
            Klara Project is co-located with SafeSide's full-service production studio,
            which gives it immediate access to professional video production.
          </p>
        </div>
      </div>
    </section>
  );
}
