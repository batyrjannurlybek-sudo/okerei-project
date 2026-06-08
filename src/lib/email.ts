import { Resend } from "resend";
import { site } from "@/lib/site";
import type { LeadInput } from "@/lib/validation";

// Lazily create the client so a missing key fails loudly only when sending.
function getResend(): Resend {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error("RESEND_API_KEY is not set");
  return new Resend(key);
}

// Strip surrounding quotes — pasting `EMAIL_FROM="Name <a@b.c>"` into a host
// dashboard (e.g. Vercel) keeps the quotes literally and breaks Resend's `from`.
function envClean(v: string | undefined): string {
  const s = (v ?? "").trim();
  const wrapped =
    s.length >= 2 &&
    ((s[0] === '"' && s.at(-1) === '"') || (s[0] === "'" && s.at(-1) === "'"));
  return wrapped ? s.slice(1, -1).trim() : s;
}

const FROM = envClean(process.env.EMAIL_FROM) || "O'KEREI <onboarding@resend.dev>";
const ADMIN = envClean(process.env.ADMIN_EMAIL);

/* ---- brand tokens (mirror src/app/globals.css) ---- */
const C = {
  navy: "#0f1e3d",
  navy700: "#16294f",
  coral: "#e2483d",
  coral400: "#f06a5f",
  gold: "#d99a36",
  sky: "#5ec8f0",
  violet: "#8b7cf6",
  cream: "#fdfaf5",
  card: "#ffffff",
  line: "#ece2d2",
  muted: "#5b6781",
};
const FONT =
  "'Nunito','Segoe UI',Arial,Helvetica,sans-serif";

/* four playful brand dots */
function dots(): string {
  return [C.gold, C.sky, C.coral, C.violet]
    .map(
      (c) =>
        `<span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${c};margin-right:6px"></span>`,
    )
    .join("");
}

/* pill button */
function button(href: string, label: string, bg: string): string {
  return `<a href="${href}" style="display:inline-block;background:${bg};color:#ffffff;text-decoration:none;font-family:${FONT};font-weight:800;font-size:14px;padding:13px 26px;border-radius:999px">${label}</a>`;
}

function infoRow(label: string, value: string): string {
  return `<tr>
    <td style="padding:9px 0;border-bottom:1px solid ${C.line};color:${C.muted};font-size:13px;font-family:${FONT}">${label}</td>
    <td style="padding:9px 0;border-bottom:1px solid ${C.line};color:${C.navy};font-size:14px;font-weight:700;font-family:${FONT};text-align:right">${value}</td>
  </tr>`;
}

/**
 * Branded email shell. `preheader` shows in the inbox preview line.
 */
function shell(opts: {
  preheader: string;
  eyebrow: string;
  title: string;
  body: string;
}): string {
  return `<!doctype html>
<html lang="ru">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"></head>
<body style="margin:0;padding:0;background:${C.cream}">
  <span style="display:none;max-height:0;overflow:hidden;opacity:0">${opts.preheader}</span>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.cream};padding:28px 12px">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:600px;max-width:100%">

        <!-- header -->
        <tr><td style="background:${C.navy};background-image:linear-gradient(120deg,${C.navy},${C.navy700});border-radius:22px 22px 0 0;padding:30px 34px">
          <div style="font-family:${FONT};font-size:24px;font-weight:900;letter-spacing:-.5px;color:#ffffff">O'KEREI</div>
          <div style="font-family:${FONT};font-size:12px;color:#cdd6ea;margin-top:2px">${site.tagline}</div>
          <div style="margin-top:16px">${dots()}</div>
        </td></tr>

        <!-- body card -->
        <tr><td style="background:${C.card};border-left:1px solid ${C.line};border-right:1px solid ${C.line};padding:34px">
          <div style="font-family:${FONT};font-size:12px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;color:${C.coral}">${opts.eyebrow}</div>
          <h1 style="margin:10px 0 18px;font-family:${FONT};font-size:23px;line-height:1.25;font-weight:900;color:${C.navy}">${opts.title}</h1>
          ${opts.body}
        </td></tr>

        <!-- footer -->
        <tr><td style="background:${C.navy};border-radius:0 0 22px 22px;padding:24px 34px">
          <div style="font-family:${FONT};font-size:13px;color:#cdd6ea;line-height:1.7">
            <a href="${site.mapHref}" style="color:#ffffff;text-decoration:none">${site.addressFull}</a><br>
            <a href="${site.phonePrimaryHref}" style="color:#ffffff;text-decoration:none">${site.phonePrimary}</a>
            &nbsp;·&nbsp;
            <a href="${site.instagramHref}" style="color:#ffffff;text-decoration:none">${site.instagram}</a>
          </div>
          <div style="font-family:${FONT};font-size:11px;color:#8693b0;margin-top:12px">© ${new Date().getFullYear()} ${site.legalName}. ${site.city}, Казахстан.</div>
        </td></tr>

      </table>
    </td></tr>
  </table>
</body></html>`;
}

/* ---------------------- templates ---------------------- */

