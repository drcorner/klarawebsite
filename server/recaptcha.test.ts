import { test } from "node:test";
import assert from "node:assert/strict";
import { verifyRecaptcha } from "./recaptcha";
import { screenNewsletterRequest } from "./newsletter";

const reply = (body: unknown, status = 200) =>
  (async () => Response.json(body, { status })) as typeof fetch;
const good = { success: true, action: "newsletter", score: 0.9 };

test("only a high score for the right action passes", async () => {
  for (const [body, status, expected] of [
    [good, 200, "pass"],
    [{ ...good, score: 0.5 }, 200, "pass"],
    [{ ...good, score: 0.4 }, 200, "fail"],
    [{ ...good, score: undefined }, 200, "fail"],
    [{ ...good, action: "donation" }, 200, "fail"],
    [{ success: false, "error-codes": ["timeout-or-duplicate"] }, 200, "fail"],
    [{ success: false, "error-codes": ["invalid-input-secret"] }, 200, "unavailable"],
    [{}, 500, "unavailable"],
  ] as const) {
    assert.equal(await verifyRecaptcha("token", "newsletter", "secret", reply(body, status)), expected);
  }
});

test("a missing token fails without calling Google", async () => {
  const never = (async () => { throw new Error("called"); }) as typeof fetch;
  for (const token of [undefined, null, "", 7, {}]) {
    assert.equal(await verifyRecaptcha(token, "newsletter", "secret", never), "fail");
  }
  assert.equal(await verifyRecaptcha("token", "newsletter", "", never), "unavailable");
  assert.equal(await verifyRecaptcha("token", "newsletter", "secret", never), "unavailable");
});

test("newsletter screening blocks bots and lets people through", async () => {
  const verify = (result: "pass" | "fail" | "unavailable") => async () => result;
  assert.equal(await screenNewsletterRequest({ recaptchaToken: "t" }, true, verify("pass")), null);
  assert.equal((await screenNewsletterRequest({}, true, verify("fail")))?.status, 400);
  assert.equal((await screenNewsletterRequest({}, true, verify("unavailable")))?.status, 503);
  // The trap field applies everywhere, even with a passing score.
  assert.equal((await screenNewsletterRequest({ contact_ref: "x" }, true, verify("pass")))?.status, 400);
  assert.equal((await screenNewsletterRequest({ contact_ref: "x" }, false, verify("pass")))?.status, 400);
  // Local development has no reCAPTCHA token.
  assert.equal(await screenNewsletterRequest({}, false, verify("fail")), null);
});
