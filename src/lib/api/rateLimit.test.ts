import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  createSlidingWindowRateLimiter,
  getClientIdentifier,
} from "./rateLimit.ts";

describe("rateLimit", () => {
  it("extracts client IP safely from forwarding headers", () => {
    const forwarded = new Headers({
      "x-forwarded-for": "203.0.113.10, 10.0.0.1",
    });
    assert.equal(getClientIdentifier(forwarded), "203.0.113.10");

    const realIp = new Headers({ "x-real-ip": "198.51.100.7" });
    assert.equal(getClientIdentifier(realIp), "198.51.100.7");

    assert.equal(getClientIdentifier(new Headers()), "local");
  });

  it("enforces sliding-window limit and resets after window expires", () => {
    const limiter = createSlidingWindowRateLimiter();
    const config = { limit: 2, windowMs: 10_000 };

    const first = limiter.check("dictionary:1.2.3.4", config, 1_000);
    assert.equal(first.allowed, true);
    assert.equal(first.remaining, 1);

    const second = limiter.check("dictionary:1.2.3.4", config, 2_000);
    assert.equal(second.allowed, true);
    assert.equal(second.remaining, 0);

    const blocked = limiter.check("dictionary:1.2.3.4", config, 5_000);
    assert.equal(blocked.allowed, false);
    assert.equal(blocked.remaining, 0);
    assert.equal(blocked.retryAfterSeconds, 6);

    // Other client keys remain unaffected
    const otherIp = limiter.check("dictionary:5.6.7.8", config, 5_000);
    assert.equal(otherIp.allowed, true);

    // First request at 1_000 expires after 11_000
    const afterExpiry = limiter.check("dictionary:1.2.3.4", config, 11_001);
    assert.equal(afterExpiry.allowed, true);
  });
});
