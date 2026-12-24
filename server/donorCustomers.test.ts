import { test } from "node:test";
import assert from "node:assert/strict";
import type Stripe from "stripe";
import {
  findDonorCustomerIds,
  listDonorCharges,
  listDonorSubscriptions,
  stripeTestKeyNames,
} from "./donorCustomers";

async function* each<T>(items: T[]) { yield* items; }

const customers = [
  { id: "cus_1", email: "donor@example.org" },
  { id: "cus_2", email: "donor@example.org" },
  { id: "cus_3", email: "Donor@Example.org" },
  { id: "cus_4", email: "other-donor@example.org" },
];
const charges = Array.from({ length: 30 }, (_, i) => ({ id: `ch_${i}`, customer: i % 2 ? "cus_1" : "cus_3", created: i }));
const subs = [
  { id: "sub_1", customer: "cus_1", created: 1 },
  { id: "sub_2", customer: "cus_2", created: 2 },
];
const stripe = {
  customers: {
    // Like Stripe: list matches capitals exactly, search does not.
    list: ({ email }: any) => each(customers.filter((c) => c.email === email)),
    // Loose on purpose, to prove that near matches are dropped.
    search: () => each(customers),
  },
  charges: {
    list: ({ customer, created }: any) =>
      each(charges.filter((c) => c.customer === customer && c.created >= (created?.gte ?? 0))),
  },
  subscriptions: { list: ({ customer }: any) => each(subs.filter((s) => s.customer === customer)) },
} as unknown as Stripe;

test("finds every customer for the email, whatever the capitals, and nobody else's", async () => {
  assert.deepEqual(await findDonorCustomerIds(stripe, " DONOR@example.org "), ["cus_1", "cus_2", "cus_3"]);
  assert.deepEqual(await findDonorCustomerIds(stripe, "nobody@example.org"), []);
});

test("combines gifts across customers, newest first, without a 20-gift limit", async () => {
  const found = await listDonorCharges(stripe, ["cus_1", "cus_3"]);
  assert.equal(found.length, 30);
  assert.equal(found[0].id, "ch_29");
  assert.equal((await listDonorCharges(stripe, ["cus_1", "cus_3"], { gte: 25 })).length, 5);
  assert.deepEqual((await listDonorSubscriptions(stripe, ["cus_1", "cus_2"])).map((s) => s.id), ["sub_2", "sub_1"]);
});

test("spots Stripe test keys", () => {
  assert.deepEqual(stripeTestKeyNames({ STRIPE_SECRET_KEY: "sk_test_x", STRIPE_PUBLISHABLE_KEY: "pk_live_x" }), ["STRIPE_SECRET_KEY"]);
  assert.deepEqual(stripeTestKeyNames({ STRIPE_SECRET_KEY: "rk_live_x", STRIPE_PUBLISHABLE_KEY: "pk_live_x" }), []);
});
