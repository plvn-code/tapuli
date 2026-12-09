# TAPULI — інструкція для техспеціаліста (VPS + еквайринг)

Сайт — Next.js 15 (Node.js 20+). Бази даних немає: каталог у `src/data/catalog.json`, фото в `public/images`.

## Запуск на VPS
```bash
git clone https://github.com/plvn-code/tapuli.git && cd tapuli
cp .env.example .env.production   # заповнити змінні нижче
npm install
npm run build
PORT=3000 npm start               # або через pm2: pm2 start "npm start" --name tapuli
```
Далі nginx (або інший reverse proxy) з HTTPS → `127.0.0.1:3000`. Apple Pay на сторінці оплати працює лише по HTTPS.

## Змінні оточення
| Змінна | Для чого |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | адреса сайту, напр. `https://tapuli.ua` — для redirect після оплати і webhook |
| `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` | нові замовлення та повідомлення «Оплачено» у Telegram-чат менеджерів |
| `MONO_TOKEN` | токен еквайрингу monobank (Apple Pay / Google Pay / картка) |
| `NEXT_PUBLIC_ALLOW_INDEXING` | `true`, коли сайт на справжньому домені |

`NEXT_PUBLIC_*` вшиваються під час `npm run build` — після зміни треба перезібрати.

## Як працює оформлення
1. Кошик → `/checkout`: контактні дані → Нова пошта (відділення / поштомат) → спосіб оплати.
2. `POST /api/orders` перевіряє товари (ціни беруться з каталогу, не з браузера), формує номер замовлення
   і надсилає його в Telegram.
3. **Apple Pay / Google Pay**: якщо задано `MONO_TOKEN` і в товарів є ціни — створюється рахунок monobank
   (`src/lib/acquiring.ts`), покупця перенаправляє на сторінку оплати, після оплати — назад на `/checkout?paid=<номер>`.
   monobank викликає `POST /api/pay/webhook`; статус перевіряється запитом до API monobank, і в Telegram приходить
   «✅ Оплачено онлайн». Без токена замовлення все одно приймається — менеджер надсилає посилання на оплату.
4. **Накладений платіж**: замовлення приходить у Telegram з позначкою «Оплата: Накладений платіж».

## Інший еквайринг (WayForPay, LiqPay, Fondy…)
Замінити тіла двох функцій у `src/lib/acquiring.ts` — `createInvoice()` (повертає `{ invoiceId, payUrl }`) і
`invoiceStatus()` (повертає `{ paid, status, amount, reference }`) — та адаптувати `src/app/api/pay/webhook/route.ts`
під формат callback провайдера. Решту коду міняти не треба.

## Ціни
Ціни задаються в `scripts/catalog.py` (`price=` у кожного кольору) → `scripts/build.py` → `src/data/catalog.json`.
Можна правити й прямо `src/data/catalog.json` (поле `"price"`, гривні). Онлайн-оплата можлива лише для товарів з ціною.

## Підключення до вашої системи
Усі дані замовлення формуються в одному місці — `src/app/api/orders/route.ts` (змінні `lines`, `name`, `phone`,
`city`, `address`, `payment`, `total`). Щоб передавати замовлення у вашу CRM, достатньо додати там HTTP-запит.
