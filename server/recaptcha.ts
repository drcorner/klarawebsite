// Google reCAPTCHA v3 check. Returns "unavailable" when we could not get a
// verdict, so callers can ask a real person to retry instead of blaming them.
export type RecaptchaResult = "pass" | "fail" | "unavailable";

const MIN_SCORE = 0.5;

export async function verifyRecaptcha(
  token: unknown,
  action: string,
  secret = process.env.RECAPTCHA_SECRET_KEY,
  request = fetch,
): Promise<RecaptchaResult> {
  if (typeof token !== "string" || !token) return "fail";
  if (!secret) {
    console.error("RECAPTCHA_SECRET_KEY is not set; cannot verify submissions");
    return "unavailable";
  }
  try {
    const response = await request("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      signal: AbortSignal.timeout(5000),
      body: new URLSearchParams({ secret, response: token }),
    });
    if (!response.ok) {
      console.error("reCAPTCHA returned HTTP", response.status);
      return "unavailable";
    }
    const data = await response.json();
    const errors: string[] = data["error-codes"] ?? [];
    if (errors.some((code) => code.endsWith("-input-secret"))) {
      console.error("reCAPTCHA rejected RECAPTCHA_SECRET_KEY");
      return "unavailable";
    }
    const passed = data.success === true && data.action === action && data.score >= MIN_SCORE;
    if (!passed) {
      console.warn("reCAPTCHA blocked a submission:",
        JSON.stringify({ action: data.action, score: data.score, errors }));
    }
    return passed ? "pass" : "fail";
  } catch {
    console.error("Could not reach reCAPTCHA");
    return "unavailable";
  }
}
