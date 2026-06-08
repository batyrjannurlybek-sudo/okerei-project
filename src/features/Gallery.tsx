import { ImageIcon } from "lucide-react";
import { gallery } from "@/data/content";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

// Masonry-style layout. Gradient placeholders — swap for real photos before launch.
const spans = [
  "sm:row-span-2",
  "",
  "",
  "sm:row-span-2",
  "",
  "",
];

export function Gallery() {
  return (
    <Section id="gallery">
      <SectionHeading
        eyebrow="Галерея"
        title="Атмосфера, в которой приятно учиться"
        subtitle="Современные классы, живые занятия и творческие мероприятия в наших филиалах."
      />
      <Stagger className="mt-14 grid auto-rows-[180px] grid-cols-2 gap-4 lg:grid-cols-3">
        {gallery.map((g, i) => (
          <StaggerItem key={g.title} className={cn("group", spans[i])}>
            <div
              className="relative flex size-full items-end overflow-hidden rounded-[var(--radius-xl)] p-5 shadow-soft"
              style={{
                backgroundImage: `linear-gradient(135deg, ${g.from}, ${g.to})`,
              }}
            >
              <div className="absolute inset-0 bg-navy-900/10 transition-colors duration-300 group-hover:bg-navy-900/0" />
              <ImageIcon className="absolute right-4 top-4 size-5 text-white/40" />
              <span className="relative font-display text-lg font-semibold text-white">
                {g.title}
              </span>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
      <p className="mt-6 text-center text-xs text-[var(--color-muted)]">
        * Плейсхолдеры галереи — заменить реальными фотографиями центра перед запуском.
      </p>
    </Section>
  );
}
