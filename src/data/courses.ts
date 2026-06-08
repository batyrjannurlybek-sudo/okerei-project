import type { LucideIcon } from "lucide-react";
import {
  Baby,
  GraduationCap,
  Globe2,
  MessagesSquare,
  Pencil,
  User,
} from "lucide-react";

export type Course = {
  slug: string;
  title: string;
  age: string;
  summary: string;
  benefits: string[];
  icon: LucideIcon;
  featured?: boolean;
};

export const courses: Course[] = [
  {
    slug: "children",
    title: "Английский для детей",
    age: "5–10 лет",
    summary:
      "Игровая методика, в которой ребёнок начинает говорить с первых занятий и полюбляет язык.",
    benefits: ["Маленькие группы", "Игровой формат", "Развитие речи"],
    icon: Baby,
  },
  {
    slug: "teenagers",
    title: "Английский для подростков",
    age: "11–16 лет",
    summary:
      "Уверенный английский для школы и будущего поступления: грамматика, speaking и реальная практика.",
    benefits: ["Подготовка к экзаменам", "Разговорная практика", "Прогресс по уровням"],
    icon: GraduationCap,
  },
  {
    slug: "ielts",
    title: "Подготовка к IELTS",
    age: "Старше 14 лет",
    summary:
      "Структурированная подготовка с mock-тестами и speaking-практикой до нужного балла.",
    benefits: ["Mock-тесты", "Speaking practice", "Гарантия результата"],
    icon: Globe2,
    featured: true,
  },
  {
    slug: "speaking",
    title: "Разговорный английский",
    age: "Взрослые и подростки",
    summary:
      "Speaking Club с живой практикой: вы перестаёте бояться говорить и начинаете думать на английском.",
    benefits: ["Живая практика", "Носители тем", "Гибкий график"],
    icon: MessagesSquare,
  },
  {
    slug: "adults",
    title: "Английский с нуля",
    age: "Взрослые",
    summary:
      "Дружелюбный старт для начинающих — без стыда и стресса, в комфортном темпе.",
    benefits: ["С нуля", "Поддержка педагога", "Понятная программа"],
    icon: User,
  },
  {
    slug: "creativity",
    title: "Детское творчество",
    age: "5–12 лет",
    summary:
      "Развитие через рисование и творческие проекты — английский и креатив в одном центре.",
    benefits: ["Творческие проекты", "Развитие мышления", "Всё в одном месте"],
    icon: Pencil,
  },
];
