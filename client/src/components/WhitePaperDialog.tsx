import { useEffect, useRef, useState, type FormEvent } from "react";
import { Download, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRecaptchaToken } from "@/hooks/use-recaptcha-token";

const PDF_URL = "/klara-project-white-paper.pdf";
const CONTACT_EMAIL = "info@klaraproject.org";

interface WhitePaperDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function WhitePaperDialog({ isOpen, onClose }: WhitePaperDialogProps) {
  // The opening button lives in the page, so Radix needs help returning focus to it.
  const openerRef = useRef<HTMLElement | null>(null);

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="w-[calc(100%-2rem)] max-w-md rounded-lg p-6 sm:p-8 bg-cream"
        onOpenAutoFocus={() => {
          openerRef.current = document.activeElement as HTMLElement | null;
        }}
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          openerRef.current?.focus();
        }}
      >
        {/* Unmounts on close, so every opening starts fresh. */}
        <WhitePaperForm />
      </DialogContent>
    </Dialog>
  );
}

function WhitePaperForm() {
  const getRecaptchaToken = useRecaptchaToken();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "ready">("idle");
  const [error, setError] = useState<string | null>(null);
  const [offerHelp, setOfferHelp] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const downloadRef = useRef<HTMLAnchorElement>(null);
  const sending = status === "sending";

  useEffect(() => {
    if (status === "ready") downloadRef.current?.focus();
  }, [status]);

  const fail = (message: string, withHelp = true) => {
    setError(message);
    setOfferHelp(withHelp);
    setStatus("idle");
    inputRef.current?.focus();
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (sending) return;

    const address = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(address)) {
      fail("Enter a full email address, such as name@example.com.", false);
      return;
    }

    setStatus("sending");
    setError(null);

    let recaptchaToken: string | undefined;
    try {
      recaptchaToken = await getRecaptchaToken("whitepaper");
    } catch {
      fail("The security check did not load. Wait a moment and try again.");
      return;
    }

    let res: Response;
    try {
      res = await fetch("/api/whitepaper/download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: address, recaptchaToken }),
      });
    } catch {
      fail("We could not reach the site. Check your connection and try again.");
      return;
    }

    if (res.ok) {
      setStatus("ready");
    } else if (res.status === 429) {
      fail("Too many tries. Wait a minute and try again.");
    } else if (res.status === 400 || res.status === 503) {
      const body = await res.json().catch(() => null);
      fail(body?.error ?? "We could not accept that. Please try again.");
    } else {
      fail("Something went wrong on our end. Please try again.");
    }
  };

  if (status === "ready") {
    return (
      <>
        <DialogHeader className="text-left pr-8">
          <DialogTitle className="font-serif text-2xl leading-tight text-charcoal">
            Your white paper is ready
          </DialogTitle>
          <DialogDescription className="text-base text-charcoal-muted">
            Thank you. The PDF opens in a new tab.
          </DialogDescription>
        </DialogHeader>
        <Button asChild size="lg" className="mt-2 min-h-12 w-full rounded-full font-semibold">
          <a
            ref={downloadRef}
            href={PDF_URL}
            target="_blank"
            rel="noopener"
            data-testid="link-whitepaper-pdf"
          >
            <Download />
            Open the white paper
          </a>
        </Button>
      </>
    );
  }

  return (
    <>
      <DialogHeader className="text-left pr-8">
        <DialogTitle className="font-serif text-2xl leading-tight text-charcoal">
          Get the white paper
        </DialogTitle>
        <DialogDescription className="text-base text-charcoal-muted">
          Enter your email to download our white paper, updated January 2027.
        </DialogDescription>
      </DialogHeader>

      <form onSubmit={handleSubmit} noValidate className="mt-2">
        <Label htmlFor="whitepaper-email">Email address</Label>
        <Input
          ref={inputRef}
          id="whitepaper-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          readOnly={sending}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "whitepaper-email-error" : undefined}
          className="mt-2 h-12 bg-white md:text-base"
        />

        <div role="alert">
          {error && (
            <p
              id="whitepaper-email-error"
              className="mt-2 text-sm text-destructive"
              data-testid="text-email-gate-error"
            >
              {error}
              {offerHelp && (
                <span className="text-charcoal-muted">
                  {" "}
                  Still stuck? Email{" "}
                  <a className="underline underline-offset-2" href={`mailto:${CONTACT_EMAIL}`}>
                    {CONTACT_EMAIL}
                  </a>
                  .
                </span>
              )}
            </p>
          )}
        </div>

        <Button
          type="submit"
          size="lg"
          aria-disabled={sending}
          className="mt-5 min-h-12 w-full rounded-full font-semibold aria-disabled:opacity-70"
          data-testid="button-email-gate-submit"
        >
          {sending ? (
            <>
              <Loader2 className="animate-spin" />
              Sending…
            </>
          ) : (
            "Continue"
          )}
        </Button>

        <p className="mt-4 text-sm text-charcoal-muted">
          We’ll only use your email for occasional updates. You can unsubscribe anytime.
        </p>
      </form>
    </>
  );
}
