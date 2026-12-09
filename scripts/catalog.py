"""TAPULI catalogue — curated by hand from Instagram @tapuli.lux («Найбажаніші Insta-тапки 🇺🇦», posts April – November
2026) and its highlights (colour highlights «Жовтий / Рожевий / Зелений / Фуксія / Чорний / Шоколад / Беж / Білий»,
ids hl_<colour>_<n>). Ukrainian only (texts in the `ru` slot).

One model — slippers with the «H» strap in long soft eco-fur, every colour is its own card (as in the brand's posts):
10 colours, sizes 36–41 per the September captions. The April curly-plush («teddy») line was removed at the client's
request on 2026-12-09 («в нас тільки хутряні»). Новинки = leopard + beige (client's photos tp_*, 2026-12-09).
Prices from the client 2026-12-09: 699 ₴ for every colour, old price 1199 ₴ (shown struck through).
colors — (id, name, hex, [photo ids]);  fabric — key of FABRICS;  cat — key of CATS.
"""

RATIO = 2 / 3

CATS = [
    ("fluffy", "Пухнасті тапулі", "Довге мʼяке екохутро · 10 кольорів", "DdSF84dCJwy_5"),
]

FABRICS = {
    "fur": "Екохутро",
}

# reel frames are 9:16 → choose the vertical crop
FOCUS = {
    "Dez7Su1RRY6_f1": 0.55, "Dez7Su1RRY6_f3": 0.4, "Df2--PMoXtr_f9": 0.75, "Df2--PMoXtr_f5": 0.7,
    "DdTa_OkozQ1_f2": 0.5, "DdTa_OkozQ1_f6": 0.5, "DdTa_OkozQ1_f0": 0.5, "DdTa_OkozQ1_f8": 0.5,
    "DdTadqeoIeM_f3": 0.5, "DdTadqeoIeM_f6": 0.5, "DdTadqeoIeM_f0": 0.5,
    "DdTZFkyoupU_f3": 0.75, "DdTZFkyoupU_f6": 0.75, "DdTfk_WolrT_f5": 0.8, "DdTeBjJILKH_f7": 0.55,
    "DdTcq3MIizT_f4": 0.55, "DdTgh_QILi0_f5": 0.5,
}
# DdSF84dCJwy_0 has a caption burnt into the top
CROP = {"DdSF84dCJwy_0": (0, 0.2, 1, 1)}

S6 = ["36", "37", "38", "39", "40", "41"]

FUR = ["Довге, неймовірно мʼяке та пухнасте екохутро", "Легка та зручна підошва", "Трендова форма H",
       "Для дому, відпочинку і красивого контенту"]
SHIP = "Відправка протягом 3 днів по всій Україні"

