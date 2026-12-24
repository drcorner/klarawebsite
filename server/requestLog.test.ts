import { test } from "node:test";
import assert from "node:assert/strict";
import { requestLogLine } from "./requestLog";

const id = "00000000-0000-4000-8000-000000000001";

test("request logs leave out session ids and response bodies", () => {
  assert.equal(
    requestLogLine("GET", `/api/donor/donations/${id}`, 200, 12, { charges: [{ amount: 500 }] }),
    "GET /api/donor/donations/[id] 200 in 12ms",
  );
  assert.equal(
    requestLogLine("POST", "/api/donor/verify-code", 200, 5, { success: true, sessionId: id }),
    "POST /api/donor/verify-code 200 in 5ms",
  );
});

test("request logs keep the reason for a failure", () => {
  assert.equal(
    requestLogLine("POST", "/api/donor/verify-code", 400, 5, { error: "Invalid or expired code" }),
    "POST /api/donor/verify-code 400 in 5ms :: Invalid or expired code",
  );
});
