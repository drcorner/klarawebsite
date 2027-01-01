import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import express from "express";
import type { AddressInfo } from "node:net";
import type { Server } from "node:http";
import { serveStatic } from "./static";

let server: Server;
let base: string;
const dist = fs.mkdtempSync(path.join(os.tmpdir(), "klara-static-"));
const get = (address: string, init?: RequestInit) => fetch(base + address, { redirect: "manual", ...init });

before(async () => {
  const write = (file: string, text: string) => {
    fs.mkdirSync(path.dirname(path.join(dist, file)), { recursive: true });
    fs.writeFileSync(path.join(dist, file), text);
  };
  write("pages/pages.json", JSON.stringify({
    "/": "home.html", "/clarity": "clarity.html", "/clarity/january-2027": "issue.html", "/404": "404.html",
  }));
  write("pages/home.html", "HOME");
  write("pages/clarity.html", "CLARITY");
  write("pages/issue.html", "ISSUE");
  write("pages/404.html", "MISSING");
  write("public/robots.txt", "User-agent: *");
  write("public/assets/app-abc123.js", "1");

  const app = express();
  serveStatic(app, dist);
  await new Promise<void>((ready) => { server = app.listen(0, ready); });
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});

after(() => {
  server.close();
  fs.rmSync(dist, { recursive: true });
});

test("each page is sent finished", async () => {
  for (const [address, text] of [
    ["/", "HOME"], ["/clarity", "CLARITY"], ["/clarity/january-2027", "ISSUE"], ["/clarity?utm_source=email", "CLARITY"],
  ]) {
    const res = await get(address);
    assert.equal(res.status, 200, address);
    assert.match(res.headers.get("content-type") ?? "", /text\/html/);
    assert.equal(await res.text(), text);
  }
});

test("unknown addresses are real 404s", async () => {
  for (const address of ["/nope", "/clarity/nope", "/404", "/.env", "//evil.example/"]) {
    const res = await get(address);
    assert.equal(res.status, 404, address);
    assert.equal(await res.text(), "MISSING");
  }
  const api = await get("/api/nope");
  assert.equal(api.status, 404);
  assert.deepEqual(await api.json(), { error: "Not found" });
});

test("other spellings of a page redirect to its one address", async () => {
  for (const [from, to] of [
    ["/clarity/", "/clarity"], ["/Clarity", "/clarity"], ["/index.html", "/"], ["/clarity/?a=B", "/clarity?a=B"],
  ]) {
    const res = await get(from);
    assert.equal(res.status, 301, from);
    assert.equal(res.headers.get("location"), to);
  }
});

test("files are served, and only hashed assets are cached for good", async () => {
  const robots = await get("/robots.txt");
  assert.match(robots.headers.get("content-type") ?? "", /text\/plain/);
  assert.doesNotMatch(robots.headers.get("cache-control") ?? "", /immutable/);
  assert.match((await get("/assets/app-abc123.js")).headers.get("cache-control") ?? "", /immutable/);
});
