import { trackNewsletterSignup } from "./hubspotClient";
import { sendOwnerNotificationEmail, sendUserConfirmationEmail } from "./sendgridClient";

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
