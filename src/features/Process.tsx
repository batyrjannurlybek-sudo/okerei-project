import { steps } from "@/data/content";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";

export function Process() {
  return (
    <Section id="process">
      <SectionHeading
        eyebrow="Как мы работаем"
        title="Путь ученика — пять понятных шагов"
        subtitle="От первого звонка до сертификата вы всегда понимаете, что и зачем происходит."
      />

      <Stagger className="relative mt-16 grid gap-8 md:grid-cols-5">
        {/* connecting line on desktop */}
        <div className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-coral-500/40 to-transparent md:block" />
        {steps.map((s, i) => (
          <StaggerItem key={s.title} className="relative text-center">
            <div className="mx-auto grid size-14 place-items-center rounded-full border border-line bg-white text-coral-600 shadow-soft">
              <s.icon className="size-6" />
              <span className="absolute -right-1 -top-1 grid size-6 place-items-center rounded-full bg-navy-800 text-xs font-bold text-white">
                {i + 1}
              </span>
            </div>
            <h3 className="font-display mt-4 text-lg font-semibold text-navy-800">
              {s.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-muted)]">
              {s.text}
            </p>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
