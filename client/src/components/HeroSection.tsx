import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import hero800 from "@assets/optimized/hero-conversation-800w.webp";
import hero1200 from "@assets/optimized/hero-conversation-1200w.webp";
import hero2000 from "@assets/optimized/hero-conversation-2000w.webp";
import heroFallback from "@assets/optimized/hero-conversation-1200w.jpg";

export default function HeroSection() {
  return (
    <section className="relative bg-primary text-cream overflow-hidden">
      {/* The photo stands clear of the text: beside it on wide screens, above it on phones. */}
      <div className="h-[200px] sm:h-[320px] lg:h-auto lg:absolute lg:inset-y-0 lg:right-0 lg:left-[calc(50%-5rem)]">
        <picture>
          {/* On wide screens the photo fills the height, so it draws wider than its frame. */}
          <source
            type="image/webp"
            srcSet={`${hero800} 800w, ${hero1200} 1200w, ${hero2000} 2000w`}
            sizes="(min-width: 1024px) max(1200px, 55vw), 100vw"
          />
          <img
            src={heroFallback}
            alt="An older woman talks with four younger women, who are smiling and laughing"
            width={2000}
            height={1055}
            {...{ fetchpriority: "high" }} // React 18 has no typed prop for this
            className="hero-photo w-full h-full object-cover object-[40%_20%] lg:object-[14%_0%] xl:object-[36%_0%]"
          />
        </picture>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 md:px-8">
        <div className="pt-7 pb-10 lg:pt-20 lg:pb-20 lg:w-[calc(50%-8rem)] lg:min-h-[620px] lg:flex lg:flex-col lg:justify-center">
          <h1 className="font-serif font-semibold text-[2.75rem] md:text-6xl lg:text-5xl xl:text-6xl [text-wrap:wrap] leading-[1.04] tracking-[-0.022em]">
            <span className="block">AI is here.</span>{" "}
            <span className="block">Help the church respond.</span>
          </h1>

          <p className="mt-5 lg:mt-7 text-[1.0625rem] md:text-xl text-cream/90 leading-normal max-w-[34rem]">
            We’re building curriculum for pastors, guides for parents, and programs that develop
            the next generation of Christian leaders. Join us from the start.
          </p>

          <div className="mt-6 lg:mt-9 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
            <Button
              asChild
              size="lg"
              className="min-h-12 bg-gold border-gold text-charcoal font-semibold rounded-full group"
            >
              <Link href="/donate" data-testid="button-hero-donate">
                Donate
                <ArrowRight className="transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="min-h-12 px-6 border-cream/60 text-cream rounded-full"
            >
              <Link href="/get-involved#church" data-testid="button-hero-church">
                Bring Klara to your church
              </Link>
            </Button>
          </div>

          <p className="mt-6 text-cream/80">
            The Klara Project is now accepting founding partners.
          </p>
        </div>
      </div>
    </section>
  );
}
