import { describe, it, expect } from "vitest";
import { field, isEmail, isHttpUrl, readJsonObject } from "@/lib/validation";

describe("validation helpers", () => {
  describe("field()", () => {
    it("trims and clamps string length to max", () => {
      expect(field("  hello  ", 10)).toBe("hello");
      expect(field("abcdefghijk", 5)).toBe("abcde");
    });

    it("returns empty string for non-string values", () => {
      expect(field(null, 10)).toBe("");
      expect(field(undefined, 10)).toBe("");
      expect(field(12345, 10)).toBe("");
      expect(field({}, 10)).toBe("");
    });
  });

  describe("isEmail()", () => {
    it("accepts valid email addresses", () => {
      expect(isEmail("hello@veridic.in")).toBe(true);
      expect(isEmail("teacher@school.edu.in")).toBe(true);
      expect(isEmail("user+tag@domain.co")).toBe(true);
    });

    it("rejects invalid email formats", () => {
      expect(isEmail("not-an-email")).toBe(false);
      expect(isEmail("missing@domain")).toBe(false);
      expect(isEmail("@nodomain.com")).toBe(false);
      expect(isEmail("spaces in@email.com")).toBe(false);
    });
  });

  describe("isHttpUrl()", () => {
    it("accepts valid http and https URLs", () => {
      expect(isHttpUrl("https://github.com/veridic")).toBe(true);
      expect(isHttpUrl("http://localhost:3000")).toBe(true);
      expect(isHttpUrl("https://shikshak-website.vercel.app/demo")).toBe(true);
    });

    it("rejects non-http protocols or invalid URLs", () => {
      expect(isHttpUrl("ftp://files.example.com")).toBe(false);
      expect(isHttpUrl("javascript:alert(1)")).toBe(false);
      expect(isHttpUrl("not a url")).toBe(false);
      expect(isHttpUrl("/relative/path")).toBe(false);
    });
  });

  describe("readJsonObject()", () => {
    it("parses valid JSON object from request", async () => {
      const req = new Request("http://localhost", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: "Ramesh", email: "ramesh@school.in" }),
      });
      const data = await readJsonObject(req);
      expect(data).toEqual({ name: "Ramesh", email: "ramesh@school.in" });
    });

    it("returns null for non-object JSON bodies", async () => {
      const reqArray = new Request("http://localhost", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify([1, 2, 3]),
      });
      expect(await readJsonObject(reqArray)).toBeNull();

      const reqString = new Request("http://localhost", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify("just a string"),
      });
      expect(await readJsonObject(reqString)).toBeNull();
    });

    it("returns null for malformed JSON", async () => {
      const reqInvalid = new Request("http://localhost", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: "{ invalid json",
      });
      expect(await readJsonObject(reqInvalid)).toBeNull();
    });
  });
});
