import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ChurchInvitationSection() {
  return (
    <section className="bg-gold text-charcoal py-14 md:py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:grid lg:grid-cols-12 lg:gap-x-16 lg:items-center">
        <h2 className="section-title lg:col-span-6">Bring us to your church</h2>
        <div className="mt-5 lg:mt-0 lg:col-span-6">
          <p className="text-lg md:text-xl leading-relaxed max-w-[52ch]">
            Interested in hosting a workshop, speaker, or pilot program? We're looking for church
            partners to help us develop and test our resources with congregations.
          </p>
          <Button asChild size="lg" className="mt-7 w-full sm:w-auto min-h-12 text-cream rounded-full font-semibold group">
            <Link href="/get-involved#church" data-testid="button-church-inquiry">
              Send an inquiry
              <ArrowRight className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
