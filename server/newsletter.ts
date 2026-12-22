import { trackNewsletterSignup } from "./hubspotClient";
import { sendOwnerNotificationEmail, sendUserConfirmationEmail } from "./sendgridClient";
import { verifyRecaptcha } from "./recaptcha";

// Turn bots away before anything reaches HubSpot or sends mail. Returns the
// refusal to send, or null when the request may proceed.
export async function screenNewsletterRequest(
  body: { recaptchaToken?: unknown; contact_ref?: unknown },
  production = process.env.NODE_ENV === "production",
  verify: typeof verifyRecaptcha = verifyRecaptcha,
) {
  const refused = {
    status: 400,
    body: { error: "We couldn't verify your signup. Please try again." },
  };
  // People never see the contact_ref field, so only a bot fills it in.
  if (body.contact_ref) {
    console.warn("Clarity signup blocked: trap field filled");
    return refused;
  }
  if (!production) return null;
  const result = await verify(body.recaptchaToken, "newsletter");
  if (result === "pass") return null;
  return result === "fail" ? refused : { ...refused, status: 503 };
}

export async function saveNewsletterRequest(
  email: string,
  save = trackNewsletterSignup,
  notify = sendOwnerNotificationEmail,
  receipt = sendUserConfirmationEmail,
) {
  const failure = {
    status: 503,
    body: { error: "We couldn't save your request for Clarity. Please try again later." },
  };
  try {
    if (!(await save(email))) return failure;
  } catch {
    console.error("Could not save Clarity request in HubSpot");
    return failure;
  }

  // A mail failure cannot undo a saved request.
  try {
    await notify({ eventType: "newsletter", contactEmail: email, details: { Email: email } });
  } catch {
    console.error("Could not notify owner of Clarity request");
  }
  try {
    await receipt({ eventType: "newsletter", toEmail: email, toName: "Friend" });
  } catch {
    console.error("Could not send Clarity request receipt");
  }
  return { status: 200, body: { success: true, message: "We saved your request for Clarity." } };
}
