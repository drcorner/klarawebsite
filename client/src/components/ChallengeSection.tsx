import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const FEATURED = 4;

const challenges: { category: string; story: string; showSupport?: boolean }[] = [
  {
    category: "Ministry",
    story: "A pastor uses AI to draft his sermons, saying it frees him for counseling and hospital visits. But part of him misses the wrestling he used to do alone with the text.",
  },
  {
    category: "Parenting",
    story: "A father learns his teenage son has been using AI to complete school assignments. Is this cheating, or just using a new tool? He wants his son to develop his own thinking, but he also uses AI at work. Where's the line?",
  },
  {
    category: "AI Advice",
    story: "A husband shares that he's been processing his marriage problems with an AI chatbot rather than the church counselor. His pastor wonders what marital counsel he'll get from a chatbot that only knows what he tells it.",
  },
  {
    category: "Employment",
    story: "A skilled bookkeeper was let go when her firm adopted AI software and isn't sure her skills will ever be marketable again.",
  },
  {
    category: "Youth",
    story: "A 13-year-old girl, already anxious about the future, hears a woman she admires at church say about AI superintelligence, \"I'm glad I won't be around to see it.\" The girl wonders if it would be better not to be around.",
    showSupport: true,
  },
  {
    category: "AI Relationships",
    story: "A college student admits he finds it easier to talk to an AI girlfriend than to date. He wants a real girlfriend, but it's awkward and the Christian women he meets aren't interested in him.",
  },
  {
    category: "Ethics",
    story: "A software engineer is building AI systems at work. She's proud of what she's creating, but lately wonders if she should be. She doesn't know how to think Christianly about it, and no one at church has asked.",
  },
  {
    category: "AI Grief",
    story: "A widow discovers an app that lets her \"talk\" to a chatbot trained on her late husband's texts and emails. She knows it isn't him. She doesn't tell anyone because she knows they'd think it's weird. But she enjoys it and tells herself it's just a more technologically advanced version of looking at photos.",
  },
];

export default function ChallengeSection() {
  const [showAll, setShowAll] = useState(false);
  const firstExtraStory = useRef<HTMLLIElement>(null);

  // Keyboard and screen reader users continue from the first story just revealed.
  useEffect(() => {
    if (showAll) firstExtraStory.current?.focus({ preventScroll: true });
  }, [showAll]);

  return (
    <section id="challenge-section" className="bg-cream pt-16 md:pt-28">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-x-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <h2 className="section-title text-charcoal">
                Faithful Christians face new challenges
              </h2>
              <p className="mt-6 text-charcoal text-lg leading-relaxed max-w-[60ch]">
                AI is changing how we work, learn, and live faster than most people expected. Families wrestle with AI's influence on their children. Christians form emotional bonds with AI systems that simulate companionship. Deepfakes make it harder to trust what we see and hear. Humanoid robots may enter homes within the next decade, where they would do chores and interact with our families. Churches will soon serve many members who have lost work to AI, while young adults start careers and families in an uncertain economy.
              </p>
              <p className="mt-4 text-charcoal text-lg leading-relaxed max-w-[60ch]">
                Yet many Christians, though grounded in Scripture, feel unprepared to apply biblical principles to these new challenges. Few Christian voices are heard where AI's future is being decided.
              </p>
            </div>
          </div>

          <div className="mt-12 lg:mt-0 lg:col-span-7">
            <ul id="challenge-stories" className="border-t border-charcoal/20">
              {/* Hidden stories stay in the page so search engines and AI assistants can read them. */}
              {challenges.map((item, index) => (
                <li
                  key={item.category}
                  ref={index === FEATURED ? firstExtraStory : undefined}
                  tabIndex={index === FEATURED ? -1 : undefined}
                  className={`py-7 md:py-8 border-b border-charcoal/20 md:grid-cols-[10rem_1fr] md:gap-x-8 focus:outline-none ${
                    index >= FEATURED && !showAll ? "hidden" : "md:grid"
                  }`}
                >
                  <h3 className="font-serif text-xl font-semibold text-primary mb-2 md:mb-0">
                    {item.category}
                  </h3>
                  <div>
                    <p className="text-charcoal text-lg leading-relaxed">{item.story}</p>
                    {item.showSupport && (
                      <p className="mt-3 text-charcoal-muted leading-relaxed">
                        If you or someone you know is thinking about suicide, call or text{" "}
                        <a href="tel:988" className="text-primary font-medium underline underline-offset-4">988</a>{" "}
                        in the United States. In other countries, find a helpline at{" "}
                        <a
                          href="https://findahelpline.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary font-medium underline underline-offset-4"
                        >
                          findahelpline.com
                        </a>
                        .
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <Button
              variant="ghost"
              onClick={() => setShowAll(!showAll)}
              aria-expanded={showAll}
              aria-controls="challenge-stories"
              className="mt-4 -ml-4 min-h-11 text-primary rounded-full font-semibold"
              data-testid="button-show-more-stories"
            >
              {showAll ? "Show fewer stories" : `Read ${challenges.length - FEATURED} more stories`}
              <ChevronDown className={showAll ? "rotate-180" : ""} />
            </Button>
          </div>
        </div>

        <blockquote className="mt-14 md:mt-24 py-14 md:py-20 border-t border-charcoal/20 max-w-5xl mx-auto text-center">
          <p className="scripture text-charcoal">
            “See to it that no one takes you captive by philosophy and empty deceit, according to human tradition, according to the elemental spirits of the world, and not according to Christ.”
          </p>
          <cite className="mt-5 block text-charcoal-muted not-italic font-medium">
            Colossians 2:8 (ESV)
          </cite>
        </blockquote>
      </div>
    </section>
  );
}
