import { describe, expect, it } from "vitest";
import { formatUSPhone, isCompleteUSPhone, normalizeUSPhoneDigits } from "@/lib/phone";

describe("formatUSPhone", () => {
  it("formats a full number", () => {
    expect(formatUSPhone("3477304050")).toBe("(347) 730-4050");
    expect(formatUSPhone("(347) 730-4050")).toBe("(347) 730-4050");
  });

  it("strips a leading US country code", () => {
    expect(normalizeUSPhoneDigits("13477304050")).toBe("3477304050");
  });

  it("detects complete numbers", () => {
    expect(isCompleteUSPhone("(347) 730-4050")).toBe(true);
    expect(isCompleteUSPhone("(347) 730")).toBe(false);
  });
});