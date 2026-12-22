import { NextResponse } from "next/server";
import { contactOptions } from "@/content/site";

/**
 * Upit iz kontakt forme → mail preko Resenda.
 * Env: RESEND_API_KEY, CONTACT_TO_EMAIL (kamo stiže), RESEND_FROM (pošiljatelj;
 * bez verificirane domene u Resendu radi samo onboarding@resend.dev, i to samo
 * prema mailu vlasnika Resend računa).
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const pickFrom = (list: string[], v: unknown) => (typeof v === "string" && list.includes(v) ? v : "");

export async function POST(req: Request) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) {
    console.error("contact: RESEND_API_KEY or CONTACT_TO_EMAIL is not set");
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  // Botovi: popune skriveno polje ili pošalju formu prebrzo. Glumi uspjeh.
  const elapsed = Number(body.elapsed ?? 0);
  if (body.website || elapsed < 2500) return NextResponse.json({ ok: true });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) return NextResponse.json({ error: "rate_limited" }, { status: 429 });

  const name = String(body.name ?? "").trim().slice(0, 120);
  const email = String(body.email ?? "").trim().slice(0, 200);
  const company = String(body.company ?? "").trim().slice(0, 160);
  const details = String(body.details ?? "").trim().slice(0, 5000);
  const types = Array.isArray(body.type) ? body.type.filter((t) => contactOptions.type.includes(t)) : [];
  const budget = pickFrom(contactOptions.budget, body.budget);
  const timeline = pickFrom(contactOptions.timeline, body.timeline);

  const errors: Record<string, string> = {};
  if (!name) errors.name = "required";
  if (!EMAIL_RE.test(email)) errors.email = "invalid";
  if (details.length < 10) errors.details = "too_short";
  if (Object.keys(errors).length) return NextResponse.json({ error: "invalid", fields: errors }, { status: 422 });

  const rows: [string, string][] = [
    ["Name", name],
    ["Email", email],
    ["Company", company],
    ["Project", types.join(", ")],
    ["Budget", budget],
    ["Timeline", timeline],
  ].filter(([, v]) => v) as [string, string][];

  const html = `<div style="font-family:system-ui,sans-serif;font-size:15px;line-height:1.55;color:#0e0e0e">
<h2 style="margin:0 0 16px;font-size:20px">New project inquiry</h2>
<table style="border-collapse:collapse;margin-bottom:20px">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:4px 16px 4px 0;color:#7a766f;font-size:13px;text-transform:uppercase;letter-spacing:1px">${k}</td><td style="padding:4px 0;font-weight:600">${esc(v)}</td></tr>`,
    )
    .join("")}</table>
<div style="white-space:pre-wrap;padding:16px;border-radius:12px;background:#f2f1ee">${esc(details)}</div>
<p style="color:#7a766f;font-size:13px">Reply to this email to answer ${esc(name)} directly.</p>
</div>`;
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${details}`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.RESEND_FROM || "dumancic.dev <onboarding@resend.dev>",
      to: [to],
      reply_to: email,
      subject: `New inquiry — ${name}${types.length ? ` · ${types.join(", ")}` : ""}`,
      html,
      text,
    }),
  });

  if (!res.ok) {
    console.error("contact: resend failed", res.status, await res.text().catch(() => ""));
    return NextResponse.json({ error: "send_failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
