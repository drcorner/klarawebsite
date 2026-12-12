import { test } from "node:test";
import assert from "node:assert/strict";
import type { Client } from "@hubspot/api-client";
import { submitClarityForm, trackNewsletterSignup } from "./hubspotClient";
import { saveNewsletterRequest } from "./newsletter";

const email = "reader@example.org";
const fakeClient = (update: Function, properties: Record<string, string> = {}) =>
  ({ crm: { contacts: { basicApi: { update, getById: async () => ({ properties }) } } } }) as unknown as Client;
const accepted = async () => true;
const fail = async () => { throw new Error("offline"); };

test("no success or mail without a confirmed HubSpot save", async () => {
  // Only in this isolated test process. Never connect to a configured account.
  delete process.env.HUBSPOT_ACCESS_TOKEN;
  let sent = 0;
  const mail = async () => { sent++; };
  for (const save of [
    trackNewsletterSignup,
    () => trackNewsletterSignup(email, async () => null),
    () => trackNewsletterSignup(email, fail),
    () => trackNewsletterSignup(email, async () => "42", () => fakeClient(fail), accepted),
    () => trackNewsletterSignup(email, async () => "42", () => fakeClient(async () => null), accepted),
    () => trackNewsletterSignup(email, async () => "42", () => fakeClient(fail), fail),
    () => trackNewsletterSignup(email, async () => "42", () => fakeClient(fail), async () => false),
  ]) {
    const response = await saveNewsletterRequest(email, save, mail, mail);
    assert.equal(response.status, 503);
    assert.ok("error" in response.body);
    assert.equal(sent, 0);
  }
});

test("append interest only, then send a receipt even if owner notification fails", async () => {
  const events: unknown[] = [];
  const save = (address: string) => trackNewsletterSignup(
    address,
    async (data) => { events.push(data); return "42"; },
    () => fakeClient(async (id: string, payload: unknown) => {
      events.push([id, payload]);
      return { id };
    }),
    accepted,
  );
  const response = await saveNewsletterRequest(email, save,
    async (details) => { events.push(details.contactEmail); return fail(); },
    async (details) => { events.push(details.toEmail); },
  );
  assert.deepEqual(events, [
    { email },
    ["42", { properties: { engagement_source: ";newsletter" } }],
    email, email,
  ]);
  assert.deepEqual(response, {
    status: 200, body: { success: true, message: "We saved your request for Clarity." },
  });
});

test("only an accepted HubSpot form response counts", async () => {
  for (const [status, body, expected] of [
    [200, { inlineMessage: "Thank you" }, true],
    [200, {}, true],
    [200, { inlineMessage: "", redirectUri: "" }, true],
    [200, { status: "error" }, false],
    [200, { errors: [] }, false],
    [400, { message: "invalid" }, false],
    [429, {}, false],
  ] as const) {
    const ok = await submitClarityForm(email, async (url, options) => {
      assert.match(String(url), /hsforms.com\/submissions\/v3\/integration\/submit\//);
      const payload = JSON.parse(String(options?.body));
      assert.deepEqual(payload.fields, [{ objectTypeId: "0-1", name: "email", value: email }]);
      assert.equal(payload.skipValidation, undefined);
      return Response.json(body, { status });
    });
    assert.equal(ok, expected);
  }
  assert.equal(await submitClarityForm(email, async () => new Response(null, { status: 200 })), true);
});

test("finish a partial signup without submitting a second HubSpot form", async () => {
  let tagged = 0;
  let forms = 0;
  for (const conversion of [
    "Klara Project | Subscribe to Clarity: Clarity | Monthly newsletter signup",
    "Other form",
  ]) {
    const saved = await trackNewsletterSignup(email, async () => "42",
      () => fakeClient(async (id: string, payload: unknown) => {
        assert.deepEqual(payload, { properties: { engagement_source: ";newsletter" } });
        tagged++;
        return { id };
      }, { hs_marketable_status: "true", recent_conversion_event_name: conversion }),
      async () => { forms++; return true; });
    assert.equal(saved, true);
    assert.equal(forms, tagged - 1);
  }
  assert.equal(tagged, 2);
});

test("do not submit suppressed addresses to the marketing form", async () => {
  for (const key of ["hs_email_optout", "hs_email_optout_1752326372",
    "hs_email_bad_address", "hs_email_quarantined", "hs_email_hard_bounce_reason_enum"]) {
    const saved = await trackNewsletterSignup(email, async () => "42",
      () => fakeClient(fail, { [key]: "true" }), fail);
    assert.equal(saved, false);
  }
});

test("an existing website signup gets the marketing form once, preserving the tag", async () => {
  let count = 0;
  for (const status of ["false", "true"]) {
    const saved = await trackNewsletterSignup(email, async () => "42",
      () => fakeClient(fail, { engagement_source: "donation;newsletter", hs_marketable_status: status }),
      async () => { count++; return true; });
    assert.equal(saved, true);
  }
  assert.equal(count, 1);
});
