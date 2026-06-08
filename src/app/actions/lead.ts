"use server";

import { leadSchema } from "@/lib/validation";

export type LeadState = {
  ok: boolean;
  message: string;
  fieldErrors?: Record<string, string>;
};

// Naive in-memory rate limit (per server instance). Replace with Upstash/Redis in prod.
const hits = new Map<string, { count: number; ts: number }>();
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 5;

function rateLimited(key: string): boolean {
  const now = Date.now();
  const entry = hits.get(key);
  if (!entry || now - entry.ts > WINDOW_MS) {
    hits.set(key, { count: 1, ts: now });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_PER_WINDOW;
}

export async function submitLead(
  _prev: LeadState,
  formData: FormData,
): Promise<LeadState> {
  const raw = {
    name: formData.get("name"),
    phone: formData.get("phone"),
    course: formData.get("course"),
    website: formData.get("website") ?? "",
  };

  const parsed = leadSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const path = issue.path[0];
      if (typeof path === "string" && !fieldErrors[path]) {
        fieldErrors[path] = issue.message;
      }
    }
    return {
      ok: false,
      message: "Проверьте, пожалуйста, поля формы.",
      fieldErrors,
    };
  }

  // Honeypot tripped → pretend success, drop silently.
  if (parsed.data.website) {
    return { ok: true, message: "Спасибо! Мы свяжемся с вами." };
  }

  if (rateLimited(parsed.data.phone)) {
    return {
      ok: false,
      message: "Слишком много попыток. Попробуйте через минуту.",
    };
  }

  // TODO: deliver the lead — Telegram bot / email / CRM / DB.
  // For now we log server-side so the integration point is explicit.
  console.info("[O'KEREI lead]", {
    name: parsed.data.name,
    phone: parsed.data.phone,
    course: parsed.data.course,
    at: new Date().toISOString(),
  });

  return {
    ok: true,
    message: "Спасибо! Мы свяжемся с вами в ближайшее время.",
  };
}
