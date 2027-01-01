import { Link } from "wouter";

interface LogoProps {
  variant?: "default" | "light";
  className?: string;
}

export default function Logo({ variant = "default", className = "" }: LogoProps) {
  const textColor = variant === "light" ? "text-cream" : "text-charcoal";
  const accentColor = variant === "light" ? "text-cream/70" : "text-primary";
  
  return (
    <Link href="/" data-testid="link-logo">
      <div className={`flex flex-col leading-none ${className}`}>
        <span className={`font-serif text-xl md:text-2xl font-normal tracking-tight ${textColor}`}>
          Klara Project
        </span>
        <span className={`mt-1 text-xs tracking-[0.08em] uppercase font-medium whitespace-nowrap ${accentColor}`}>
          Christian Clarity for the AI Age
        </span>
      </div>
    </Link>
  );
}