function adminEmail(lead: LeadInput): string {
  const body = `
    <p style="margin:0 0 18px;font-family:${FONT};font-size:15px;line-height:1.6;color:${C.navy}">
      Поступила новая заявка на бесплатный пробный урок. Свяжитесь с клиентом как можно скорее.
    </p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid ${C.line}">
      ${infoRow("Имя", lead.name)}
      ${infoRow("Телефон", `<a href="tel:${lead.phone.replace(/[^\d+]/g, "")}" style="color:${C.coral};text-decoration:none">${lead.phone}</a>`)}
      ${infoRow("Email", `<a href="mailto:${lead.email}" style="color:${C.coral};text-decoration:none">${lead.email}</a>`)}
      ${infoRow("Курс", lead.course)}
      ${infoRow("Дата", new Date().toLocaleString("ru-RU"))}
    </table>
    <div style="margin-top:26px">
      ${button(`https://wa.me/${lead.phone.replace(/[^\d]/g, "")}`, "Написать в WhatsApp", C.coral)}
      &nbsp;
      ${button(`tel:${lead.phone.replace(/[^\d+]/g, "")}`, "Позвонить", C.navy700)}
    </div>`;
  return shell({
    preheader: `Новая заявка: ${lead.name}, ${lead.phone}`,
    eyebrow: "Новая заявка",
    title: "Заявка на пробный урок",
    body,
  });
}

function customerEmail(lead: LeadInput): string {
  const steps = [
    ["Перезвоним", "Свяжемся с вами и ответим на вопросы."],
    ["Определим уровень", "Бесплатное тестирование без обязательств."],
    ["Подберём группу", "Удобное время и филиал рядом с домом."],
  ]
    .map(
      ([t, d], i) => `<tr>
        <td width="34" valign="top" style="padding:6px 0">
          <div style="width:26px;height:26px;border-radius:50%;background:${C.coral};color:#fff;font-family:${FONT};font-weight:800;font-size:13px;text-align:center;line-height:26px">${i + 1}</div>
        </td>
        <td valign="top" style="padding:6px 0 6px 4px;font-family:${FONT}">
          <div style="font-size:14px;font-weight:800;color:${C.navy}">${t}</div>
          <div style="font-size:13px;color:${C.muted};line-height:1.5">${d}</div>
        </td>
      </tr>`,
    )
    .join("");

  const body = `
    <p style="margin:0 0 14px;font-family:${FONT};font-size:15px;line-height:1.65;color:${C.navy}">
      Здравствуйте, <strong>${lead.name}</strong>! Спасибо за заявку — мы её получили
      и скоро свяжемся с вами, чтобы записать на бесплатный пробный урок.
    </p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.cream};border:1px solid ${C.line};border-radius:14px;padding:14px 16px;margin:6px 0 22px">
      ${infoRow("Выбранный курс", lead.course)}
      <tr><td style="padding:9px 0;color:${C.muted};font-size:13px;font-family:${FONT}">Ваш телефон</td>
      <td style="padding:9px 0;color:${C.navy};font-size:14px;font-weight:700;font-family:${FONT};text-align:right">${lead.phone}</td></tr>
    </table>

    <div style="font-family:${FONT};font-size:12px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:${C.coral};margin-bottom:8px">Что дальше</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${steps}</table>

    <div style="margin-top:26px">
      ${button(site.whatsappText, "Написать в WhatsApp", "#25D366")}
      &nbsp;
      ${button(site.phonePrimaryHref, "Позвонить нам", C.coral)}
    </div>
    <p style="margin:22px 0 0;font-family:${FONT};font-size:13px;line-height:1.6;color:${C.muted}">
      Хотите ускорить запись — напишите нам в WhatsApp ${site.whatsapp} или позвоните ${site.phonePrimary}.
    </p>`;
  return shell({
    preheader: "Мы получили вашу заявку и скоро свяжемся с вами.",
    eyebrow: "Заявка принята",
    title: "Спасибо! Заявка принята ✦",
    body,
  });
}

/** Render both email bodies without sending (used for previews/tests). */
export function renderLeadEmails(lead: LeadInput): { admin: string; customer: string } {
  return { admin: adminEmail(lead), customer: customerEmail(lead) };
}

/**
 * Send the admin notification + the customer confirmation for a trial-lesson lead.
 * Throws if RESEND_API_KEY / ADMIN_EMAIL are misconfigured or the API rejects.
 */
export async function sendLeadEmails(lead: LeadInput): Promise<void> {
  if (!ADMIN) throw new Error("ADMIN_EMAIL is not set");
  const resend = getResend();

  // Admin notification = critical path. The Resend SDK returns { error } instead
  // of throwing, so we must inspect it explicitly and surface the real reason.
  const { error: adminError } = await resend.emails.send({
    from: FROM,
    to: ADMIN,
    replyTo: lead.email,
    subject: `Новая заявка на пробный урок — ${lead.name}`,
    html: adminEmail(lead),
  });
  if (adminError) {
    throw new Error(
      `Resend admin email failed: ${adminError.name} — ${adminError.message}`,
    );
  }

  // Customer confirmation = best-effort: a bad address or sandbox limit must not
  // make the business lose the lead (admin was already notified above).
  const { error: customerError } = await resend.emails.send({
    from: FROM,
    to: lead.email,
    subject: "Ваша заявка в O'KEREI принята",
    html: customerEmail(lead),
  });
  if (customerError) {
    console.error("[O'KEREI lead] customer confirmation failed:", customerError);
  }
}
