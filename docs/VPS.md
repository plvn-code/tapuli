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
| `ADMIN_USER`, `ADMIN_PASSWORD` | вхід в адмінку `/admin` (без пароля — стандартний, панель попереджає) |
| `BLOB_READ_WRITE_TOKEN` | лише для Vercel: де адмінка зберігає правки. На VPS не потрібен — правки пишуться у файл |
| `CRM_URL`, `CRM_KEY` | передача замовлень у вашу CRM (POST з сервера, ключ — `Authorization: Bearer …`) |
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

## Адмінка `/admin`
- Менеджер з телефона чи компʼютера змінює каталог: ціну й стару ціну, «Новинка», приховати колір, порядок, назву,
  опис, розміри. Це шар правок поверх каталогу (`src/lib/overrides*.ts`), сам каталог не перезаписується.
- **Де зберігається:** на VPS — у файлі `src/data/overrides.json` (зробіть його доступним для запису процесу Node і
  не перезаписуйте при деплої, інакше правки менеджера зітруться). На Vercel — у Vercel Blob (`BLOB_READ_WRITE_TOKEN`).
- Сторінки оновлюються раз на хвилину (`revalidate = 60`), ціна в замовленні й оплаті береться з правок одразу.

## Підключення до CRM
- Після оформлення `src/app/api/orders/route.ts` (серверний route) відправляє `POST` на `CRM_URL` — ключ у браузер
  не потрапляє. Формат — тип `CrmOrder` у `src/lib/crm.ts`:
```json
{
  "id": "TA-HUPSFF", "createdAt": "2026-12-10T17:49:03.929Z",
  "customer": { "name": "Олена Коваленко", "phone": "+380 50 123 45 67" },
  "items": [{ "slug": "fluffy-leopard", "crmId": null, "name": "Пухнасті тапулі Леопард", "color": "Леопардовий",
              "size": "38", "qty": 2, "price": 699 }],
  "total": 1398,
  "delivery": { "service": "nova_poshta", "type": "locker", "city": "Одеса", "branch": "12" },
  "payment": "cod",
  "comment": "",
  "utm": { "utm_source": "instagram", "utm_campaign": "winter" }
}
```
  Якщо CRM чекає інші назви полів — змініть обʼєкт у `sendToCrm(...)` у `route.ts` / `src/lib/crm.ts`.
  Помилка CRM не зриває замовлення (логується, копія йде в Telegram).
- **ID товарів:** список товарів і розмірів — `docs/products.csv` (10 кольорів × розміри 36–41 = 60 позицій).
  Впишіть ID з CRM у `CRM_IDS` у `src/lib/crm.ts` — ключ `"<slug>:<розмір>"` (або просто `"<slug>"`, якщо ID один
  на колір), і він піде в поле `crmId`.
- **UTM:** `utm_*`, `gclid`, `fbclid`, `ttclid` з першого заходу на сайт зберігаються в браузері на 30 днів і
  передаються разом із замовленням.
- **Нова пошта:** зараз покупець вибирає «Відділення / Поштомат» і **вводить місто та номер вручну** — API Нової
  пошти не підключено (довідника міст/відділень немає). Якщо потрібен вибір зі списку — підключається API НП
  (`Address.searchSettlements`, `Address.getWarehouses`) з ключем НП на сервері.
