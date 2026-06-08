import { stats } from "@/data/content";
import { Counter } from "@/components/ui/Counter";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";

export function StatsStrip() {
  return (
    <section className="bg-cream-50 pb-4">
      <div className="container-x">
        <Stagger className="grid grid-cols-2 gap-6 rounded-[var(--radius-2xl)] border border-line bg-white px-6 py-8 shadow-soft md:grid-cols-4 md:px-10">
          {stats.map((s) => (
            <StaggerItem key={s.label} className="text-center">
              <div className="font-display text-4xl font-extrabold text-navy-800 md:text-5xl">
                <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} />
              </div>
              <p className="mt-1.5 text-sm text-[var(--color-muted)]">{s.label}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
