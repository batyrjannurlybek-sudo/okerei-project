import { MapPin, Phone, MessageCircle, Clock, Navigation, Star } from "lucide-react";
import { branches } from "@/data/branches";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function Branches() {
  return (
    <Section id="branches" className="bg-cream-50">
      <SectionHeading
        eyebrow="5 филиалов в Актобе"
        title="Выберите филиал рядом с домом"
        subtitle="Мы открыли 5 центров по городу, чтобы занятия были удобными для всей семьи."
      />

      <Stagger className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {branches.map((b) => (
          <StaggerItem key={b.id}>
            <article
              className={cn(
                "flex h-full flex-col rounded-[var(--radius-xl)] border bg-white p-6 shadow-soft transition-transform duration-300 hover:-translate-y-1",
                b.isMain ? "border-coral-500/40 ring-1 ring-coral-500/20" : "border-line",
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="grid size-11 shrink-0 place-items-center rounded-2xl bg-navy-800 text-white">
                  <MapPin className="size-5" />
                </div>
                {b.isMain && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-coral-500/10 px-3 py-1 text-xs font-bold text-coral-600">
                    <Star className="size-3 fill-coral-500 text-coral-500" /> Главный
                  </span>
                )}
              </div>

              <h3 className="font-display mt-4 text-xl font-semibold text-navy-800">
                {b.name}
              </h3>
              <p className="mt-1 font-medium text-navy-700">{b.address}</p>
              <p className="text-sm text-[var(--color-muted)]">{b.district}</p>

              <ul className="mt-4 mb-6 space-y-2.5 text-sm">
                <li>
                  <a
                    href={b.phoneHref}
                    className="flex items-center gap-2.5 text-navy-700 transition-colors hover:text-coral-600"
                  >
                    <Phone className="size-4 shrink-0 text-coral-500" />
                    {b.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={b.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 text-navy-700 transition-colors hover:text-coral-600"
                  >
                    <MessageCircle className="size-4 shrink-0 text-[#25D366]" />
                    {b.whatsapp}
                  </a>
                </li>
                <li className="flex items-center gap-2.5 text-[var(--color-muted)]">
                  <Clock className="size-4 shrink-0 text-coral-500" />
                  {b.hours}
                </li>
              </ul>

              {/* per-branch route button, pinned to the bottom of the card */}
              <a
                href={b.mapHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-navy-800 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-coral-500 hover:-translate-y-0.5"
              >
                <Navigation className="size-4" />
                Построить маршрут
              </a>
            </article>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
