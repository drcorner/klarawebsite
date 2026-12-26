import { useState } from "react";
import { useRecaptchaToken } from "@/hooks/use-recaptcha-token";
import { Link } from "wouter";
import { ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import EmailGateModal from "@/components/EmailGateModal";

export default function PartnerSection() {
  const getRecaptchaToken = useRecaptchaToken();
  const [showEmailGate, setShowEmailGate] = useState(false);

  const handleWhitepaperEmailSubmit = async (email: string) => {
    const recaptchaToken = await getRecaptchaToken("whitepaper");
    const res = await fetch("/api/whitepaper/download", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, recaptchaToken }),
    });

    if (!res.ok) {
      throw new Error("Tracking failed");
    }

    window.open("/klara-project-white-paper.pdf", "_blank");
  };

  return (
    <section className="bg-primary text-cream py-16 md:py-28">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:grid lg:grid-cols-12 lg:gap-x-16">
        <div className="lg:col-span-7">
          <h2 className="section-title">Partner with us</h2>

          <p className="mt-6 text-cream/90 text-lg md:text-xl leading-relaxed max-w-[56ch]">
            Christians have a short time to influence how AI develops. Major AI companies are
            making decisions now that will affect generations. Churches need resources now.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row gap-3">
            <Button
              asChild
              size="lg"
              className="min-h-12 bg-gold border-gold text-charcoal rounded-full font-semibold group"
            >
              <Link href="/donate" data-testid="button-partner-donate">
                Become a founding partner
                <ArrowRight className="transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => setShowEmailGate(true)}
              className="min-h-12 px-6 border-cream/60 text-cream rounded-full"
              data-testid="button-partner-whitepaper"
            >
              <Download />
              Get the white paper
            </Button>
          </div>

          <p className="mt-7 text-cream/80 leading-relaxed max-w-[62ch]">
            Secure donations processed by Stripe. Klara Project has applied for 501(c)(3)
            tax&#8209;exempt status; upon approval, donations will be tax-deductible retroactive
            to our date of incorporation.
          </p>
        </div>

        <blockquote className="mt-14 pt-10 border-t border-cream/25 lg:mt-0 lg:pt-0 lg:border-t-0 lg:col-span-5 lg:self-center">
          <p className="scripture text-gold">
            “And let us consider how to stir up one another to love and good works.”
          </p>
          <cite className="mt-5 block text-cream/85 not-italic font-medium">Hebrews 10:24</cite>
        </blockquote>
      </div>

      <EmailGateModal
        isOpen={showEmailGate}
        onClose={() => setShowEmailGate(false)}
        onSubmit={handleWhitepaperEmailSubmit}
      />
    </section>
  );
}
