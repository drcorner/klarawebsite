import { test } from "node:test";
import assert from "node:assert/strict";
import express from "express";
import type { AddressInfo } from "node:net";
import http from "node:http";
import { redirectWwwToApex } from "./canonicalHost";

async function withServer(run: (port: number) => Promise<void>) {
  const app = express();
  app.use(redirectWwwToApex);
  app.all("*", (_req, res) => { res.send("site"); });
  const server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  try {
    await run((server.address() as AddressInfo).port);
  } finally {
    server.close();
  }
}

// node:http, not fetch: fetch will not let a caller set the Host header.
const request = (port: number, host: string, path: string, method = "GET") =>
  new Promise<{ status: number; location?: string; body: string }>((resolve, reject) => {
    const req = http.request({ port, path, method, headers: { host } }, (res) => {
      let body = "";
      res.on("data", (chunk) => (body += chunk));
      res.on("end", () => resolve({ status: res.statusCode!, location: res.headers.location, body }));
    });
    req.on("error", reject);
    req.end();
  });

test("www address redirects to the bare domain, keeping path and query", async () => {
  await withServer(async (port) => {
    const res = await request(port, "www.klaraproject.org", "/donate?amount=50");
    assert.equal(res.status, 301);
    assert.equal(res.location, "https://klaraproject.org/donate?amount=50");
  });
});

test("host matching ignores case and port", async () => {
  await withServer(async (port) => {
    const res = await request(port, "WWW.KlaraProject.org:443", "/");
    assert.equal(res.status, 301);
    assert.equal(res.location, "https://klaraproject.org/");
  });
});

test("posts to the www address keep their method", async () => {
  await withServer(async (port) => {
    const res = await request(port, "www.klaraproject.org", "/api/stripe/webhook", "POST");
    assert.equal(res.status, 308);
    assert.equal(res.location, "https://klaraproject.org/api/stripe/webhook");
  });
});

test("other hosts are served normally", async () => {
  await withServer(async (port) => {
    for (const host of ["klaraproject.org", "localhost", "a16knjii.up.railway.app", "www.example.org"]) {
      const res = await request(port, host, "/donate");
      assert.equal(res.status, 200, host);
      assert.equal(res.body, "site");
    }
  });
});
