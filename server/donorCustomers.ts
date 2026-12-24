import type Stripe from "stripe";

// A donor can have several Stripe customers, for example from gifts made
// before the site reused customers, or with different capitals in the email.
// Stripe's list filter is case-sensitive and its search is not, but search can
// lag by a minute or more, so use both.
export async function findDonorCustomerIds(stripe: Stripe, email: string): Promise<string[]> {
  const wanted = email.trim().toLowerCase();
  const ids = new Set<string>();
  const add = (customer: Stripe.Customer) => {
    if (customer.email?.trim().toLowerCase() === wanted) ids.add(customer.id);
  };
  for await (const customer of stripe.customers.list({ email: wanted, limit: 100 })) add(customer);
  const quoted = wanted.replace(/[\\"]/g, "\\$&");
  for await (const customer of stripe.customers.search({ query: `email:"${quoted}"`, limit: 100 })) add(customer);
  return Array.from(ids);
}

export async function listDonorCharges(
  stripe: Stripe,
  customers: string[],
  created?: Stripe.RangeQueryParam,
): Promise<Stripe.Charge[]> {
  const charges: Stripe.Charge[] = [];
  for (const customer of customers) {
    for await (const charge of stripe.charges.list({ customer, limit: 100, created })) charges.push(charge);
  }
  return charges.sort((a, b) => b.created - a.created);
}

export async function listDonorSubscriptions(
  stripe: Stripe,
  customers: string[],
): Promise<Stripe.Subscription[]> {
  const subscriptions: Stripe.Subscription[] = [];
  for (const customer of customers) {
    for await (const sub of stripe.subscriptions.list({ customer, status: "all", limit: 100 })) subscriptions.push(sub);
  }
  return subscriptions.sort((a, b) => b.created - a.created);
}

export function customerIdOf(customer: string | { id: string } | null): string | null {
  return typeof customer === "string" ? customer : customer?.id ?? null;
}

// Names of Stripe settings holding test keys. In production these mean the
// site cannot take real donations.
export function stripeTestKeyNames(env: Record<string, string | undefined> = process.env): string[] {
  return ["STRIPE_SECRET_KEY", "STRIPE_PUBLISHABLE_KEY"].filter((name) =>
    /^(sk|rk|pk)_test_/.test(env[name] ?? ""),
  );
}
