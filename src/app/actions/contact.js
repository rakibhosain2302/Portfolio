"use server";

import { headers } from "next/headers";
import { site } from "../../lib/site";

/*
 * Contact form → email, sent through Resend's HTTP API.
 *
 * Environment (.env.local locally, Project Settings → Environment Variables on Vercel):
 *   RESEND_API_KEY     required   re_... key from https://resend.com/api-keys
 *   CONTACT_TO_EMAIL   optional   inbox that receives messages (default: site.email)
 *   RESEND_FROM        optional   sender, e.g. "Portfolio <hello@your-domain.com>"
 *                                 (default: Resend's test sender onboarding@resend.dev,
 *                                 which only delivers to your own Resend account email)
 */

const LIMITS = { name: 100, email: 200, subject: 150, message: 5000 };
const MIN_MESSAGE = 10;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Best-effort spam brake: 3 messages per 10 minutes per IP.
// Lives in server memory, so on serverless it is per instance — good enough
// to stop a bot hammering the form, not a hard guarantee.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 3;
const hits = new Map();

function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // never grow without bound
  return false;
}

const escapeHtml = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const clean = (v) => (typeof v === "string" ? v.trim() : "");

export async function sendContactMessage(_prevState, formData) {
  const values = {
    name: clean(formData.get("name")),
    email: clean(formData.get("email")),
    subject: clean(formData.get("subject")),
    message: clean(formData.get("message")),
  };

  // Honeypot: a hidden field people never see. Bots fill it → pretend success.
  if (clean(formData.get("company"))) {
    return { status: "success", message: "Thanks! Your message has been sent.", values: {} };
  }

  const fieldErrors = {};
  if (!values.name) fieldErrors.name = "Please enter your name.";
  else if (values.name.length > LIMITS.name) fieldErrors.name = "Name is too long.";

  if (!EMAIL_RE.test(values.email) || values.email.length > LIMITS.email)
    fieldErrors.email = "Please enter a valid email address.";

  if (values.subject.length > LIMITS.subject) fieldErrors.subject = "Subject is too long.";

  if (values.message.length < MIN_MESSAGE)
    fieldErrors.message = `Please write at least ${MIN_MESSAGE} characters.`;
  else if (values.message.length > LIMITS.message)
    fieldErrors.message = `Please keep it under ${LIMITS.message} characters.`;

  if (Object.keys(fieldErrors).length) {
    return { status: "error", message: "Please fix the highlighted fields.", fieldErrors, values };
  }

  const h = await headers();
  const ip = (h.get("x-forwarded-for") || "").split(",")[0].trim() || h.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) {
    return {
      status: "error",
      message: "You've sent a few messages already. Please try again in a few minutes.",
      values,
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY is not set — message not sent.");
    return {
      status: "error",
      message: `Sorry, the form isn't available right now. Please email me at ${site.email}.`,
      values,
    };
  }

  const subject = values.subject || "Portfolio enquiry";
  const text = `${values.message}\n\n— ${values.name} <${values.email}>`;
  const html = `
    <div style="font-family:system-ui,-apple-system,Segoe UI,sans-serif;font-size:15px;line-height:1.6;color:#111">
      <p style="margin:0 0 4px;color:#666;font-size:13px">New message from your portfolio</p>
      <h2 style="margin:0 0 16px;font-size:18px">${escapeHtml(subject)}</h2>
      <p style="white-space:pre-wrap;margin:0 0 20px">${escapeHtml(values.message)}</p>
      <p style="margin:0;color:#444"><strong>${escapeHtml(values.name)}</strong><br>
        <a href="mailto:${escapeHtml(values.email)}">${escapeHtml(values.email)}</a></p>
    </div>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.RESEND_FROM || "Portfolio Contact <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO_EMAIL || site.email],
        reply_to: values.email, // hitting "Reply" answers the visitor directly
        subject: `[Portfolio] ${subject}`,
        text,
        html,
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!res.ok) {
      console.error("[contact] Resend error", res.status, await res.text().catch(() => ""));
      throw new Error(`Resend responded ${res.status}`);
    }
  } catch (err) {
    console.error("[contact] send failed:", err);
    return {
      status: "error",
      message: `Sorry, something went wrong while sending. Please try again or email me at ${site.email}.`,
      values,
    };
  }

  return {
    status: "success",
    message: "Thanks! Your message has been sent — I'll get back to you soon.",
    values: {},
  };
}
