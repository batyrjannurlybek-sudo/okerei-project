"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, MessageCircle, Send } from "lucide-react";
import { leadSchema, type LeadInput, courseOptions } from "@/lib/validation";
import { submitLead } from "@/app/actions/lead";
import { site } from "@/lib/site";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function LeadForm() {
  const [done, setDone] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LeadInput>({
    resolver: zodResolver(leadSchema),
    defaultValues: { course: "Не определился", website: "" },
  });

  const onSubmit = async (data: LeadInput) => {
    setServerError(null);
    const fd = new FormData();
    fd.set("name", data.name);
    fd.set("phone", data.phone);
    fd.set("email", data.email);
    fd.set("course", data.course);
    fd.set("website", data.website ?? "");
    const res = await submitLead({ ok: false, message: "" }, fd);
    if (res.ok) setDone(true);
    else setServerError(res.message);
  };

  return (
    <Section id="lead" className="bg-cream-50">
      <div className="grid items-stretch gap-0 overflow-hidden rounded-[var(--radius-2xl)] shadow-lift lg:grid-cols-2">
        {/* left: pitch */}
        <Reveal className="relative flex flex-col justify-center bg-navy-800 p-8 text-white md:p-12">
          <div className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-coral-500/25 blur-3xl" />
          <span className="relative inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-gold-400">
            Бесплатно
          </span>
          <h2 className="font-display relative mt-5 text-3xl font-semibold leading-[1.1] md:text-4xl">
            Запишитесь на бесплатный пробный урок
          </h2>
          <p className="relative mt-4 text-cream-100/80">
            Оставьте контакты — мы перезвоним, определим уровень и подберём
            удобную группу и филиал рядом с вами.
          </p>
          <ul className="relative mt-7 space-y-3 text-sm text-cream-100/90">
            {[
              "Первый урок и консультация — бесплатно",
              "Определение уровня без обязательств",
              "Удобное время и филиал рядом с домом",
            ].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <CheckCircle2 className="size-5 shrink-0 text-gold-400" />
                {t}
              </li>
            ))}
          </ul>
          <a
            href={site.whatsappText}
            target="_blank"
            rel="noopener noreferrer"
            className="relative mt-8 inline-flex w-fit items-center gap-2 text-sm font-semibold text-gold-400 hover:text-gold-500"
          >
            <MessageCircle className="size-4" />
            Или напишите нам в WhatsApp
          </a>
        </Reveal>

        {/* right: form */}
        <Reveal delay={0.1} className="bg-white p-8 md:p-12">
          {done ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="grid size-16 place-items-center rounded-full bg-[#25D366]/15 text-[#25D366]">
                <CheckCircle2 className="size-9" />
              </div>
              <h3 className="font-display mt-5 text-2xl font-semibold text-navy-800">
                Заявка отправлена!
              </h3>
              <p className="mt-2 max-w-sm text-[var(--color-muted)]">
                Спасибо! Мы свяжемся с вами в ближайшее время и подберём удобное
                время для пробного урока.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
              <Field label="Ваше имя" error={errors.name?.message}>
                <input
                  type="text"
                  autoComplete="name"
                  placeholder="Айгуль"
                  {...register("name")}
                  className={inputCls(!!errors.name)}
                />
              </Field>

              <Field label="Телефон" error={errors.phone?.message}>
                <input
                  type="tel"
                  autoComplete="tel"
                  placeholder="+7 ___ ___ __ __"
                  {...register("phone")}
                  className={inputCls(!!errors.phone)}
                />
              </Field>

              <Field label="Email" error={errors.email?.message}>
                <input
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  {...register("email")}
                  className={inputCls(!!errors.email)}
                />
              </Field>

              <Field label="Интересующий курс" error={errors.course?.message}>
                <select {...register("course")} className={inputCls(!!errors.course)}>
                  {courseOptions.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </Field>

              {/* honeypot */}
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden
                {...register("website")}
                className="absolute -left-[9999px] size-0"
              />

              {serverError && (
                <p className="rounded-xl bg-coral-500/10 px-4 py-3 text-sm text-coral-600">
                  {serverError}
                </p>
              )}

              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting}
                className="w-full"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="size-5 animate-spin" />
                    Отправляем…
                  </>
                ) : (
                  <>
                    <Send className="size-5" />
                    Записаться на пробный урок
                  </>
                )}
              </Button>

              <p className="text-center text-xs text-[var(--color-muted)]">
                Нажимая кнопку, вы соглашаетесь на обработку персональных данных.
              </p>
            </form>
          )}
        </Reveal>
      </div>
    </Section>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-navy-800">
        {label}
      </span>
      {children}
      {error && <span className="mt-1.5 block text-xs text-coral-600">{error}</span>}
    </label>
  );
}

function inputCls(hasError: boolean): string {
  return cn(
    "w-full rounded-xl border bg-cream-50 px-4 py-3 text-navy-800 outline-none transition-colors placeholder:text-[var(--color-muted)]/60 focus:border-coral-500 focus:bg-white focus:ring-2 focus:ring-coral-500/20",
    hasError ? "border-coral-500" : "border-line",
  );
}
