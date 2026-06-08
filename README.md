# O'KEREI — лендинг учебного центра

Премиальный конверсионный лендинг английского учебного центра O'KEREI (Актобе).
Single-page, Russian UI, статическая генерация.

## Стек

Next.js 16 (App Router, SSG) · TypeScript (strict) · Tailwind CSS v4 (`@theme` токены
в `src/app/globals.css`) · Framer Motion · React Hook Form + Zod · lucide-react.

## Запуск

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (полностью статический)
npm run lint
```

Превью настроено в `../../Dental Clinic/.claude/launch.json` (конфигурация `okerei`, порт 3001).

## Структура

- `src/lib/site.ts` — реальные данные центра из 2GIS (NAP, телефоны, WhatsApp, соцсети).
- `src/data/*` — типизированный контент (курсы, статистика, преимущества, шаги, отзывы, FAQ, галерея).
- `src/components/ui/*` — примитивы (Button, Section, Reveal, Counter).
- `src/features/*` — секции лендинга (Hero, About, Courses, WhyUs, Process, Results,
  Testimonials, Gallery, LeadForm, Faq, Contact, Footer).
- `src/app/actions/lead.ts` — Server Action для заявки (Zod, honeypot, rate-limit).
- `src/components/JsonLd.tsx` — Schema.org (EducationalOrganization, FAQPage).

## TODO перед запуском (плейсхолдеры)

- [ ] Заменить статистику (1000+ учеников, 95%, 500+ IELTS, 10+ лет) на реальные цифры.
- [ ] Реальные отзывы, имена и фото преподавателей.
- [ ] Реальные фотографии для галереи (сейчас градиентные плейсхолдеры).
- [ ] Подтвердить телефоны/часы работы/адреса всех 5 филиалов.
- [ ] Подключить доставку заявок (Telegram/email/CRM) в `src/app/actions/lead.ts`.
- [ ] Прописать `NEXT_PUBLIC_SITE_URL` и подтвердить домен (сейчас `okerei.kz`).
- [ ] Добавить Google Analytics / Yandex Metrika (см. `.env.example`).
- [ ] Заменить лого `public/logo-okerei.jpg` на векторное при наличии.
- [ ] (Опц.) Заменить фото в hero-круге `public/hero-girl.avif` на финальное при необходимости.

## Известное

- `lucide-react` больше не экспортирует бренд-иконку `Instagram` — используется
  алиас `Camera as Instagram`.
