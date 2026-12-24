import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { createServer, type Server } from "http";
import type { AddressInfo } from "net";
import { inspect } from "util";
import express from "express";
import pg from "pg";
import sgMail from "@sendgrid/mail";
import { PGlite } from "@electric-sql/pglite";

// An in-memory Postgres stands in for the real one. Nothing here can reach a
// configured database or mail account.
process.env.DATABASE_URL = "postgres://test.invalid/test";
process.env.SENDGRID_API_KEY = "SG.test";
process.env.SENDGRID_SENDER_EMAIL = "sender@example.org";
delete process.env.STRIPE_SECRET_KEY;

const memory = new PGlite();
pg.Pool.prototype.query = async function (query: any, params: any[]) {
  return memory.query(query.text, params, {
    rowMode: query.rowMode,
    parsers: { 1114: (value: string) => value },
  });
} as any;

const mailed: { to: string; code: string; tracking: any }[] = [];
let mailError: Error | undefined;
sgMail.send = (async (msg: any) => {
  mailed.push({ to: msg.to, code: /code is: (\d{6})/.exec(msg.text)![1], tracking: msg.trackingSettings });
  if (mailError) throw Object.assign(mailError, { config: { data: JSON.stringify(msg) } });
}) as any;

const logged: string[] = [];
for (const level of ["log", "info", "warn", "error"] as const) {
  console[level] = (...args: unknown[]) => {
    logged.push(args.map((arg) => (typeof arg === "string" ? arg : inspect(arg, { depth: 10 }))).join(" "));
  };
}

let server: Server;
const post = (path: string, body: object) =>
  fetch(`http://127.0.0.1:${(server.address() as AddressInfo).port}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
const rows = async () =>
  (await memory.query<{ id: string; email: string; code: string }>(
    "SELECT id, email, code FROM verification_codes ORDER BY email",
  )).rows;

before(async () => {
  // Same fault as production: the default is text, not a function call.
  await memory.exec(`
    CREATE TABLE verification_codes (
      id VARCHAR(255) PRIMARY KEY DEFAULT 'gen_random_uuid()',
      email TEXT NOT NULL, code TEXT NOT NULL, expires_at TIMESTAMP NOT NULL
    );
    INSERT INTO verification_codes (email, code, expires_at)
      VALUES ('stuck@example.org', '000000', now());
  `);
  const { registerRoutes } = await import("./routes");
  const app = express();
  app.use(express.json());
  server = createServer(app);
  await registerRoutes(server, app);
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
});

after(async () => {
  server?.close();
  await memory.close();
});

test("codes can be requested repeatedly for different emails", async () => {
  const emails = ["a@example.org", "b@example.org", "c@example.org"];
  for (const email of [...emails, ...emails]) {
    assert.equal((await post("/api/donor/send-code", { email })).status, 200);
  }
  const saved = (await rows()).filter((row) => row.email !== "stuck@example.org");
  assert.deepEqual(saved.map((row) => row.email), emails);
  assert.equal(new Set(saved.map((row) => row.id)).size, 3);
  for (const row of saved) {
    assert.match(row.id, /^[0-9a-f-]{36}$/);
    assert.match(row.code, /^[1-9]\d{5}$/);
    // The newest mailed code is the one that works.
    assert.equal(mailed.filter((mail) => mail.to === row.email).at(-1)!.code, row.code);
  }
});

test("mail goes out without SendGrid's link and open tracking", () => {
  const { tracking } = mailed.at(-1)!;
  assert.equal(tracking.clickTracking.enable, false);
  assert.equal(tracking.openTracking.enable, false);
});

test("no code reaches the logs, even when a step fails", async () => {
  const email = "d@example.org";
  mailError = new Error("socket hang up");
  // The donor is told when the email could not be sent.
  assert.equal((await post("/api/donor/send-code", { email })).status, 502);
  mailError = undefined;

  const { code } = mailed.at(-1)!;
  const wrong = code === "123456" ? "654321" : "123456";
  assert.equal((await post("/api/donor/verify-code", { email, code: wrong })).status, 400);
  // The right code is accepted and used up; Stripe is not configured, so the request then fails.
  assert.equal((await post("/api/donor/verify-code", { email, code })).status, 500);
  assert.ok(!(await rows()).some((row) => row.email === email));

  // A rejected insert: Postgres quotes the whole row in the error detail.
  await memory.exec("ALTER TABLE verification_codes ADD CONSTRAINT refuse CHECK (email <> 'e@example.org')");
  assert.equal((await post("/api/donor/send-code", { email: "e@example.org" })).status, 500);

  const output = logged.join("\n");
  assert.match(output, /socket hang up/);
  assert.match(output, /refuse/);
  assert.doesNotMatch(output, /\b\d{6}\b/);
});
