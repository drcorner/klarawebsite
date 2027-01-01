import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function NextGeneration() {
  return (
    <div className="min-h-screen bg-cream">
      <Header />
      <main id="main-content">
        <PageHero 
          title="Investing in the next generation" 
          subtitle="Central to how we operate"
        />

        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <div className="max-w-3xl mx-auto">
              <p className="text-charcoal leading-relaxed text-lg mb-8">
                Investing in the next generation is part of The Klara Project's mission
                and central to how we operate. Two generations will be most shaped by AI and robotics: 
                Generation Z (born 1997–2012) and Generation Alpha (born 2013–2025). We create resources 
                to serve them and their parents, and we build our organization by developing young 
                leaders from within.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-cream-dark py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <div className="max-w-3xl mx-auto">
              <div className="w-16 h-1 bg-primary rounded-full mb-6"></div>
              <h2 className="font-serif text-3xl font-semibold text-charcoal mb-6">
                Generation Z
              </h2>
              <p className="text-charcoal leading-relaxed mb-4">
                Gen Z grew up with smartphones and social media, technologies that
                shaped them in both challenging and positive ways. They are values-driven, digitally fluent, adaptable, and 
                pragmatic. They prioritize mental health and continuous learning, and they are looking 
                for purpose-driven institutions that align with their values.
              </p>
              <p className="text-charcoal leading-relaxed mb-4">
                Many are uncertain about the future. Teen depression has declined since 2021,
                but about one in seven adolescents still had a major depressive episode in 2025.
                Gen Z is entering the workforce as AI changes the jobs that young adults often start in.
              </p>
              <p className="text-charcoal leading-relaxed font-medium">
                They know these tools well, and they are asking hard questions about them.
                The church should hear what they have to say.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <div className="max-w-3xl mx-auto">
              <div className="w-16 h-1 bg-gold rounded-full mb-6"></div>
              <h2 className="font-serif text-3xl font-semibold text-charcoal mb-6">
                Generation Alpha
              </h2>
              <p className="text-charcoal leading-relaxed mb-4">
                Gen Alpha is the first generation that will never know a world without
                AI assistants, and many may grow up or experience adolescence with
                robots in their homes. Their strengths include digital fluency, comfort with visual and interactive learning, creativity 
                with technology, global awareness, and an early sense of agency and voice.
              </p>
              <p className="text-charcoal leading-relaxed mb-4">
                They may also get less practice at reading slowly and staying with a hard passage.
                We don't yet know how large this effect will be.
              </p>
              <p className="text-charcoal leading-relaxed mb-4">
                This matters for the church. Scripture study requires patience 
                and concentration. The Bible calls believers to meditate on God's Word, to chew on it. But when any question can be answered instantly and any text summarized by AI, the habits of 
                slow, deep reflection don't develop naturally.
              </p>
              <p className="text-charcoal leading-relaxed font-medium">
                Gen Alpha will need patient discipleship that helps them build capacities the digital world 
                doesn't cultivate. The decisions being made now about AI values and design will shape the world they inherit.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-primary py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <Card className="max-w-3xl mx-auto p-8 md:p-12 bg-cream">
              <div className="w-16 h-1 bg-coral rounded-full mb-6"></div>
              <h2 className="font-serif text-3xl font-semibold text-charcoal mb-6">
                How we develop young leaders
              </h2>
              <p className="text-charcoal leading-relaxed mb-6">
                The church needs these voices, and The Klara Project is structured to develop them. 
                Hiring and mentoring young leaders is a core part of our approach.
              </p>
              <ul className="space-y-4 text-charcoal mb-8">
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0"></span>
                  <span>Board representation from Gen Z</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0"></span>
                  <span>Internships and entry-level positions for emerging talent</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0"></span>
                  <span>Succession planning built into our structure from the start</span>
                </li>
              </ul>
              <p className="text-charcoal leading-relaxed font-medium text-lg">
                We serve these generations, give them a platform, and develop them as
                leaders.
              </p>
            </Card>
          </div>
        </section>

        <section className="bg-cream-dark py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <div className="max-w-3xl mx-auto">
              <div className="w-16 h-1 bg-gold rounded-full mb-6"></div>
              <h2 className="font-serif text-3xl font-semibold text-charcoal mb-6">
                Student programs
              </h2>
              <p className="text-charcoal leading-relaxed mb-8">
                An essay contest is The Klara Project's first project. Research grants will follow as funding allows.
              </p>

              <div className="space-y-6">
                <Card className="p-6 bg-card border-card-border">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <h3 className="font-serif text-xl font-semibold text-charcoal">
                      Student essay contest
                    </h3>
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-charcoal/5 text-charcoal-muted shrink-0">
                      First project
                    </span>
                  </div>
                  <p className="text-charcoal-muted leading-relaxed">
                    College students will write an original essay of 800 to 1,000 words on how AI is
                    affecting the church and Christian life. They must use AI to develop the essay and
                    submit their complete AI conversations with it. We also plan to ask for a two- to
                    three-minute video presenting their main idea.
                  </p>
                  <p className="mt-3 text-charcoal-muted leading-relaxed">
                    Judges will score both the essay and the AI conversations. We plan to offer prizes
                    of $900, $600, and $400, and we will publish the winning essays on this website.
                    We hope to start at one Christian college in 2027 and then expand to others.
                  </p>
                </Card>

                <Card className="p-6 bg-card border-card-border">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <h3 className="font-serif text-xl font-semibold text-charcoal">
                      Educational grants
                    </h3>
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-charcoal/5 text-charcoal-muted shrink-0">
                      Coming Soon
                    </span>
                  </div>
                  <p className="text-charcoal-muted leading-relaxed">
                    Small research grants for undergraduate and graduate students exploring questions about AI, faith, and ethics. These grants will develop the next generation of Christian voices in technology and produce scholarship that benefits the broader community.
                  </p>
                </Card>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-6 md:px-10 text-center">
            <h2 className="font-serif text-2xl font-semibold text-charcoal mb-6">
              Ready to support the next generation?
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/get-involved">
                <Button className="bg-primary text-cream rounded-full group font-semibold" data-testid="button-get-involved">
                  Get Involved
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link href="/donate">
                <Button variant="outline" className="rounded-full font-semibold" data-testid="button-donate">
                  Donate
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
