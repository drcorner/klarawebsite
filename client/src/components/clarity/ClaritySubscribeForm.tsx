import { Check, Loader2, Mail } from "lucide-react";
import {
  CLARITY_ERROR_MESSAGE,
  CLARITY_SAVED_MESSAGE,
  useClaritySignup,
} from "@/hooks/use-clarity-signup";

// The main signup form on the Clarity pages: one email field and one button.
// `tone` matches the form to a light or a navy background.
export default function ClaritySubscribeForm({ id, tone = "light" }: {
  id: string;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  const { email, changeEmail, trap, setTrap, state, saving, handleSubmit } = useClaritySignup();

  if (state === "saved") {
    return (
      <p id={id} role="status" tabIndex={-1} data-testid={`text-${id}-subscribed`}
        className={`flex min-h-[3.5rem] items-center gap-2 text-lg font-medium scroll-mt-28 ${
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
      <div className="flex flex-col gap-2 sm:flex-row sm:gap-0 sm:rounded-full sm:border sm:border-charcoal/20 sm:bg-white sm:p-1.5 sm:shadow-sm sm:focus-within:border-primary sm:focus-within:ring-2 sm:focus-within:ring-primary/25">
        <label className="flex min-w-0 flex-1 items-center gap-3 rounded-full border border-charcoal/20 bg-white pl-5 pr-3 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/25 sm:border-0 sm:bg-transparent sm:focus-within:ring-0">
          <Mail aria-hidden className="h-5 w-5 shrink-0 text-charcoal-light" />
          <span className="sr-only">Email address</span>
          <input
            id={`${id}-email`}
            type="email" name="email" autoComplete="email" required
            placeholder="Your email address" value={email} disabled={saving}
            onChange={(event) => changeEmail(event.target.value)}
            className="h-12 min-w-0 flex-1 bg-transparent text-base text-charcoal placeholder:text-charcoal-light focus:outline-none disabled:opacity-60 sm:h-11"
            data-testid={`input-${id}-email`}
          />
        </label>
        <button type="submit" disabled={saving}
          className={`inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full px-7 text-base font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-70 sm:h-11 ${
            dark
              ? "bg-gold text-charcoal hover:bg-gold-muted focus-visible:ring-gold focus-visible:ring-offset-primary sm:bg-primary sm:text-cream sm:hover:bg-primary/90 sm:focus-visible:ring-primary sm:focus-visible:ring-offset-white"
              : "bg-primary text-cream hover:bg-primary/90 focus-visible:ring-primary"}`}
          data-testid={`button-${id}-subscribe`}>
          {saving && <Loader2 aria-hidden className="h-4 w-4 animate-spin" />}
          {saving ? "Subscribing" : "Subscribe free"}
        </button>
      </div>
      {state === "error" && (
        <p role="alert" data-testid={`text-${id}-error`}
          className={`mt-3 text-sm ${dark ? "text-gold-muted" : "text-red-700"}`}>
          {CLARITY_ERROR_MESSAGE}
        </p>
      )}
    </form>
  );
}
