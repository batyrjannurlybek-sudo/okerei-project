import Image from "next/image";
import {
  MessageCircle,
  BookOpen,
  Languages,
  Palette,
  Star,
  Sparkles,
} from "lucide-react";
import { site } from "@/lib/site";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

const dots = ["bg-gold-400", "bg-sky-400", "bg-coral-500", "bg-violet-400"];

const highlights = [
  {
    num: "01.",
    bar: "bg-gold-400",
    title: "Английский для детей",
    text: "Игровые занятия для малышей и школьников.",
  },
  {
    num: "02.",
    bar: "bg-coral-500",
    title: "Подготовка к IELTS",
    text: "Структурированно — до нужного балла.",
  },
  {
    num: "03.",
    bar: "bg-sky-400",
    title: "Клуб и творчество",
    text: "Разговорная практика и детское творчество.",
  },
];

// floating bubble icons around the portrait
const bubbles = [
  { icon: BookOpen, color: "text-gold-500", pos: "left-0 top-10", delay: "0s" },
  { icon: Languages, color: "text-sky-400", pos: "right-2 top-4", delay: "0.8s" },
  { icon: Palette, color: "text-violet-400", pos: "left-4 bottom-8", delay: "1.6s" },
  { icon: Star, color: "text-coral-500", pos: "right-0 bottom-16", delay: "2.4s" },
];

export function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-navy-800 text-white">
      {/* soft ambient glows */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-10 size-[28rem] rounded-full bg-violet-400/20 blur-[120px]" />
        <div className="absolute -right-24 bottom-0 size-[26rem] rounded-full bg-coral-500/20 blur-[120px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.06),transparent_55%)]" />
      </div>

      {/* scattered sparkles / dots */}
      <span className="pointer-events-none absolute left-[6%] top-28 size-3 rotate-45 rounded-[3px] bg-sky-400" />
      <span className="pointer-events-none absolute left-[3%] top-1/2 size-2.5 rounded-full bg-coral-500/70" />
      <span className="pointer-events-none absolute right-[8%] top-24 size-2.5 rounded-full bg-gold-400" />
      <span className="pointer-events-none absolute right-[14%] bottom-24 size-3 rotate-45 rounded-[3px] bg-violet-400" />

      <div className="container-x relative pt-28 pb-20 md:pt-32 md:pb-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          {/* copy */}
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-cream-100">
                <Sparkles className="size-3.5 text-gold-400" />
                Школа английского №1 в Актобе
              </span>
            </Reveal>

            <Reveal delay={0.05}>
              <h1 className="font-display mt-6 text-5xl font-extrabold leading-[1.04] md:text-[4.25rem]">
                Английский
                <br />
                <span className="text-gradient">с сердцем</span> и заботой
              </h1>
            </Reveal>

            {/* colored dots separator */}
            <Reveal delay={0.1}>
              <div className="mt-6 flex items-center gap-2.5">
                {dots.map((d, i) => (
                  <span key={i} className={`size-2.5 rounded-full ${d}`} />
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.13}>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-cream-100/80">
                Помогаем детям и взрослым в Актобе уверенно заговорить на
                английском — уже более 10 лет и свыше 1000 выпускников.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href="#lead" size="lg">
                  Записаться на пробный урок
                </Button>
                <Button href={site.whatsappText} variant="ghostLight" size="lg">
                  <MessageCircle className="size-5" />
                  WhatsApp
                </Button>
              </div>
            </Reveal>

            {/* 01 / 02 / 03 highlights */}
            <Reveal delay={0.22}>
              <div className="mt-12 grid grid-cols-3 gap-5 sm:gap-8">
                {highlights.map((h) => (
                  <div key={h.num}>
                    <div className="font-display text-2xl font-extrabold text-white md:text-3xl">
                      {h.num}
                    </div>
                    <div className={`mt-2 h-1 w-8 rounded-full ${h.bar}`} />
                    <p className="mt-3 text-sm font-semibold text-cream-100">
                      {h.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-cream-100/60">
                      {h.text}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* portrait + floating bubbles */}
          <Reveal delay={0.15}>
            <div className="relative mx-auto aspect-square w-full max-w-[28rem]">
              {/* big soft halo */}
              <div className="absolute inset-4 rounded-full bg-white/[0.04]" />
              {/* coral ring */}
              <div className="absolute inset-8 rounded-full bg-[radial-gradient(circle_at_50%_35%,#f06a5f,#e2483d_70%)] shadow-lift" />
              {/* inner portrait */}
              <div className="absolute inset-[2.75rem] overflow-hidden rounded-full bg-[radial-gradient(circle_at_50%_30%,#ffe8e4,#ffc9c0)]">
                <Image
                  src="/hero-girl.avif"
                  alt="Ученица O'KEREI с книгами"
                  fill
                  priority
                  sizes="(max-width: 768px) 80vw, 28rem"
                  className="object-cover object-top"
                />
              </div>

              {/* floating icon bubbles */}
              {bubbles.map((b, i) => (
                <div
                  key={i}
                  className={`animate-float absolute ${b.pos} grid size-16 place-items-center rounded-full bg-white shadow-lift`}
                  style={{ animationDelay: b.delay }}
                >
                  <b.icon className={`size-7 ${b.color}`} />
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>

      {/* curved separator */}
      <div className="relative">
        <svg
          className="block w-full"
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          aria-hidden
        >
          <path
            d="M0 80V32c240 40 480 40 720 8s480-40 720-8v48z"
            fill="var(--color-cream-50)"
          />
        </svg>
      </div>
    </section>
  );
}
