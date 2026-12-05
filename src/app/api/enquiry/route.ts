import { NextResponse } from "next/server";

type EnquiryPayload = {
  name?: string;
  business?: string;
  phone?: string;
  email?: string;
  service?: string;
  budget?: string;
  message?: string;
  website?: string; // honeypot
};

function clean(value: unknown) {
  return typeof value === "string" ? value.trim().slice(0, 4000) : "";
}

export async function POST(request: Request) {
  let payload: EnquiryPayload;

  try {
    payload = (await request.json()) as EnquiryPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body." },
      { status: 400 },
    );
  }

  // Honeypot: silently accept obvious bots.
  if (clean(payload.website)) {
    return NextResponse.json({ ok: true });
  }

  const name = clean(payload.name);
  const phone = clean(payload.phone);
  const message = clean(payload.message);

  if (name.length < 2 || phone.replace(/\D/g, "").length < 10 || message.length < 10) {
    return NextResponse.json(
      { ok: false, error: "Please check your name, phone and message." },
      { status: 400 },
    );
  }

  const webhook = process.env.ENQUIRY_WEBHOOK_URL;
  if (!webhook) {
    // No destination configured yet. The form falls back to email/WhatsApp.
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        error: "Enquiry delivery is not configured yet.",
      },
      { status: 503 },
    );
  }

  try {
    const response = await fetch(webhook, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.ENQUIRY_WEBHOOK_SECRET
          ? { Authorization: `Bearer ${process.env.ENQUIRY_WEBHOOK_SECRET}` }
          : {}),
      },
      body: JSON.stringify({
        name,
        business: clean(payload.business),
        phone,
        email: clean(payload.email),
        service: clean(payload.service),
        budget: clean(payload.budget),
        message,
        source: "apsollutions.in",
        submittedAt: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      throw new Error(`Webhook responded with ${response.status}`);
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Enquiry delivery failed:", error);
    return NextResponse.json(
      {
        ok: false,
        configured: true,
        error: "We couldn't send your enquiry right now.",
      },
      { status: 502 },
    );
  }
}
