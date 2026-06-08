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
| `RESEND_API_KEY` | ключ из https://resend.com/api-keys | **да** (доставка заявок) |
| `ADMIN_EMAIL` | почта, куда приходят заявки | **да** |
| `EMAIL_FROM` | отправитель, напр. `O'KEREI <noreply@okerei.kz>` — **без кавычек!** | да |
| `NEXT_PUBLIC_GA_ID` | ID Google Analytics | опц. |
| `NEXT_PUBLIC_YANDEX_METRIKA_ID` | ID Яндекс.Метрики | опц. |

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

## Доставка заявок (Resend)

Заявка с формы отправляет два письма через [Resend](https://resend.com):
1. **Уведомление админу** на `ADMIN_EMAIL` (с reply-to на email клиента).
2. **Подтверждение клиенту** на указанный им email.

Чтобы это работало в проде:
1. Зарегистрируйтесь в Resend, создайте API-ключ → `RESEND_API_KEY`.
2. Подтвердите свой домен в Resend (Domains) и укажите отправителя в `EMAIL_FROM`
   на этом домене (напр. `O'KEREI <noreply@okerei.kz>`). Для теста можно временно
   использовать `onboarding@resend.dev`, но письма клиентам с него ограничены.
3. Задайте `ADMIN_EMAIL` — куда падают заявки.

Логика в `src/lib/email.ts`; вызывается из `src/app/actions/lead.ts`. Если отправка
упала, форма покажет сообщение с просьбой позвонить/написать в WhatsApp.

## Остальные TODO перед запуском

См. чек-лист в [README.md](./README.md) (статистика, отзывы, фото преподавателей,
фото галереи, домен).
