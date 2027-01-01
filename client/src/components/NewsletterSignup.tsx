import { ArrowRight, Check, Loader2, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  CLARITY_ERROR_MESSAGE,
  CLARITY_SAVED_MESSAGE,
  useClaritySignup,
} from "@/hooks/use-clarity-signup";

export default function NewsletterSignup({ variant = "inline" }: {
  variant?: "inline" | "footer";
}) {
  const footer = variant === "footer";
  const { email, changeEmail, trap, setTrap, state, saving, handleSubmit } = useClaritySignup();

  return (
    <div id={footer ? "clarity-footer" : "clarity"} className="scroll-mt-28">
      <h3 className={footer
        ? "font-semibold text-cream mb-4 text-sm uppercase tracking-wide"
        : "flex items-center gap-4 mb-4 font-serif text-2xl font-semibold text-charcoal"}>
        {!footer && <Mail aria-hidden className="h-6 w-6 text-primary" />}
        Subscribe to Clarity
      </h3>
      <p className={footer ? "text-cream/80 text-sm mb-4" : "text-charcoal-muted mb-6"}>
        Get AI news for Christians once a month by email. Unsubscribe anytime.
      </p>
      {state === "saved" ? (
        <div role="status" className={footer ? "text-gold text-sm" : "text-primary"}
          data-testid={footer ? "text-footer-subscribed" : "text-newsletter-subscribed"}>
          <Check aria-hidden className="inline mr-2 h-4 w-4" />
          {CLARITY_SAVED_MESSAGE}
        </div>
      ) : (
        <form aria-label="Subscribe to Clarity" onSubmit={handleSubmit}>
          <input type="text" name="contact_ref" tabIndex={-1} autoComplete="off"
            aria-hidden="true" className="hidden"
            value={trap} onChange={(event) => setTrap(event.target.value)} />
          <div className="flex gap-2">
            <Input
              type="email" name="email" autoComplete="email" required
              aria-label="Email address for Clarity"
              placeholder="Your email" value={email} disabled={saving}
              onChange={(event) => changeEmail(event.target.value)}
              className={footer
                ? "min-w-0 h-11 bg-cream/10 border-cream/30 text-cream placeholder:text-cream/70 rounded-full"
                : "min-w-0 h-11 flex-1"}
              data-testid={footer ? "input-footer-email" : "input-newsletter-email-inline"}
            />
            <Button type="submit" disabled={saving}
              aria-label={saving ? "Submitting" : "Subscribe to Clarity"}
              className={footer
                ? "bg-primary text-cream shrink-0 rounded-full h-11 w-11 p-0"
                : "bg-primary text-cream shrink-0 h-11"}
              data-testid={footer ? "button-footer-subscribe" : "button-newsletter-subscribe-inline"}>
              {saving ? <Loader2 aria-hidden className="h-4 w-4 animate-spin" />
                : footer ? <ArrowRight aria-hidden className="h-4 w-4" /> : "Subscribe"}
            </Button>
          </div>
          {state === "error" && (
            <p role="alert" className={footer ? "mt-2 text-gold text-sm" : "mt-2 text-red-700 text-sm"}
              data-testid={footer ? "text-footer-subscribe-error" : "text-newsletter-error"}>
              {CLARITY_ERROR_MESSAGE}
            </p>
          )}
        </form>
      )}
    </div>
  );
}
