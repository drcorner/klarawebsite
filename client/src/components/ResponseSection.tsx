import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const approach = [
  { verb: "Equip", description: "We equip churches with practical resources for the AI age." },
  { verb: "Engage", description: "We engage culture to shape technology development." },
  { verb: "Empower", description: "We empower the next generation to lead with wisdom and faith." },
];

export default function ResponseSection() {
  return (
    <section className="bg-cream py-16 md:py-28">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <h2 className="section-title text-charcoal">Our approach</h2>

        <div className="mt-8 md:mt-12 grid md:grid-cols-3 gap-y-8 md:gap-x-10">
          {approach.map(({ verb, description }) => (
            <div key={verb} className="border-t-2 border-gold pt-5">
              <h3 className="font-serif font-normal text-5xl lg:text-7xl tracking-[-0.03em] leading-none text-primary">
                {verb}
              </h3>
              <p className="mt-4 lg:mt-6 text-charcoal text-lg leading-relaxed max-w-[30ch]">
                {description}
              </p>
            </div>
          ))}
        </div>

        <Button asChild variant="outline" size="lg" className="mt-10 md:mt-14 max-w-full px-5 sm:px-8 border-primary/50 text-primary rounded-full group font-semibold">
          <Link href="/about" data-testid="button-see-building">
            Learn more about our mission
            <ArrowRight className="transition-transform group-hover:translate-x-1" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
