// "use client";
import { Link } from "wouter";
import {
  Building2,
  Users,
  BookOpen,
  TrendingUp,
  Download,
  ArrowRight,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import churchImage from "@assets/generated_images/church_small_group_bible_study.png";
import { useState } from "react";
import { useRecaptchaToken } from "@/hooks/use-recaptcha-token";
import EmailGateModal from "@/components/EmailGateModal";

const approachItems = [
  {
    icon: Building2,
    title: "Infrastructure first",
    description:
      "Establish legal structure, digital presence, and sustainable funding before launching programs.",
  },
  {
    icon: Users,
    title: "Intergenerational leadership",
    description:
      "Assemble a leadership team that spans generations, with experienced leaders and younger ones working together.",
  },
  {
    icon: BookOpen,
    title: "Content quality",
    description:
      "Produce video curricula with professional polish and theological depth.",
  },
  {
    icon: TrendingUp,
    title: "Phased growth",
    description:
      "Pursue advanced initiatives only after earning credibility through proven results.",
  },
];

export default function About() {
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
    <div className="min-h-screen bg-cream">
      <Header />
      <main id="main-content">
        <PageHero
          title="About"
          subtitle="Practical resources for ordinary congregations"
          variant="image"
          imageSrc={churchImage}
        />

        <section className="py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <div className="max-w-3xl mx-auto">
              <h2 className="font-serif text-3xl font-semibold text-charcoal mb-6">
                Klara's contribution
              </h2>
              <p className="text-charcoal leading-relaxed mb-4">
                Most faith-based technology initiatives focus on policy advocacy or
                academic research. That work is important, but it is far from the
                average church member's Sunday morning.
              </p>
              <p className="text-charcoal leading-relaxed mb-4">
                Klara Project starts where churches live. We are creating the
                Sunday school curricula, pastoral frameworks, and conversation
                guides that ordinary congregations need <em>right now</em>. Then
                we will build toward credible engagement with the technology
                industry.
              </p>
              <p className="text-charcoal leading-relaxed">
                We position Christians as constructive partners, not only critics.
                Influence must be earned through demonstrated expertise and service.
                That's why we equip first and engage second.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-cream-dark py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="p-8 bg-card">
                <div className="w-12 h-1 bg-primary rounded-full mb-6"></div>
                <h3 className="font-serif text-2xl font-semibold text-charcoal mb-4">
                  Our mission
                </h3>
                <ul className="space-y-3 text-charcoal">
                  <li>
                    <strong>Equip</strong> churches with practical resources for
                    the AI age.
                  </li>
                  <li>
                    <strong>Engage</strong> culture to ensure Christian
                    perspectives shape technology.
                  </li>
                  <li>
                    <strong>Empower</strong> the next generation to lead with
                    wisdom and faith.
                  </li>
                </ul>
              </Card>
              <Card className="p-8 bg-card">
                <div className="w-12 h-1 bg-gold rounded-full mb-6"></div>
                <h3 className="font-serif text-2xl font-semibold text-charcoal mb-4">
                  Our vision
                </h3>
                <p className="text-charcoal leading-relaxed">
                  A future where Christians have both a voice and real choices in AI and
                  robotics development. These technologies are shaping our world today,
                  and they will shape our children's.
                </p>
              </Card>
            </div>
          </div>
        </section>

        <section className="py-10 md:py-14">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <Card className="max-w-2xl mx-auto p-8 bg-primary/5 border-primary/20 text-center">
              <h3 className="font-serif text-2xl font-semibold text-charcoal mb-4">
                Read the founding white paper
              </h3>
              <p className="text-charcoal-muted mb-6">
                Our founding white paper gives a fuller analysis of the challenges
                Christians face in AI development and a detailed plan for engagement.
              </p>
              {/* <a
                href="/klara-project-white-paper.pdf"
                target="_blank"
                rel="noopener noreferrer"
                download
              > */}
              <Button
                className="bg-primary text-cream font-semibold rounded-full"
                onClick={() => setShowEmailGate(true)}
                data-testid="button-download-whitepaper"
              >
                <Download className="w-4 h-4 mr-2" />
                Download White Paper (PDF)
              </Button>
              {/* </a> */}
            </Card>
          </div>
        </section>

        <section className="bg-cream-dark py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <div className="max-w-3xl mx-auto">
              <h2 className="font-serif text-3xl font-semibold text-charcoal mb-6">
                What Christians bring
              </h2>
              <p className="text-charcoal leading-relaxed mb-4">
                Technology companies and policymakers should listen to Christians
                because the Christian tradition offers intellectual resources that
                secular AI ethics lacks.
              </p>
              <p className="text-charcoal leading-relaxed mb-4">
                The doctrine of <em>imago Dei</em>, that humans are made in
                God's image, grounds human dignity in something transcendent,
                beyond cognitive capability. If machines can reason and create,
                people will ask what <em>still</em> makes humans unique.
              </p>
              <p className="text-charcoal leading-relaxed mb-4">
                The Christian answer has never been intellect alone. We are embodied
                souls, created for communion with God and one another. We bear moral
                responsibility. We are capable of love, the choice to give ourselves for
                another's good. We worship. We hope. We were made to know and be known.
              </p>
              <p className="text-charcoal leading-relaxed mb-4">
                We understand that relationship existed in the Godhead before time, and
                that humans were created for communion, which is more than connection.
                This gives us a framework for helping people who form emotional bonds
                with AI systems. We can respond without fear or condemnation, and with
                clarity about what genuine relationship requires and what it offers that
                simulation cannot.
              </p>
              <p className="text-charcoal leading-relaxed font-medium">
                We bring two thousand years of reflection on moral decision-making, the
                limits of human power, and the nature of relationship. These insights
                are essential to getting AI right.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-cream-dark py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <h2 className="font-serif text-3xl font-semibold text-charcoal text-center mb-12">
              Our name and approach
            </h2>
            <p className="text-charcoal text-center mb-10 max-w-2xl mx-auto">
              Our name comes from the German word for "clear." We aim to bring clarity
              and thoughtful direction to a time of rapid technological change.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {approachItems.map((item, index) => (
                <Card key={index} className="p-6 bg-card border-card-border">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <item.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-charcoal mb-2">
                    {item.title}
                  </h3>
                  <p className="text-charcoal-muted text-sm">
                    {item.description}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <div className="max-w-3xl mx-auto">
              <h2 className="font-serif text-3xl font-semibold text-charcoal mb-6">
                Investing in the next generation
              </h2>
              <p className="text-charcoal leading-relaxed mb-4">
                Investing in the next generation is part of our mission and central to
                how we operate. Generation Z and Generation Alpha will be most shaped by
                AI and robotics. We create resources to serve them and
                their parents, and we develop young leaders from within our own
                organization.
              </p>
              <Link href="/next-generation">
                <Button
                  variant="outline"
                  className="rounded-full group font-semibold"
                  data-testid="button-learn-next-gen"
                >
                  Learn More About Our Commitment
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <div className="max-w-3xl mx-auto">
              <h2 className="font-serif text-3xl font-semibold text-charcoal mb-6">
                Statement of faith
              </h2>
              <div className="space-y-4 text-charcoal leading-relaxed">
                <p>
                  We affirm the historic Christian faith as expressed in the Nicene
                  Creed: belief in one God, Father, Son, and Holy Spirit;
                  in Jesus Christ as Lord and Savior; in the Holy Spirit who
                  gives life to the Church; and in the hope of resurrection.
                </p>
                <p>
                  We believe that all people are created in the image of God (
                  <em>imago Dei</em>), possessing inherent dignity and worth
                  that no technology can replicate or replace.
                </p>
                <p>
                  We believe the Scriptures call Christians to be salt and light in the
                  world and to engage culture, including technology, with wisdom,
                  discernment, and love.
                </p>
                <p className="font-medium">
                  Whether you're Catholic, Orthodox, Protestant, or simply exploring,
                  you're welcome here if you share these convictions and this mission.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-primary py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-6 md:px-10 text-center">
            <h2 className="font-serif text-2xl font-semibold text-cream mb-6">
              Ready to get involved?
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/get-involved">
                <Button
                  variant="outline"
                  className="bg-transparent border-cream text-cream hover:bg-cream hover:text-primary rounded-full group font-semibold px-8"
                  data-testid="button-cta-get-involved"
                >
                  Get Involved
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link href="/donate">
                <Button
                  className="bg-cream text-primary hover:bg-cream/90 rounded-full font-semibold px-8"
                  data-testid="button-cta-donate"
                >
                  Donate
                </Button>
              </Link>
            </div>
          </div>
        </section>
        <EmailGateModal
          isOpen={showEmailGate}
          onClose={() => setShowEmailGate(false)}
          onSubmit={handleWhitepaperEmailSubmit}
        />
      </main>
      <Footer />
    </div>
  );
}
