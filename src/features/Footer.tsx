import Image from "next/image";
import Link from "next/link";
import { Phone, MessageCircle, Camera as Instagram, MapPin } from "lucide-react";
import { nav, site } from "@/lib/site";
import { branches } from "@/data/branches";

export function Footer() {
  return (
    <footer className="bg-navy-900 text-cream-100">
      <div className="container-x py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_0.8fr_1fr_1.1fr]">
          <div>
            <div className="flex items-center gap-3">
              <Image
                src="/logo-okerei.jpg"
                alt="O'KEREI"
                width={48}
                height={48}
                className="rounded-lg"
              />
              <div>
                <p className="font-display text-lg font-semibold text-white">
                  O&apos;KEREI
                </p>
                <p className="text-xs text-cream-100/60">{site.tagline}</p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream-100/70">
              Премиальный учебный центр английского языка в Актобе. Подготовка к
              IELTS, английский для детей и взрослых, разговорный клуб.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Навигация
            </h3>
            <ul className="mt-4 space-y-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-cream-100/70 transition-colors hover:text-coral-400"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Филиалы
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {branches.map((b) => (
                <li key={b.id}>
                  <a
                    href={b.mapHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-2.5 text-cream-100/70 transition-colors hover:text-coral-400"
                  >
                    <MapPin className="mt-0.5 size-4 shrink-0 text-coral-400" />
                    {b.address}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Контакты
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={site.phonePrimaryHref}
                  className="flex items-center gap-2.5 text-cream-100/70 transition-colors hover:text-coral-400"
                >
                  <Phone className="size-4 text-coral-400" />
                  {site.phonePrimary}
                </a>
              </li>
              <li>
                <a
                  href={site.whatsappText}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-cream-100/70 transition-colors hover:text-coral-400"
                >
                  <MessageCircle className="size-4 text-coral-400" />
                  {site.whatsapp}
                </a>
              </li>
              <li>
                <a
                  href={site.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-cream-100/70 transition-colors hover:text-coral-400"
                >
                  <Instagram className="size-4 text-coral-400" />
                  {site.instagram}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-cream-100/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.legalName}. Все права защищены.
          </p>
          <p>Актобе, Казахстан</p>
        </div>
      </div>
    </footer>
  );
}
