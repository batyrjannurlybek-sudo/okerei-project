"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { nav, site } from "@/lib/site";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-cream-50/85 backdrop-blur-md shadow-soft"
          : "bg-transparent"
      )}
    >
      <div className="container-x flex h-16 items-center justify-between md:h-20">
        <Link href="#hero" className="flex items-center gap-2.5">
          <Image
            src="/logo-okerei.jpg"
            alt="O'KEREI — школа английского в Актобе"
            width={44}
            height={44}
            className="rounded-lg"
            priority
          />
          <span
            className={cn(
              "font-display text-lg font-semibold tracking-tight transition-colors",
              scrolled ? "text-navy-800" : "text-white"
            )}
          >
            O&apos;KEREI
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-coral-500",
                scrolled ? "text-navy-700" : "text-cream-100/90"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href={site.phonePrimaryHref}
            className={cn(
              "flex items-center gap-2 text-sm font-semibold transition-colors hover:text-coral-500",
              scrolled ? "text-navy-800" : "text-white"
            )}
          >
            <Phone className="size-4" />
            {site.phonePrimary}
          </Link>
          <Button href="#lead" size="md">
            Пробный урок
          </Button>
        </div>

        <button
          type="button"
          aria-label="Меню"
          onClick={() => setOpen((v) => !v)}
          className={cn(
            "grid size-10 place-items-center rounded-full transition-colors md:hidden",
            scrolled ? "text-navy-800" : "text-white"
          )}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-line bg-cream-50 md:hidden">
          <nav className="container-x flex flex-col gap-1 py-4">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-base font-medium text-navy-700 hover:bg-navy-50"
              >
                {item.label}
              </Link>
            ))}
            <Button href="#lead" size="lg" className="mt-2" onClick={() => setOpen(false)}>
              Записаться на пробный урок
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
