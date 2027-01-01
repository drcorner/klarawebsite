import { Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  CLARITY_ERROR_MESSAGE,
  CLARITY_SAVED_MESSAGE,
  useClaritySignup,
} from "@/hooks/use-clarity-signup";

// The main signup form on the Clarity pages: one email field and one button.
// `tone` matches the form to a light band or a navy band.
export default function ClaritySubscribeForm({ id, tone = "light" }: {
  id: string;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  const { email, changeEmail, trap, setTrap, state, saving, handleSubmit } = useClaritySignup();

  if (state === "saved") {
    return (
      <p id={id} role="status" tabIndex={-1} data-testid={`text-${id}-subscribed`}
        className={`flex min-h-12 items-center gap-2 text-lg font-medium scroll-mt-28 focus-visible:outline-none ${
          dark ? "text-cream" : "text-primary"}`}>
        <Check aria-hidden className="h-5 w-5 shrink-0" />
        {CLARITY_SAVED_MESSAGE}
      </p>
    );
  }

  return (
    <form id={id} aria-label="Subscribe to Clarity" onSubmit={handleSubmit} className="scroll-mt-28">
      <input type="text" name="contact_ref" tabIndex={-1} autoComplete="off"
        aria-hidden="true" className="hidden"
        value={trap} onChange={(event) => setTrap(event.target.value)} />
      <Label htmlFor={`${id}-email`} className={dark ? "text-cream" : "text-charcoal"}>
        Email address
      </Label>
      <div className="mt-2 flex flex-col gap-2 sm:flex-row">
        <Input
          id={`${id}-email`}
          type="email" name="email" autoComplete="email" required
          placeholder="you@example.com" value={email} disabled={saving}
          onChange={(event) => changeEmail(event.target.value)}
          className={`h-12 min-w-0 flex-1 md:text-base ${dark
            ? "border-cream/30 bg-cream/10 text-cream placeholder:text-cream/80 ring-offset-primary focus-visible:ring-cream"
            : ""}`}
          data-testid={`input-${id}-email`}
        />
        <Button type="submit" disabled={saving}
          className={`h-12 shrink-0 px-6 font-semibold ${dark
            ? "border-cream bg-cream text-primary focus-visible:ring-cream focus-visible:ring-offset-primary"
            : "text-cream"}`}
          data-testid={`button-${id}-subscribe`}>
          {saving && <Loader2 aria-hidden className="animate-spin" />}
          {saving ? "Subscribing" : "Subscribe free"}
        </Button>
      </div>
      {state === "error" && (
        <p role="alert" data-testid={`text-${id}-error`}
          className={`mt-3 text-sm ${dark ? "text-gold-muted" : "text-destructive"}`}>
          {CLARITY_ERROR_MESSAGE}
        </p>
      )}
    </form>
  );
}
