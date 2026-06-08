import { z } from "zod";
import { courses } from "@/data/courses";

const courseTitles = courses.map((c) => c.title) as [string, ...string[]];

export const leadSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Введите имя")
    .max(60, "Слишком длинное имя")
    .regex(/^[\p{L}\s'-]+$/u, "Имя может содержать только буквы"),
  phone: z
    .string()
    .trim()
    .min(10, "Введите корректный номер")
    .max(20, "Слишком длинный номер")
    .regex(/^[+0-9()\s-]+$/, "Некорректный номер телефона"),
  email: z
    .string()
    .trim()
    .min(1, "Введите email")
    .max(100, "Слишком длинный email")
    .email("Некорректный email"),
  course: z.enum([...courseTitles, "Не определился"], {
    message: "Выберите курс",
  }),
  // Honeypot — must stay empty (bots fill it).
  website: z.string().max(0).optional(),
});

export type LeadInput = z.infer<typeof leadSchema>;

export const courseOptions = [...courseTitles, "Не определился"];
