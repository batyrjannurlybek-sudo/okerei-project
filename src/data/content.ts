import type { LucideIcon } from "lucide-react";
import {
  Users,
  HeartHandshake,
  LineChart,
  CalendarClock,
  ShieldCheck,
  Sparkles,
  PhoneCall,
  ClipboardCheck,
  GraduationCap,
  Trophy,
} from "lucide-react";

/* ---------- Hero / global statistics ---------- */
export type Stat = { value: number; suffix?: string; prefix?: string; label: string };

export const stats: Stat[] = [
  { value: 1000, suffix: "+", label: "учеников за всё время" },
  { value: 95, suffix: "%", label: "довольных студентов" },
  { value: 500, suffix: "+", label: "сдали IELTS и экзамены" },
  { value: 10, suffix: "+", label: "лет опыта" },
];

/* ---------- Why choose us ---------- */
export type Advantage = { icon: LucideIcon; title: string; text: string };

export const advantages: Advantage[] = [
  {
    icon: GraduationCap,
    title: "Квалифицированные преподаватели",
    text: "Сертифицированные педагоги с опытом подготовки к международным экзаменам.",
  },
  {
    icon: Users,
    title: "Маленькие группы",
    text: "До 8 человек — каждому ученику достаётся внимание и время для практики.",
  },
  {
    icon: HeartHandshake,
    title: "Индивидуальный подход",
    text: "Программа под цель и уровень: ребёнок, IELTS или разговорный для работы.",
  },
  {
    icon: LineChart,
    title: "Отслеживание прогресса",
    text: "Регулярные срезы и понятная отчётность — вы видите реальный результат.",
  },
  {
    icon: CalendarClock,
    title: "Гибкое расписание",
    text: "Утренние, вечерние и онлайн-группы — удобно для детей и работающих взрослых.",
  },
  {
    icon: ShieldCheck,
    title: "5 филиалов в Актобе",
    text: "Комфортные классы рядом с домом и удобный формат записи.",
  },
];

/* ---------- Learning process ---------- */
export type Step = { icon: LucideIcon; title: string; text: string };

export const steps: Step[] = [
  {
    icon: PhoneCall,
    title: "Бесплатная консультация",
    text: "Обсуждаем цель, возраст и удобное расписание.",
  },
  {
    icon: ClipboardCheck,
    title: "Определение уровня",
    text: "Бесплатное тестирование, чтобы подобрать подходящую группу.",
  },
  {
    icon: Users,
    title: "Подбор группы",
    text: "Зачисляем в группу по уровню и возрасту.",
  },
  {
    icon: Sparkles,
    title: "Обучение",
    text: "Живая практика, speaking и регулярная обратная связь.",
  },
  {
    icon: Trophy,
    title: "Результат и сертификат",
    text: "Измеримый прогресс, сертификат и готовность к экзамену.",
  },
];

/* ---------- Student results ---------- */
export type Result = { metric: string; label: string };

export const results: Result[] = [
  { metric: "7.5", label: "Максимальный балл IELTS среди выпускников" },
  { metric: "500+", label: "Успешно сданных экзаменов" },
  { metric: "30+", label: "Поступивших в зарубежные вузы" },
  { metric: "95%", label: "Учеников улучшили уровень за курс" },
];

/* ---------- Testimonials ---------- */
export type Testimonial = {
  name: string;
  role: string;
  text: string;
  rating: number;
};

export const testimonials: Testimonial[] = [
  {
    name: "Айгуль С.",
    role: "Мама ученика, 8 лет",
    text: "Сын ходит с удовольствием и уже не боится говорить. Преподаватели очень внимательные, группы маленькие.",
    rating: 5,
  },
  {
    name: "Данияр К.",
    role: "Студент IELTS",
    text: "Готовился к IELTS, сдал на 7.0. Очень помогли mock-тесты и разбор speaking. Чёткая структура подготовки.",
    rating: 5,
  },
  {
    name: "Сауле М.",
    role: "Разговорный английский",
    text: "Гибкое расписание идеально для работы. За полгода заговорила увереннее, чем за годы в школе.",
    rating: 5,
  },
  {
    name: "Ермек Т.",
    role: "Папа подростка",
    text: "Видно реальный прогресс по отчётам. Дочь подтянула английский и поверила в себя. Рекомендую центр.",
    rating: 5,
  },
];

/* ---------- FAQ ---------- */
export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: "Как формируются группы?",
    a: "После бесплатного тестирования мы определяем уровень и возраст ученика и зачисляем в подходящую группу до 8 человек.",
  },
  {
    q: "Есть ли бесплатный пробный урок?",
    a: "Да. Первый пробный урок и консультация — бесплатно. Вы знакомитесь с преподавателем и методикой без обязательств.",
  },
  {
    q: "Сколько длится обучение?",
    a: "Зависит от цели и стартового уровня. Курсы рассчитаны по модулям; прогресс измеряется регулярными срезами.",
  },
  {
    q: "С какого возраста принимаете детей?",
    a: "Английский для детей — с 5 лет, есть отдельные группы для подростков, взрослых и подготовки к IELTS.",
  },
  {
    q: "Можно ли заниматься онлайн?",
    a: "Да, доступны онлайн-группы и индивидуальные занятия — удобно для работающих и иногородних студентов.",
  },
  {
    q: "Готовите ли к IELTS до конкретного балла?",
    a: "Да. Программа IELTS включает mock-тесты и speaking-практику с подготовкой под нужный вам band score.",
  },
];

/* ---------- Gallery (placeholder gradients until real photos) ---------- */
export type GalleryItem = { title: string; from: string; to: string };

export const gallery: GalleryItem[] = [
  { title: "Учебные классы", from: "#16294f", to: "#2c3f6b" },
  { title: "Уроки", from: "#e2483d", to: "#f06a5f" },
  { title: "Speaking Club", from: "#0f1e3d", to: "#16294f" },
  { title: "Творческие занятия", from: "#d99a36", to: "#e8b15a" },
  { title: "Мероприятия", from: "#2c3f6b", to: "#16294f" },
  { title: "Наши выпускники", from: "#c5352b", to: "#e2483d" },
];
