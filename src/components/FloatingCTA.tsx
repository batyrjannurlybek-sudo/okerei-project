"use client";

import { MessageCircle } from "lucide-react";
import { site } from "@/lib/site";
import { Button } from "@/components/ui/Button";

export function FloatingWhatsApp() {
  return (
    <a
      href={site.whatsappText}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Написать в WhatsApp"
      className="group fixed bottom-5 right-5 z-40 hidden items-center gap-3 rounded-full bg-[#25D366] px-4 py-3.5 text-white shadow-lift transition-transform hover:-translate-y-0.5 md:flex"
    >
      <MessageCircle className="size-6" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold opacity-0 transition-all duration-300 group-hover:max-w-[160px] group-hover:opacity-100">
        Написать нам
      </span>
    </a>
  );
}

export function MobileCTABar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-cream-50/95 px-4 py-3 backdrop-blur-md md:hidden">
      <div className="flex gap-2">
        <Button href="#lead" size="md" className="flex-1">
          Пробный урок
        </Button>
        <Button href={site.whatsappText} variant="whatsapp" size="md" className="flex-1">
          <MessageCircle className="size-5" />
          WhatsApp
        </Button>
      </div>
    </div>
  );
}
