import { advantages } from "@/data/content";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";

export function WhyUs() {
  return (
    <Section id="why" className="bg-cream-100">
      <SectionHeading
        eyebrow="Почему мы"
        title="Шесть причин выбрать O'KEREI"
        subtitle="Мы отвечаем за результат и создаём среду, где учиться комфортно и интересно."
      />
      <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {advantages.map((a) => (
          <StaggerItem key={a.title}>
            <article className="group flex h-full gap-4 rounded-[var(--radius-xl)] border border-line bg-white p-6 shadow-soft transition-transform duration-300 hover:-translate-y-1">
              <div className="grid size-12 shrink-0 place-items-center rounded-2xl bg-coral-500/10 text-coral-600 transition-colors group-hover:bg-coral-500 group-hover:text-white">
                <a.icon className="size-6" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-navy-800">
                  {a.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-muted)]">
                  {a.text}
                </p>
              </div>
            </article>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
