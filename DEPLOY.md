# Деплой O'KEREI на Vercel

Сайт — статический Next.js 16 (App Router). Готов к деплою на Vercel «из коробки».

## 1. Залить код на GitHub

```bash
# из папки okerei/
git add .
git commit -m "O'KEREI landing"
git branch -M main
git remote add origin https://github.com/<ваш-аккаунт>/okerei.git
git push -u origin main
```

## 2. Импорт в Vercel

1. https://vercel.com/new → **Import Git Repository** → выберите репозиторий.
2. Framework Preset определится автоматически как **Next.js**.
3. **Root Directory:** оставьте `./` (репозиторий = папка `okerei`).
4. Build Command / Output — по умолчанию (`next build`), менять не нужно.

## 3. Переменные окружения (Settings → Environment Variables)

| Переменная | Значение | Обязательна |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://ваш-домен.kz` | да (для canonical/sitemap/OG) |
| `NEXT_PUBLIC_GA_ID` | ID Google Analytics | опц. |
| `NEXT_PUBLIC_YANDEX_METRIKA_ID` | ID Яндекс.Метрики | опц. |
| `TELEGRAM_BOT_TOKEN` / `TELEGRAM_CHAT_ID` | для доставки заявок | опц. |

После задания `NEXT_PUBLIC_SITE_URL` сделайте **Redeploy**, чтобы обновились
canonical-ссылки, `sitemap.xml` и Open Graph.

## 4. Домен

Settings → Domains → добавьте свой домен (например `okerei.kz`) и пропишите
DNS-записи по инструкции Vercel.

## 5. После деплоя — проверить

- [ ] Открывается главная, фото и иконки грузятся.
- [ ] Форма «Пробный урок» отправляется (см. ниже про доставку заявок).
- [ ] `/<домен>/sitemap.xml` и `/<домен>/robots.txt` отдаются и содержат верный домен.
- [ ] WhatsApp-кнопки и «Построить маршрут» по филиалам открываются.
- [ ] Прогнать Lighthouse (цели: Perf ≥ 90, SEO ≥ 95, A11y ≥ 90).

## ⚠️ Важно: доставка заявок

Сейчас Server Action `src/app/actions/lead.ts` только пишет заявку в лог сервера
(`console.info`). Перед реальным запуском подключите доставку — Telegram-бот, email
или CRM — в этом файле (точка интеграции помечена комментарием `TODO`).
Иначе заявки с формы **никуда не уйдут**.

## Остальные TODO перед запуском

См. чек-лист в [README.md](./README.md) (статистика, отзывы, фото преподавателей,
фото галереи, домен).
