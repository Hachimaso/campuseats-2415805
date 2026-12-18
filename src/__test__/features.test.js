import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { formatRemaining } from "../features.js";

describe("formatRemaining (Daily Special countdown)", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-18T12:00:00Z"));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("formats 2 hours 5 minutes remaining", () => {
    const endsAt = Date.now() + (2 * 60 * 60 + 5 * 60) * 1000;
    expect(formatRemaining(endsAt)).toBe("2h 5m 0s remaining");
  });

  it("formats under 1 minute remaining", () => {
    const endsAt = Date.now() + 45 * 1000;
    expect(formatRemaining(endsAt)).toBe("0h 0m 45s remaining");
  });

  it('returns "Offer ended" when the time has already passed', () => {
    const endsAt = Date.now() - 10 * 1000;
    expect(formatRemaining(endsAt)).toBe("Offer ended");
  });
});
