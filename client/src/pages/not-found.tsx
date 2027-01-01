import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

const suggestions = [
  { label: "About", href: "/about" },
  { label: "Clarity newsletter", href: "/clarity" },
  { label: "Get Involved", href: "/get-involved" },
];

export default function NotFound() {
  return (
    <div className="min-h-screen bg-cream">
      <Header />
      <main id="main-content" className="mx-auto max-w-7xl px-4 md:px-8 py-20 md:py-28">
        <h1 className="section-title text-charcoal">We can’t find that page</h1>
        <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-charcoal">
          The address may be mistyped, or the page may have moved. Start from the home page, or try
          one of these:
        </p>
        <ul className="mt-4 flex flex-wrap gap-x-8">
          {suggestions.map(({ label, href }) => (
            <li key={href}>
              <Link
                href={href}
                className="inline-flex min-h-11 items-center font-medium text-primary underline underline-offset-4"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <Button asChild size="lg" className="mt-8 min-h-12 rounded-full px-7 font-semibold">
          <Link href="/" data-testid="link-not-found-home">
            Go to the home page
            <ArrowRight />
          </Link>
        </Button>
      </main>
      <Footer />
    </div>
  );
}
