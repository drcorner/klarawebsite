import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import Logo from "./Logo";

const navItems: { label: string; href: string; also?: string }[] = [
  // Next Generation is reached from About, so About stays marked there.
  { label: "About", href: "/about", also: "/next-generation" },
  { label: "Newsletter", href: "/clarity" },
  { label: "Get Involved", href: "/get-involved" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [location] = useLocation();
  // A section stays marked while the reader is on one of its sub-pages.
  const inSection = ({ href, also }: { href: string; also?: string }) =>
    location === href || location.startsWith(`${href}/`) || location === also;
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsMenuOpen(false);
      toggleRef.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isMenuOpen]);

  return (
    // No backdrop-filter here: it would trap the fixed menu overlay inside the header.
    <header className="sticky top-0 z-50 bg-cream border-b border-charcoal/10">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[60] focus:bg-primary focus:text-cream focus:px-4 focus:py-2 focus:rounded-full focus:text-sm"
      >
        Skip to content
      </a>
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-[72px]">
          <Logo />

          <nav aria-label="Main" className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Button
                key={item.href}
                asChild
                variant="ghost"
                className={`rounded-full px-3 xl:px-4 ${
                  inSection(item) ? "bg-primary text-cream" : ""
                }`}
              >
                <Link
                  href={item.href}
                  aria-current={location === item.href ? "page" : undefined}
                  data-testid={`nav-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  {item.label}
                </Link>
              </Button>
            ))}
            <Button asChild variant="ghost" className="rounded-full px-3 xl:px-4 font-normal text-charcoal-muted">
              <Link href="/manage-donation" data-testid="nav-manage-giving">
                Manage your giving
              </Link>
            </Button>
            <Button asChild className="ml-2 xl:ml-3 rounded-full px-5 xl:px-6 font-semibold text-cream">
              <Link href="/donate" data-testid="nav-donate">
                Donate
              </Link>
            </Button>
          </nav>

          <Button
            ref={toggleRef}
            variant="ghost"
            size="icon"
            className="lg:hidden h-11 w-11 -mr-2 [&_svg]:size-6"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            data-testid="button-menu-toggle"
          >
            {isMenuOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      {isMenuOpen && (
        <>
          <div
            className="lg:hidden fixed inset-0 top-[73px] bg-charcoal/50 z-40"
            onClick={closeMenu}
            aria-hidden="true"
          />
          <div
            id="mobile-menu"
            className="lg:hidden fixed inset-x-0 top-[73px] bg-cream z-50 border-b border-charcoal/10 shadow-lg"
          >
            <nav
              aria-label="Main"
              className="flex flex-col px-4 md:px-8 pt-2 pb-6 max-h-[calc(100vh-73px)] overflow-y-auto"
            >
              {[{ label: "Home", href: "/" }, ...navItems].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  aria-current={location === item.href ? "page" : undefined}
                  className={`flex items-center min-h-14 border-b border-charcoal/10 font-serif text-xl ${
                    inSection(item) ? "font-semibold text-primary" : "text-charcoal"
                  }`}
                  data-testid={`mobile-nav-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  {item.label}
                </Link>
              ))}
              <Button asChild size="lg" className="mt-6 w-full rounded-full text-lg font-semibold text-cream">
                <Link href="/donate" onClick={closeMenu} data-testid="mobile-nav-donate">
                  Donate
                </Link>
              </Button>
              <Link
                href="/manage-donation"
                onClick={closeMenu}
                className="mt-2 flex items-center justify-center min-h-11 text-charcoal-muted"
                data-testid="mobile-nav-manage-giving"
              >
                Manage your giving
              </Link>
            </nav>
          </div>
        </>
      )}
    </header>
  );
}
