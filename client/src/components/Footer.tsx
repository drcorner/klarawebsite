import { useEffect, useState } from "react";
import NewsletterSignup from "./NewsletterSignup";
import { Link } from "wouter";
import { Mail } from "lucide-react";
import Logo from "./Logo";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Next Generation", href: "/next-generation" },
  { label: "Clarity newsletter", href: "/clarity" },
  { label: "Get Involved", href: "/get-involved" },
  { label: "Donate", href: "/donate" },
  { label: "Manage your giving", href: "/manage-donation" },
];

const BUILD_YEAR = import.meta.env.VITE_BUILD_YEAR;

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms-of-service" },
];

export default function Footer() {
  // Pages are built ahead of time, so the browser corrects the year after New Year.
  const [year, setYear] = useState(BUILD_YEAR);
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <footer className="bg-charcoal text-cream">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-2">
            <Logo variant="light" />
            <p className="mt-5 text-cream/80 text-base leading-relaxed max-w-md">
              <strong className="text-cream/90">Equip</strong> churches with practical resources for the AI age.{" "}
              <strong className="text-cream/90">Engage</strong> culture to shape technology development.{" "}
              <strong className="text-cream/90">Empower</strong> the next generation to lead with wisdom and faith.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-cream mb-4 text-sm uppercase tracking-wide">Navigation</h3>
            <nav aria-label="Footer" className="flex flex-col items-start">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <span 
                    className="inline-flex items-center min-h-11 md:min-h-9 text-cream/80 hover:text-cream transition-colors text-sm"
                    data-testid={`footer-nav-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.label}
                  </span>
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <NewsletterSignup variant="footer" />
            <div className="mt-6">
              <h3 className="font-semibold text-cream mb-2 text-sm uppercase tracking-wide">Contact</h3>
              <a 
                href="mailto:info@klaraproject.org" 
                className="text-gold hover:text-gold-muted transition-colors text-sm inline-flex items-center gap-2 min-h-11"
                data-testid="link-contact-email"
              >
                <Mail className="h-4 w-4" />
                info@klaraproject.org
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-cream/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-left">
            <p className="text-cream/70 text-sm">
              © {year} Klara Project, Inc. All rights reserved.
            </p>
            <p className="text-cream/70 text-sm mt-1">
              Klara Project, Inc. · 3300 Monroe Ave, Suite 323, Rochester, New York 14618
            </p>
          </div>
          <nav aria-label="Legal" className="flex gap-6">
            {legalLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <span
                  className="inline-flex items-center min-h-11 text-cream/80 hover:text-cream transition-colors text-sm"
                  data-testid={`footer-legal-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {link.label}
                </span>
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
