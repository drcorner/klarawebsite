import { useState } from "react";
import { useRecaptchaToken } from "@/hooks/use-recaptcha-token";

export const CLARITY_SAVED_MESSAGE = "Thanks! We received your request for Clarity.";
export const CLARITY_ERROR_MESSAGE =
  "We couldn't confirm your signup. Please try again in a moment.";

// State and submit handler shared by every Clarity signup form.
export function useClaritySignup() {
  const getRecaptchaToken = useRecaptchaToken();
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  // Hidden from people; the server refuses any signup that fills it in.
  const [trap, setTrap] = useState("");
  const saving = state === "saving";

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving || !email.trim()) return;
    setState("saving");
    try {
      const recaptchaToken = await getRecaptchaToken("newsletter");
      const response = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), contact_ref: trap, recaptchaToken }),
      });
      if (!response.ok || (await response.json())?.success !== true) {
        setState("error");
        return;
      }
      setEmail("");
      setState("saved");
    } catch {
      setState("error");
    }
  }

  function changeEmail(value: string) {
    setEmail(value);
    if (state === "error") setState("idle");
  }

  return { email, changeEmail, trap, setTrap, state, saving, handleSubmit };
}
