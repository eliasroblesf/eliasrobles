import { Redis } from "@upstash/redis";
import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

type ContactPayload = {
  name?: string;
  email?: string;
  organization?: string;
  engagementType?: string;
  location?: string;
  budget?: string;
  timeline?: string;
  message?: string;
  website?: string; // Honeypot field
};

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
    .replace(/\$/g, "&#36;");
}

async function checkRateLimit(ip: string): Promise<boolean> {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (!url || !token) return true;

  try {
    const redis = new Redis({ url, token });
    const key = `er:contact:rl:${ip}`;
    const count = await redis.incr(key);
    if (count === 1) {
      await redis.expire(key, 900); // 15-minute window
    }
    return count <= 5;
  } catch {
    return true;
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as ContactPayload;

    // Honeypot anti-spam trap: silently accept without sending
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true, id: "filtered" });
    }

    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "unknown";

    const allowed = await checkRateLimit(ip);
    if (!allowed) {
      return NextResponse.json(
        {
          error:
            "Too many inquiries submitted. Please wait 15 minutes or email ELIAS@ELIASROBLES.COM directly.",
        },
        { status: 429 }
      );
    }

    const name = (body.name || "").trim();
    const email = (body.email || "").trim();
    const organization = (body.organization || "").trim();
    const engagementType = (body.engagementType || "").trim();
    const location = (body.location || "").trim();
    const budget = (body.budget || "").trim();
    const timeline = (body.timeline || "").trim();
    const message = (body.message || "").trim();

    if (
      !name ||
      !email ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !engagementType ||
      !location ||
      !budget ||
      !timeline ||
      message.length < 5
    ) {
      return NextResponse.json(
        { error: "Please complete all required fields accurately." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Email service is not configured on the server." },
        { status: 500 }
      );
    }

    const resend = new Resend(apiKey);
    const subject = `Consulta desde eliasrobles.com: ${name}${
      organization ? `, ${organization}` : ""
    }`;

    const textBody = [
      `Nueva consulta desde eliasrobles.com/contact`,
      ``,
      `Nombre: ${name}`,
      `Correo: ${email}`,
      `Organización: ${organization || "No especificada"}`,
      `Tipo de Servicio: ${engagementType}`,
      `Ubicación: ${location}`,
      `Presupuesto Estimado: ${budget}`,
      `Plazo Objetivo: ${timeline}`,
      ``,
      `Mensaje:`,
      message,
    ].join("\n");

    const htmlBody = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #111111; max-width: 640px; margin: 0 auto; padding: 24px; border: 1px solid #e4e4e7;">
        <p style="font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase; color: #52525b; margin: 0 0 8px;">eliasrobles.com — Formulario de Contacto</p>
        <h2 style="font-size: 20px; margin: 0 0 20px; color: #111111;">${escapeHtml(subject)}</h2>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 8px 0; border-bottom: 1px solid #e4e4e7; font-weight: 600; width: 170px;">Nombre</td><td style="padding: 8px 0; border-bottom: 1px solid #e4e4e7;">${escapeHtml(name)}</td></tr>
          <tr><td style="padding: 8px 0; border-bottom: 1px solid #e4e4e7; font-weight: 600;">Correo</td><td style="padding: 8px 0; border-bottom: 1px solid #e4e4e7;"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
          <tr><td style="padding: 8px 0; border-bottom: 1px solid #e4e4e7; font-weight: 600;">Organización</td><td style="padding: 8px 0; border-bottom: 1px solid #e4e4e7;">${escapeHtml(organization || "No especificada")}</td></tr>
          <tr><td style="padding: 8px 0; border-bottom: 1px solid #e4e4e7; font-weight: 600;">Tipo de Servicio</td><td style="padding: 8px 0; border-bottom: 1px solid #e4e4e7;">${escapeHtml(engagementType)}</td></tr>
          <tr><td style="padding: 8px 0; border-bottom: 1px solid #e4e4e7; font-weight: 600;">Ubicación</td><td style="padding: 8px 0; border-bottom: 1px solid #e4e4e7;">${escapeHtml(location)}</td></tr>
          <tr><td style="padding: 8px 0; border-bottom: 1px solid #e4e4e7; font-weight: 600;">Presupuesto</td><td style="padding: 8px 0; border-bottom: 1px solid #e4e4e7;">${escapeHtml(budget)}</td></tr>
          <tr><td style="padding: 8px 0; border-bottom: 1px solid #e4e4e7; font-weight: 600;">Plazo</td><td style="padding: 8px 0; border-bottom: 1px solid #e4e4e7;">${escapeHtml(timeline)}</td></tr>
        </table>
        <div style="margin-top: 20px; padding: 16px; background-color: #fafafa; border: 1px solid #e4e4e7;">
          <p style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.14em; color: #52525b; margin: 0 0 8px; font-weight: 600;">Mensaje</p>
          <p style="margin: 0; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${escapeHtml(message)}</p>
        </div>
      </div>
    `;

    const { data, error } = await resend.emails.send({
      from: "Formulario eliasrobles.com <no-reply@eliasrobles.com>",
      to: ["elias@eliasrobles.com"],
      replyTo: email,
      subject,
      text: textBody,
      html: htmlBody,
    });

    if (error) {
      return NextResponse.json(
        { error: error.message || "Email provider rejected the request." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      id: data?.id || "sent",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process your inquiry right now." },
      { status: 500 }
    );
  }
}
