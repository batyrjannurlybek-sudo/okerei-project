// Central source of truth for clinic NAP, links and SEO config.
// Real data from 2GIS (branch 70000001032541442). Replace TODOs before launch.

export const site = {
  name: "O'KEREI",
  legalName: "Учебный центр O'KEREI",
  tagline: "Школа английского и детского творчества",
  description:
    "Премиальный учебный центр английского языка в Актобе. Подготовка к IELTS, английский для детей и взрослых, разговорный клуб. Бесплатный пробный урок.",
  // Set NEXT_PUBLIC_SITE_URL in the host (Vercel) to your real domain.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://okerei.kz",
  city: "Актобе",
  address: "ул. Акимжанова, 111, 1 этаж",
  addressFull: "ул. Акимжанова, 111, 1 этаж, Актобе, Казахстан",
  branchesCount: 5,
  hours: "Ежедневно, по предварительной записи",
  rating: 4.9,
  reviewsCount: 46,
  ratingsCount: 74,
  phonePrimary: "+7 705 981 0357",
  phonePrimaryHref: "tel:+77059810357",
  whatsapp: "+7 705 701 5658",
  whatsappHref: "https://wa.me/77057015658",
  whatsappText:
    "https://wa.me/77057015658?text=Здравствуйте!%20Хочу%20записаться%20на%20бесплатный%20пробный%20урок%20в%20O'KEREI.",
  instagram: "@o_kerei_aktobe",
  instagramHref: "https://instagram.com/o_kerei_aktobe",
  mapHref: "https://go.2gis.com/tpn4l",
  // 2GIS static map / branch coords (approx, main branch)
  geo: { lat: 50.284938, lng: 57.237214 },
} as const;

export const nav = [
  { label: "О центре", href: "#about" },
  { label: "Курсы", href: "#courses" },
  { label: "Почему мы", href: "#why" },
  { label: "Результаты", href: "#results" },
  { label: "Отзывы", href: "#testimonials" },
  { label: "Филиалы", href: "#branches" },
  { label: "Контакты", href: "#contact" },
] as const;
