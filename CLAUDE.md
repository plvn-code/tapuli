# TAPULI — пухнасті тапочки (Instagram @tapuli.lux)

- Client: TAPULI («Найбажаніші Insta-тапки 🇺🇦», 14K followers) — one slipper model with the «H» strap in long eco-fur,
  10 colours, 36–41. Every colour is its own product (`fluffy-*`); the product page shows the other colours as linked
  swatches (`palette` in ProductView). Prices (client, 2026-12-09): **699 ₴, old 1199 ₴** for every colour; «Ivory» is called «Молочний».
  2026-12-09 client edits: plush («teddy») line removed («в нас тільки хутряні»); Новинки = leopard + beige with the
  client's photos (`tp_*`); checkout like their other shop shop.protovar.top: 3 steps (контакти → Нова пошта
  відділення/поштомат → оплата) with **Apple Pay / Google Pay** (acquiring, `src/lib/acquiring.ts`, monobank by
  default, `MONO_TOKEN`) next to **Накладений платіж**. Their tech will host it on their VPS — guide in `docs/VPS.md`.
- 2026-12-10: sources handed to the client's programmer (hosts on their own domain/VPS). Added CRM hook
  (`src/lib/crm.ts`, `CRM_URL`/`CRM_KEY`) + UTM capture; merged **Vlad's admin panel** `/admin` (his deploy
  tapuli-felt.vercel.app, source pulled from that Vercel deployment): overrides layer `src/lib/overrides*.ts` +
  `catalog-live.ts` (`liveRaw()` → pass into every catalog list fn), storage Vercel Blob or `src/data/overrides.json`.
- Brief 2026-12-05: premium, white, **domino.ua as the example**, use the whole profile, **photos over reels**, **mobile first**.
- Built from ~/Desktop/mias (domino.ua layout: Playfair Display + Alegreya Sans in place of paid Gill Sans Nova,
  `NEXT_PUBLIC_TYPEKIT_ID` switches Gill Sans Nova on). No videos on the site — reels are used only as still frames.
- Ukrainian only, port **3088** (3086 is ~/Desktop/ensoleille), Chrome.
- **Diverges from the template**: Header.tsx, Hero.tsx, `[lang]/page.tsx` (line tiles, «Обери свій колір», reviews),
  ProductView (palette), layout.tsx (fonts), scripts/brand.py, `HOME` in src/content.ts, SORTS in lib/catalog.ts (price
  sorting hidden while no prices). **Do not run `~/Desktop/_ig/sync.sh tapuli`**.
- Screenshots: `node ~/Desktop/_ig/cdpshot.mjs <url> <out.png> <width> [mobile=1]`.
- Scraped data: `~/Desktop/_ig/tapuli.json` (posts) + `tapuli_hl.json` (highlights). Highlight photos were copied into
  research/raw as `hl_<colour>_<n>` before the build. Raw photos deleted after the build (low disk).

# Client store built on the shared shop template

**Talk to the user in Russian.** The client section at the top of this file says who the client is, the languages and
the port. Read `docs/STATUS.md` first.

## How the site is put together
- Template source: `~/Desktop/_shoptpl` (white onebyone.ua style, from LAIMA/Brooklyn). Shared code is copied into a site
  with `~/Desktop/_ig/sync.sh <folder>` — it never touches the site's own files:
  `src/lib/site.ts` (facts, languages, currency, chat), `src/content.ts` (all brand copy), `scripts/catalog.py`,
  `src/data/`, `public/`, `src/app/site.css`, icons/OG image, `CLAUDE.md`, `docs/`. Fix shared bugs in the template, then sync.
- Languages: `site.langs` — first is the default (no URL prefix), the second (kz) lives under `/kz/…`.
  Texts are `{ ru, kz }`; `ru` is the **primary slot** (it holds Ukrainian on a Ukrainian site). Interface strings
  are Russian in code and go through `src/lib/ua.ts` on Ukrainian sites (`tr(lang, ru, kz, ua?)`).
- Orders: `/checkout` → `api/orders` → Telegram if `TELEGRAM_BOT_TOKEN`+`TELEGRAM_CHAT_ID`, otherwise the order text is
  sent to the brand's chat (`site.chat`: WhatsApp prefilled; Direct/Telegram/Viber — text copied, chat opened).
- Wordmark = text (`site.logoText`), or a traced PNG via `site.logo` (CSS mask).

## Commands
```bash
./scripts/restart.sh                          # build + restart preview on the port in .port
npm run lint && npx tsc --noEmit              # must stay clean
PY=~/Desktop/nudes/research/.venv/bin/python
$PY -I scripts/prep.py <name>                 # ~/Desktop/_ig/<name>.json → research/ (posts since 2026-09-01)
$PY -I scripts/fetch.py covers|<code>…        # photos → research/raw/<code>_<i>.jpg (CDN links expire in days → re-scrape)
$PY -I scripts/frames.py <code>…              # 10 frames per reel → research/raw/<code>_f0…f9.jpg
$PY -I scripts/covers.py <sheet> · rows.py <sheet> <code>…   # contact sheets → research/sheets
$PY -I scripts/build.py                       # catalog.py + raw → src/data/catalog.json + public/images/{p,ed}
$PY -I scripts/reels.py <code>[:start]…       # muted loops → public/video
$PY -I scripts/brand.py "WORD" "SUBLINE" ed1 ed2 ed3   # icon, apple-icon, OG image
```
`node_modules` → symlink to `~/Desktop/nudes/node_modules`. Raw frames are deleted after a build (low disk).

## Rules
- Only facts from the brand's Instagram (bio, captions, highlights). No invented prices, sizes, addresses, history.
- Cards are 2:3 (`RATIO` in catalog.py); avoid frames with two people or items on hangers when a worn shot exists.
- Never put state-driven classes on a `[data-reveal]` element. Check 390 px and 1440 px (and the second language).
