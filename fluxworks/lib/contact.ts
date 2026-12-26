export type ContactPayload = {
  name: string;
  businessName: string;
  phone: string;
  email: string;
  product: string;
  message: string;
};

export const CONTACT_PRODUCTS = [
  "ERP",
  "POS billing app",
  "Complete Invoicing app",
  "Warehouse management software",
  "CRM",
  "Smart Delivery App",
  "HR and Payroll",
  "Online medical consultation app",
  "Retail solutions",
  "Business automation",
  "Pharmacy management suite",
  "Warehouse management suite",
] as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_SHORT = 120;
const MAX_MESSAGE = 4000;
const ALLOWED_PRODUCTS = new Set<string>(CONTACT_PRODUCTS);

function asTrimmedString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function parseContactPayload(body: unknown):
  | { ok: true; data: ContactPayload }
  | { ok: false; error: string } {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "Invalid request body" };
  }

  const input = body as Record<string, unknown>;
  const data: ContactPayload = {
    name: asTrimmedString(input.name),
    businessName: asTrimmedString(input.businessName),
    phone: asTrimmedString(input.phone),
    email: asTrimmedString(input.email),
    product: asTrimmedString(input.product),
    message: asTrimmedString(input.message),
  };

  if (!data.name || data.name.length > MAX_SHORT) {
    return { ok: false, error: "Name is required" };
  }
  if (!data.businessName || data.businessName.length > MAX_SHORT) {
    return { ok: false, error: "Business name is required" };
  }
  if (!data.email || data.email.length > MAX_SHORT || !EMAIL_PATTERN.test(data.email)) {
    return { ok: false, error: "A valid email is required" };
  }
  if (data.phone.length > MAX_SHORT) {
    return { ok: false, error: "Phone number is too long" };
  }
  if (data.product && !ALLOWED_PRODUCTS.has(data.product)) {
    return { ok: false, error: "Select a product from the list" };
  }
  if (!data.message || data.message.length > MAX_MESSAGE) {
    return { ok: false, error: "Message is required" };
  }

  return { ok: true, data };
}

export function buildContactEmailHtml(data: ContactPayload) {
  const phone = data.phone || "Not provided";
  const product = data.product || "None selected";

  return `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
        <p><strong>Business Name:</strong> ${escapeHtml(data.businessName)}</p>
        <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
        <p><strong>Product Interested In:</strong> ${escapeHtml(product)}</p>
        <br />
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(data.message).replace(/\n/g, "<br>")}</p>
      `;
}
