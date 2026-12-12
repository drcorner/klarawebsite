import { test } from "node:test";
import assert from "node:assert/strict";
import type { Client } from "@hubspot/api-client";
import { trackNewsletterSignup } from "./hubspotClient";
import { saveNewsletterRequest } from "./newsletter";

const email = "reader@example.org";
const fakeClient = (update: Function) =>
  ({ crm: { contacts: { basicApi: { update } } } }) as unknown as Client;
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
    () => trackNewsletterSignup(email, async () => "42", () => fakeClient(fail)),
    () => trackNewsletterSignup(email, async () => "42", () => fakeClient(async () => null)),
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
