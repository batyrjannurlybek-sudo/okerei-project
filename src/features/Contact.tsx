import { MapPin, Phone, MessageCircle, Clock, Camera as Instagram, Star } from "lucide-react";
import { site } from "@/lib/site";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

const items = [
  {
    icon: MapPin,
    label: "Адрес",
    value: site.addressFull,
    href: site.mapHref,
  },
  {
    icon: Phone,
    label: "Телефон",
    value: site.phonePrimary,
    href: site.phonePrimaryHref,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: site.whatsapp,
    href: site.whatsappText,
  },
  {
    icon: Clock,
    label: "Режим работы",
    value: site.hours,
  },
  {
    icon: Instagram,
    label: "Instagram",
    value: site.instagram,
    href: site.instagramHref,
  },
];

export function Contact() {
  return (
    <Section id="contact" className="bg-cream-100">
      <SectionHeading
        eyebrow="Контакты"
        title="Свяжитесь с нами"
        subtitle="Позвоните, напишите в WhatsApp или приходите в главный офис — мы подберём удобное время и филиал рядом с вами."
      />

      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        <Reveal>
          <div className="flex h-full flex-col gap-4 rounded-[var(--radius-2xl)] border border-line bg-white p-7 shadow-soft md:p-9">
            <div className="flex items-center gap-2 rounded-full bg-gold-500/10 px-4 py-2 text-sm font-semibold text-navy-800 w-fit">
              <Star className="size-4 fill-gold-400 text-gold-400" />
              {site.rating} · {site.reviewsCount} отзывов в 2GIS
            </div>
            <ul className="mt-2 space-y-5">
              {items.map((it) => {
                const content = (
                  <>
                    <div className="grid size-11 shrink-0 place-items-center rounded-2xl bg-coral-500/10 text-coral-600">
                      <it.icon className="size-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                        {it.label}
                      </p>
                      <p className="mt-0.5 font-medium text-navy-800">
                        {it.value}
                      </p>
                    </div>
                  </>
                );
                return (
                  <li key={it.label}>
                    {it.href ? (
                      <a
                        href={it.href}
                        target={it.href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        className="flex items-center gap-4 transition-colors hover:text-coral-600"
                      >
                        {content}
                      </a>
                    ) : (
                      <div className="flex items-center gap-4">{content}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <a
            href="https://2gis.kz/aktobe/branches/70000001032541441"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex h-full min-h-[320px] flex-col items-center justify-center overflow-hidden rounded-[var(--radius-2xl)] border border-line shadow-soft"
            style={{
              backgroundImage:
                "linear-gradient(135deg, #16294f, #2c3f6b)",
            }}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(226,72,61,0.25),transparent_50%)]" />
            <MapPin className="size-12 text-white transition-transform duration-300 group-hover:-translate-y-1" />
            <p className="mt-4 font-display text-xl font-semibold text-white">
              Все 5 филиалов на карте 2GIS
            </p>
            <p className="mt-1 text-sm text-cream-100/80">Актобе</p>
            <span className="mt-5 rounded-full bg-white/10 px-5 py-2 text-sm font-semibold text-white backdrop-blur-sm">
              Построить маршрут
            </span>
          </a>
        </Reveal>
      </div>
    </Section>
  );
}
