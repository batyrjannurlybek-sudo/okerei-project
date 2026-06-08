import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export function Section({
  id,
  children,
  className,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("py-20 md:py-28 scroll-mt-24", className)}>
      <div className="container-x">{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center = true,
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: string;
  center?: boolean;
}) {
  return (
    <Reveal
      className={cn("max-w-2xl", center && "mx-auto text-center")}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full bg-coral-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-coral-600">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display mt-5 text-3xl font-semibold leading-[1.1] text-navy-800 md:text-[2.75rem]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-[var(--color-muted)] md:text-lg">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
