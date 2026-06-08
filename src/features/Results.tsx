import { TrendingUp } from "lucide-react";
import { results } from "@/data/content";
import { Section } from "@/components/ui/Section";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

export function Results() {
  return (
    <Section id="results" className="bg-navy-800 text-white">
      <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-gold-400">
            <TrendingUp className="size-3.5" /> Результаты
          </span>
          <h2 className="font-display mt-5 text-3xl font-semibold leading-[1.1] md:text-[2.75rem]">
            Цифры, за которыми стоят реальные истории
          </h2>
          <p className="mt-4 max-w-md text-cream-100/80">
            Наши студенты сдают IELTS, поступают в зарубежные вузы и уверенно
            говорят на английском. Мы измеряем прогресс и отвечаем за результат.
          </p>
        </Reveal>

        <Stagger className="grid grid-cols-2 gap-5">
          {results.map((r) => (
            <StaggerItem key={r.label}>
              <div className="h-full rounded-[var(--radius-xl)] border border-white/10 bg-white/[0.06] p-6 backdrop-blur-sm">
                <div className="font-display text-4xl font-semibold text-gold-400 md:text-5xl">
                  {r.metric}
                </div>
                <p className="mt-2 text-sm text-cream-100/80">{r.label}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </Section>
  );
}
