import assert from "node:assert/strict";
import test from "node:test";
import { buildContactEmailHtml, escapeHtml, parseContactPayload } from "./contact.ts";

test("parseContactPayload accepts a complete submission", () => {
  const result = parseContactPayload({
    name: "Ada Lovelace",
    businessName: "Analytical Engines",
    phone: "+91 90000 00000",
    email: "ada@example.com",
    product: "Retail solutions",
    message: "Please schedule a demonstration.",
  });

  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal(result.data.email, "ada@example.com");
  }
});

test("parseContactPayload rejects missing required fields", () => {
  const result = parseContactPayload({
    name: "Ada Lovelace",
    businessName: "",
    email: "ada@example.com",
    message: "Hello",
  });

  assert.equal(result.ok, false);
});

test("parseContactPayload rejects a product that is not in the catalog", () => {
  const result = parseContactPayload({
    name: "Ada Lovelace",
    businessName: "Analytical Engines",
    email: "ada@example.com",
    product: "Retail Suite",
    message: "Hello",
  });

  assert.equal(result.ok, false);
});

test("parseContactPayload rejects an invalid email", () => {
  const result = parseContactPayload({
    name: "Ada Lovelace",
    businessName: "Analytical Engines",
    email: "not-an-email",
    message: "Hello",
  });

  assert.equal(result.ok, false);
});

test("escapeHtml neutralises markup in contact fields", () => {
  assert.equal(escapeHtml(`<script>alert("x")</script>`), "&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;");
});

test("buildContactEmailHtml escapes submitted message content", () => {
  const html = buildContactEmailHtml({
    name: "Ada",
    businessName: "Engines",
    phone: "",
    email: "ada@example.com",
    product: "",
    message: "<b>urgent</b>",
  });

  assert.match(html, /&lt;b&gt;urgent&lt;\/b&gt;/);
  assert.doesNotMatch(html, /<b>urgent<\/b>/);
});