PRODUCTS = [
    # ════════════════════════════ ПУХНАСТІ (екохутро) ════════════════════════════
    dict(slug="fluffy-ivory", cat="fluffy", fabric="fur", name="Пухнасті тапулі Молочні", price=699, old=1199, sizes=S6,
         colors=[("ivory", "Молочний", "#efe8da", ["DdSF84dCJwy_5", "DaJGPNekSCM_6", "ig_milk", "tr_milk", "DaJEbUPkYMf_0", "DaJEbUPkYMf_1", "DaJEbUPkYMf_2",
                                                 "DXTkkheCNLu_0", "Dez7Su1RRY6_f1"])],
         lead="Молочний — колір тихої розкоші. Відтінок, який не привертає зайвої уваги, а просто має бездоганний вигляд і пасує до всього.",
         details=FUR + ["Один із найпопулярніших кольорів сезону", SHIP],
         source="DaJEbUPkYMf", date="2026-09-15"),
    dict(slug="fluffy-black", cat="fluffy", fabric="fur", name="Пухнасті тапулі Чорні", price=699, old=1199, sizes=S6,
         colors=[("black", "Чорний", "#1b1a1a", ["DdSF84dCJwy_4", "DaJGPNekSCM_3", "ig_black", "tr_black", "DaJEHhjEYQl_0", "DaJEHhjEYQl_1", "DXTk4cKiCR1_0",
                                                  "DXTk4cKiCR1_1", "Df2--PMoXtr_f5"])],
         lead="Чорний — колір, який обирають найчастіше: завжди виглядає дорого, легко поєднується з будь-яким образом і ніколи не виходить із моди.",
         details=FUR + [SHIP],
         source="DaJEHhjEYQl", date="2026-09-15"),
    dict(slug="fluffy-contrast", cat="fluffy", fabric="fur", name="Пухнасті тапулі Контраст", price=699, old=1199, sizes=S6,
         colors=[("contrast", "Молочний з чорним", "linear-gradient(135deg,#efe8da 50%,#1b1a1a 50%)",
                  ["DdSF84dCJwy_3", "DaJGPNekSCM_4", "DaJFNIuEZGc_0", "DaJFNIuEZGc_1", "DaJFNIuEZGc_2", "DXTlfMaiOdZ_0", "DdTgh_QILi0_f5"])],
         lead="Поєднання глибокого чорного та ніжного молочного — класика, яка завжди має дорогий вигляд. Мʼякий світлий верх, контрастна чорна підошва та ефектна обʼємна деталь спереду.",
         details=FUR + ["Мінімалізм з акцентом — не як у всіх, але універсально", SHIP],
         source="DaJFNIuEZGc", date="2026-09-15"),
    dict(slug="fluffy-beige", cat="fluffy", fabric="fur", name="Пухнасті тапулі Беж", price=699, old=1199, sizes=S6,
         colors=[("beige", "Беж (Taupe Brown)", "#a38a75", ["tp_beige_1", "tp_beige_2", "ig_beige", "tr_beige", "DdSF84dCJwy_1", "DaJEyhJEX05_1", "DaJEyhJEX05_0", "DaJEyhJEX05_2",
                                                              "DXTkSzYiCGG_0", "DXTkSzYiCGG_1", "Dez7Su1RRY6_f3"])],
         lead="Беж, який ніколи не вийде з моди: універсальний базовий відтінок, який залишається актуальним сезон за сезоном. Це та пара, до якої рука тягнеться щодня.",
         details=FUR + [SHIP],
         source="DaJEyhJEX05", date="2026-12-08", new=True),
    dict(slug="fluffy-powder", cat="fluffy", fabric="fur", name="Пухнасті тапулі Пудра", price=699, old=1199, sizes=S6,
         colors=[("powder", "Пудровий (Dusty Pink)", "#c98793", ["DdSF84dCJwy_6", "DaJGPNekSCM_2", "ig_pink", "DaJD4ykEV9v_0", "DaJD4ykEV9v_1",
                                                                   "DaJD4ykEV9v_2", "DdTeBjJILKH_f7"])],
         lead="Пудра, в яку закохуються: благородний пудрово-рожевий відтінок додає образу ніжності, виглядає дорого та створює відчуття затишку з першого кроку.",
         details=FUR + ["Ідеальний подарунок собі", SHIP],
         source="DaJD4ykEV9v", date="2026-09-15"),
    dict(slug="fluffy-olive", cat="fluffy", fabric="fur", name="Пухнасті тапулі Оливка", price=699, old=1199, sizes=S6,
         colors=[("olive", "Оливковий (Green)", "#8c9a2f", ["DdSF84dCJwy_8", "DaJGPNekSCM_1", "ig_olive", "DaJDpHeEdaT_0", "DaJDpHeEdaT_1",
                                                             "DaJDpHeEdaT_2", "DdTcq3MIizT_f4"])],
         lead="Оливка, яка закохує з першого погляду: незвичний, стильний і дуже актуальний відтінок — для тих, хто любить виділятися без зайвої яскравості.",
         details=FUR + [SHIP],
         source="DaJDpHeEdaT", date="2026-09-15"),
    dict(slug="fluffy-yellow", cat="fluffy", fabric="fur", name="Пухнасті тапулі Жовті", price=699, old=1199, sizes=S6,
         colors=[("yellow", "Жовтий (Mustard Yellow)", "#d6a51f", ["DdTfk_WolrT_f5", "DaJGPNekSCM_7", "ig_yellow", "DaJDOOjkXPu_0", "DaJDOOjkXPu_1",
                                                                    "DaJDOOjkXPu_2"])],
         lead="Сонце, яке можна носити: жовті тапулі, які неможливо не помітити, — яскравий акцент навіть у найзвичайніший день.",
         details=FUR + ["Трендовий колір сезону", SHIP],
         source="DdTfk_WolrT", date="2026-09-15"),
    dict(slug="fluffy-chocolate", cat="fluffy", fabric="fur", name="Пухнасті тапулі Шоколад", price=699, old=1199, sizes=S6,
         colors=[("choco", "Темно-коричневий", "#4b2f25", ["DdSF84dCJwy_2", "DdTadqeoIeM_f3", "DdTadqeoIeM_f6", "DdTadqeoIeM_f0"])],
         lead="Темно-коричневі тапулі — фаворит тих, хто любить спокійні та благородні відтінки. Мʼякі, теплі та настільки комфортні, що не захочеться знімати.",
         details=FUR + [SHIP],
         source="DdTadqeoIeM", date="2026-09-15"),
    dict(slug="fluffy-navy", cat="fluffy", fabric="fur", name="Пухнасті тапулі Темно-сині", price=699, old=1199, sizes=S6,
         colors=[("navy", "Темно-синій", "#1f2442", ["DdTa_OkozQ1_f2", "DdTa_OkozQ1_f6", "DdTa_OkozQ1_f0", "DdTa_OkozQ1_f8"])],
         lead="Колір, який виглядає найдорожче: глибокий темно-синій — елегантний, стильний і поза трендами.",
         details=FUR + ["Ідеальний подарунок для себе та близьких", SHIP],
         source="DdTa_OkozQ1", date="2026-09-15"),
    dict(slug="fluffy-leopard", cat="fluffy", fabric="fur", name="Пухнасті тапулі Леопард", price=699, old=1199, sizes=S6,
         colors=[("leo", "Леопардовий", "radial-gradient(circle at 30% 35%,#3a2418 18%,transparent 19%),radial-gradient(circle at 70% 65%,#3a2418 16%,transparent 17%),#a7804f",
                  ["tp_leo_1", "tp_leo_2", "DdSF84dCJwy_7", "Df2--PMoXtr_f9", "DdTZFkyoupU_f3", "DdTZFkyoupU_f6"])],
         lead="Леопард — найзухваліший колір у колекції: тапулі, які додають характеру навіть найпростішому домашньому образу.",
         details=["Преміальна еко-хутряна текстура", "Трендовий леопардовий принт", "Легка та зручна підошва", "Кількість обмежена", SHIP],
         source="DdTZFkyoupU", date="2026-12-09", new=True),
]

# editorial photos (native ratio) → public/images/ed: hero, tiles, banners, about
ED = [
    "DdSJFhTIR5n_f7", "DdSF84dCJwy_5", "DdSF84dCJwy_7",
    "Dez7Su1RRY6_f1", "Df2--PMoXtr_f9", "Dez7Su1RRY6_f3",
    "DaJGPNekSCM_4", "DaJGPNekSCM_0", "DdSF84dCJwy_0", "Dez7Su1RRY6_f7", "DdSJFhTIR5n_f9",
    "DdSF84dCJwy_1", "DdSF84dCJwy_3", "DdSF84dCJwy_6", "DdSF84dCJwy_8", "DaJEbUPkYMf_0", "tp_leo_2", "tp_beige_2", "tp_leo_1",
]
