import { Star, Quote } from "lucide-react";
import { testimonials } from "@/data/content";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";

export function Testimonials() {
  return (
    <Section id="testimonials" className="bg-cream-100">
      <SectionHeading
        eyebrow="Отзывы"
        title="Что говорят наши студенты и родители"
        subtitle="Рейтинг 4.9 в 2GIS — но лучше всего о центре рассказывают сами ученики."
      />
      <Stagger className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {testimonials.map((t) => (
          <StaggerItem key={t.name}>
            <figure className="flex h-full flex-col rounded-[var(--radius-xl)] border border-line bg-white p-6 shadow-soft">
              <Quote className="size-8 text-coral-500/30" />
              <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-navy-700">
                {t.text}
              </blockquote>
              <div className="mt-5 flex items-center gap-3 border-t border-line pt-4">
                <div className="grid size-10 place-items-center rounded-full bg-navy-800 font-display text-sm font-semibold text-white">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <figcaption className="text-sm font-semibold text-navy-800">
                    {t.name}
                  </figcaption>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs text-[var(--color-muted)]">
                      {t.role}
                    </span>
                  </div>
                </div>
                <div className="ml-auto flex">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="size-3.5 fill-gold-400 text-gold-400" />
                  ))}
                </div>
              </div>
            </figure>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
