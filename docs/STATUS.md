# TAPULI — status

## Done (2026-12-05)
- Next.js store on :3088 in the **domino.ua layout** (from MIAS): grey promo strip («−30% на всю палітру», відправка
  протягом 3 днів…), two-row header, boxed hero (3 slides), 2 big line tiles + «Обери свій колір» (6 colour tiles),
  rails «Пухнасті тапулі» / «Плюшеві тапулі», promo trio (Контраст, Ivory, Леопард), gift banner, **reviews** (real
  quotes from the «Відгуки» highlight, anonymous), dark banner, Instagram row, dark footer. Mobile first (390 px) + 1440 px.
- Content: Instagram @tapuli.lux — all 48 posts (Apr – Nov 2026) + 9 highlights. **18 products / 2 lines, 105 photos**:
  пухнасті (Ivory, чорні, контраст, беж, пудра, оливка, жовті, шоколад, темно-сині, леопард) and плюшеві (молочні,
  чорні, беж, шоколад, оливка, рожеві, фуксія, жовті). Photos first; reels only as stills where no photo exists
  (темно-сині, шоколад, леопард) and for lifestyle shots.
- Pages: home, catalogue + filters, product (palette of the line's colours, sizes, «Підберіть мені», Direct order),
  about, info (як замовити, доставка і оплата, розміри, контакти), bag → order text → Direct, wishlist,
  favicon «T» + link preview.

## Client edits 2026-12-09
- Plush («плюшеві») line removed everywhere — only fur: 10 products, 61 photos.
- Новинки = Пухнасті тапулі Леопард + Беж with the client's new photos (sofa + marble table).
- Checkout rebuilt after shop.protovar.top: 1 контактні дані → 2 Нова пошта (відділення / поштомат) → 3 оплата:
  «Apple Pay / Google Pay» (acquiring page; monobank by default, `MONO_TOKEN`) | «Накладений платіж». Webhook
  `/api/pay/webhook` → «Оплачено» in Telegram. Guide for the client's tech: `docs/VPS.md`.

## Not done yet
- 2026-12-09: prices set by the client — 699 ₴ for every colour (old 1199 ₴); «Ivory» renamed «Молочний».
- `TELEGRAM_BOT_TOKEN`/`TELEGRAM_CHAT_ID` and `MONO_TOKEN` are not set — the client's tech connects them on their VPS.
- 2026-12-10: sources handed to the client's programmer (he hosts it on their own domain/VPS). Added CRM hook (`src/lib/crm.ts`, `CRM_URL`/`CRM_KEY`, server POST) + UTM capture; products/sizes for CRM IDs in `docs/products.csv`; Nova Poshta is manual input (no NP API). Merged Vlad's /admin panel (catalogue overrides; Blob on Vercel, file on VPS) — tapuli.vercel.app shares its Blob store and login with tapuli-felt.vercel.app.
- Live: https://tapuli.vercel.app (Vercel project tapuli, vladgogal). GitHub: https://github.com/plvn-code/tapuli (public). Redeploy: `~/Desktop/_ig/ship.sh tapuli tapuli tapuli`. noindex until the real domain.

## Questions for the client
1. **Prices** — none are published (Direct only). Price per pair for fluffy and teddy? Is −30% still on (from 19.11)?
2. Logo — the avatar shows «H TAPULI»; we set «TAPULI» in Playfair Display. Send the logo file if there is one.
3. Phone / Telegram / Viber for orders? Is cash on delivery (накладений платіж) possible, or prepayment only?
4. Exchange / return terms if the size doesn't fit.
5. Size chart (insole length per size) — reviews mention 24 and 25 cm insoles.
6. Are the plush (teddy) colours from April still available?
7. Packshots of each colour on one plain background would make the catalogue even closer to domino.ua.
