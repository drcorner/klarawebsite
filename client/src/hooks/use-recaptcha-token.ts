import { useCallback } from "react";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";

// The server requires a reCAPTCHA token on public forms in production.
export function useRecaptchaToken() {
  const { executeRecaptcha } = useGoogleReCaptcha();
  return useCallback(async (action: string): Promise<string | undefined> => {
    if (process.env.NODE_ENV !== "production") return undefined;
    if (!executeRecaptcha) {
      throw new Error("The security check is still loading. Please try again in a moment.");
    }
    return executeRecaptcha(action);
  }, [executeRecaptcha]);
}
