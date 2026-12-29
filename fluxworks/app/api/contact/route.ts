import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { buildContactEmailHtml, parseContactPayload } from "@/lib/contact";
import { isRateLimited } from "@/lib/rate-limit";

function getClientKey(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") || "unknown";
}

export async function POST(request: Request) {
  try {
    if (isRateLimited(getClientKey(request))) {
      return NextResponse.json({ error: "Too many requests. Please wait a few minutes and try again." }, { status: 429 });
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: "The request body must be valid JSON." }, { status: 400 });
    }
    const parsed = parseContactPayload(body);
    if (!parsed.ok) {
      return NextResponse.json({ error: parsed.error }, { status: 400 });
    }

    const emailUser = process.env.EMAIL_USER;
    const emailPass = process.env.EMAIL_PASS;
    if (!emailUser || !emailPass) {
      console.error("Contact email is not configured");
      return NextResponse.json(
        { error: "Contact email is not configured on the server. Write to support@fluxwork.in." },
        { status: 503 },
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: emailUser,
        pass: emailPass,
      },
    });

    await transporter.sendMail({
      from: emailUser,
      to: process.env.CONTACT_TO || "fluxworks.it@gmail.com",
      replyTo: parsed.data.email,
      subject: `New Contact Form Submission from ${parsed.data.name} - ${parsed.data.businessName}`,
      html: buildContactEmailHtml(parsed.data),
    });

    return NextResponse.json({ message: "Email sent successfully" }, { status: 200 });
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }
}
