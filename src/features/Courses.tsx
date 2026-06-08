import { ArrowRight, Check, Star } from "lucide-react";
import { courses } from "@/data/courses";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function Courses() {
  return (
    <Section id="courses">
      <SectionHeading
        eyebrow="Курсы"
        title="Программа под вашу цель"
        subtitle="От первых слов до IELTS — выберите направление, и мы подберём группу по уровню."
      />
      <Stagger className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {courses.map((c) => (
          <StaggerItem key={c.slug}>
            <article
              className={cn(
                "group relative flex h-full flex-col rounded-[var(--radius-xl)] border p-7 shadow-soft transition-transform duration-300 hover:-translate-y-1.5",
                c.featured
                  ? "border-transparent bg-navy-800 text-white"
                  : "border-line bg-white"
              )}
            >
              {c.featured && (
                <span className="absolute right-6 top-6 inline-flex items-center gap-1 rounded-full bg-gold-500/20 px-3 py-1 text-xs font-bold text-gold-400">
                  <Star className="size-3 fill-gold-400" /> Хит
                </span>
              )}
              <div
                className={cn(
                  "grid size-14 place-items-center rounded-2xl transition-colors",
                  c.featured
                    ? "bg-white/10 text-gold-400"
                    : "bg-coral-500/10 text-coral-600 group-hover:bg-coral-500 group-hover:text-white"
                )}
              >
                <c.icon className="size-7" />
              </div>

              <span
                className={cn(
                  "mt-5 text-xs font-semibold uppercase tracking-wider",
                  c.featured ? "text-cream-100/70" : "text-coral-600"
                )}
              >
                {c.age}
              </span>
              <h3 className="font-display mt-1 text-2xl font-semibold">
                {c.title}
              </h3>
              <p
                className={cn(
                  "mt-2.5 text-sm leading-relaxed",
                  c.featured ? "text-cream-100/80" : "text-[var(--color-muted)]"
                )}
              >
                {c.summary}
              </p>

              <ul className="mt-5 space-y-2">
                {c.benefits.map((b) => (
                  <li key={b} className="flex items-center gap-2 text-sm">
                    <Check
                      className={cn(
                        "size-4 shrink-0",
                        c.featured ? "text-gold-400" : "text-coral-500"
                      )}
                    />
                    {b}
                  </li>
                ))}
              </ul>

              <a
                href="#lead"
                className={cn(
                  "mt-7 inline-flex items-center gap-2 text-sm font-semibold transition-colors",
                  c.featured
                    ? "text-gold-400 hover:text-gold-500"
                    : "text-navy-800 hover:text-coral-600"
                )}
              >
                Записаться
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </a>
            </article>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
