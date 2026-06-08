import { Resend } from "resend";
import { site } from "@/lib/site";
import type { LeadInput } from "@/lib/validation";

// Lazily create the client so a missing key fails loudly only when sending.
function getResend(): Resend {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error("RESEND_API_KEY is not set");
  return new Resend(key);
}

const FROM = process.env.EMAIL_FROM ?? "O'KEREI <onboarding@resend.dev>";
const ADMIN = process.env.ADMIN_EMAIL ?? "";
const BRAND = "#e2483d";
const NAVY = "#0f1e3d";

function shell(title: string, body: string): string {
  return `<!doctype html><html><body style="margin:0;background:#fdfaf5;font-family:Arial,Helvetica,sans-serif;color:${NAVY}">
  <div style="max-width:560px;margin:0 auto;padding:32px 24px">
    <div style="font-size:22px;font-weight:800;color:${NAVY}">O'KEREI</div>
    <div style="font-size:13px;color:#5b6781;margin-bottom:24px">${site.tagline}</div>
    <div style="background:#fff;border:1px solid #ece2d2;border-radius:16px;padding:24px">
      <h1 style="margin:0 0 16px;font-size:20px;color:${NAVY}">${title}</h1>
      ${body}
    </div>
    <div style="font-size:12px;color:#5b6781;margin-top:20px">
      ${site.addressFull} · <a href="${site.phonePrimaryHref}" style="color:${BRAND}">${site.phonePrimary}</a>
    </div>
  </div></body></html>`;
}

function row(label: string, value: string): string {
  return `<tr>
    <td style="padding:6px 0;color:#5b6781;font-size:14px;width:120px">${label}</td>
    <td style="padding:6px 0;color:${NAVY};font-size:14px;font-weight:600">${value}</td>
  </tr>`;
}

/**
 * Send the admin notification + the customer confirmation for a trial-lesson lead.
 * Throws if RESEND_API_KEY / ADMIN_EMAIL are misconfigured or the API rejects.
 */
export async function sendLeadEmails(lead: LeadInput): Promise<void> {
  if (!ADMIN) throw new Error("ADMIN_EMAIL is not set");
  const resend = getResend();

  const adminBody = `<table style="border-collapse:collapse;width:100%">
    ${row("Имя", lead.name)}
    ${row("Телефон", lead.phone)}
    ${row("Email", lead.email)}
    ${row("Курс", lead.course)}
    ${row("Время", new Date().toLocaleString("ru-RU"))}
  </table>`;

  const customerBody = `<p style="font-size:15px;line-height:1.6;margin:0 0 12px">
      Здравствуйте, ${lead.name}!</p>
    <p style="font-size:15px;line-height:1.6;margin:0 0 12px">
      Спасибо за заявку на бесплатный пробный урок в O'KEREI. Мы получили её и
      свяжемся с вами в ближайшее время, чтобы подобрать удобное время и филиал.</p>
    <table style="border-collapse:collapse;width:100%;margin-top:8px">
      ${row("Выбранный курс", lead.course)}
      ${row("Ваш телефон", lead.phone)}
    </table>
    <p style="font-size:14px;line-height:1.6;margin:16px 0 0;color:#5b6781">
      Если хотите ускорить — напишите нам в WhatsApp: ${site.whatsapp}.</p>`;

  // Admin notification
  await resend.emails.send({
    from: FROM,
    to: ADMIN,
    replyTo: lead.email,
    subject: `Новая заявка на пробный урок — ${lead.name}`,
    html: shell("Новая заявка на пробный урок", adminBody),
  });

  // Customer confirmation
  await resend.emails.send({
    from: FROM,
    to: lead.email,
    subject: "Ваша заявка в O'KEREI принята",
    html: shell("Заявка принята ✦", customerBody),
  });
}
