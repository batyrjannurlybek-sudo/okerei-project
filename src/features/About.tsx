import { Target, Compass, Heart, Lightbulb } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";

const blocks = [
  {
    icon: Target,
    title: "Наша миссия",
    text: "Сделать качественный английский доступным для каждой семьи в Актобе — от первых слов до международных экзаменов.",
  },
  {
    icon: Compass,
    title: "Методика",
    text: "Коммуникативный подход: студенты говорят с первого занятия, а не зубрят правила. Теория — в практике.",
  },
  {
    icon: Heart,
    title: "Забота об ученике",
    text: "Маленькие группы и индивидуальное внимание. Мы создаём среду, где не страшно ошибаться и говорить.",
  },
  {
    icon: Lightbulb,
    title: "Современный формат",
    text: "Английский и детское творчество в одном центре, гибкое расписание и онлайн-группы для занятых.",
  },
];

export function About() {
  return (
    <Section id="about" className="bg-cream-50">
      <SectionHeading
        eyebrow="О центре"
        title="Учебный центр, в который хочется возвращаться"
        subtitle="O'KEREI — это школа английского и детского творчества с 10-летним опытом и более чем 1000 выпускников."
      />
      <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {blocks.map((b) => (
          <StaggerItem key={b.title}>
            <article className="group h-full rounded-[var(--radius-xl)] border border-line bg-white p-6 shadow-soft transition-transform duration-300 hover:-translate-y-1">
              <div className="grid size-12 place-items-center rounded-2xl bg-navy-800 text-white transition-colors group-hover:bg-coral-500">
                <b.icon className="size-6" />
              </div>
              <h3 className="font-display mt-5 text-xl font-semibold text-navy-800">
                {b.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-muted)]">
                {b.text}
              </p>
            </article>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
