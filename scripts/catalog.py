"""TAPULI catalogue — curated by hand from Instagram @tapuli.lux («Найбажаніші Insta-тапки 🇺🇦», posts April – November
2026) and its highlights (colour highlights «Жовтий / Рожевий / Зелений / Фуксія / Чорний / Шоколад / Беж / Білий»,
ids hl_<colour>_<n>). Ukrainian only (texts in the `ru` slot).

One model — slippers with the «H» strap — in two textures, every colour is its own card (as in the brand's posts):
  fluffy — long soft eco-fur (June – November 2026: 10 colours, sizes 36–41 per the September captions);
  teddy  — curly plush («плюшевий матеріал», April 2026: sizes 36–40, chocolate and beige 35–40).
No prices are published anywhere (Direct only) → price=None, the site shows «Ціну уточнимо».
colors — (id, name, hex, [photo ids]);  fabric — key of FABRICS;  cat — key of CATS.
"""

RATIO = 2 / 3

CATS = [
    ("fluffy", "Пухнасті тапулі", "Довге мʼяке екохутро · 10 кольорів", "DdSF84dCJwy_5"),
    ("teddy", "Плюшеві тапулі", "Кучерявий плюш · трендова форма H", "DXTgBo2CIYN_1"),
]

FABRICS = {
    "fur": "Екохутро",
    "plush": "Плюш",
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
S5 = ["36", "37", "38", "39", "40"]
S35 = ["35", "36", "37", "38", "39", "40"]

FUR = ["Довге, неймовірно мʼяке та пухнасте екохутро", "Легка та зручна підошва", "Трендова форма H",
       "Для дому, відпочинку і красивого контенту"]
PLUSH = ["Мʼякий плюшевий матеріал", "Не ковзають", "Легкі та комфортні", "Трендова форма H"]
SHIP = "Відправка протягом 3 днів по всій Україні"

PRODUCTS = [
    # ════════════════════════════ ПУХНАСТІ (екохутро) ════════════════════════════
    dict(slug="fluffy-ivory", cat="fluffy", fabric="fur", name="Пухнасті тапулі Ivory", price=None, sizes=S6,
         colors=[("ivory", "Ivory", "#efe8da", ["DdSF84dCJwy_5", "DaJGPNekSCM_6", "DaJEbUPkYMf_0", "DaJEbUPkYMf_1", "DaJEbUPkYMf_2",
                                                 "DXTkkheCNLu_0", "Dez7Su1RRY6_f1"])],
         lead="Ivory — колір тихої розкоші. Відтінок, який не привертає зайвої уваги, а просто має бездоганний вигляд і пасує до всього.",
         details=FUR + ["Один із найпопулярніших кольорів сезону", SHIP],
         source="DaJEbUPkYMf", date="2026-09-15", new=True),
    dict(slug="fluffy-black", cat="fluffy", fabric="fur", name="Пухнасті тапулі Чорні", price=None, sizes=S6,
         colors=[("black", "Чорний", "#1b1a1a", ["DdSF84dCJwy_4", "DaJGPNekSCM_3", "DaJEHhjEYQl_0", "DaJEHhjEYQl_1", "DXTk4cKiCR1_0",
                                                  "DXTk4cKiCR1_1", "Df2--PMoXtr_f5"])],
         lead="Чорний — колір, який обирають найчастіше: завжди виглядає дорого, легко поєднується з будь-яким образом і ніколи не виходить із моди.",
         details=FUR + [SHIP],
         source="DaJEHhjEYQl", date="2026-09-15", new=True),
    dict(slug="fluffy-contrast", cat="fluffy", fabric="fur", name="Пухнасті тапулі Контраст", price=None, sizes=S6,
         colors=[("contrast", "Ivory з чорним", "linear-gradient(135deg,#efe8da 50%,#1b1a1a 50%)",
                  ["DdSF84dCJwy_3", "DaJGPNekSCM_4", "DaJFNIuEZGc_0", "DaJFNIuEZGc_1", "DaJFNIuEZGc_2", "DXTlfMaiOdZ_0", "DdTgh_QILi0_f5"])],
         lead="Поєднання глибокого чорного та ніжного Ivory — класика, яка завжди має дорогий вигляд. Мʼякий світлий верх, контрастна чорна підошва та ефектна обʼємна деталь спереду.",
         details=FUR + ["Мінімалізм з акцентом — не як у всіх, але універсально", SHIP],
         source="DaJFNIuEZGc", date="2026-09-15", new=True),
    dict(slug="fluffy-beige", cat="fluffy", fabric="fur", name="Пухнасті тапулі Беж", price=None, sizes=S6,
         colors=[("beige", "Беж (Taupe Brown)", "#a38a75", ["DdSF84dCJwy_1", "DaJEyhJEX05_1", "DaJEyhJEX05_0", "DaJEyhJEX05_2",
                                                              "DXTkSzYiCGG_0", "DXTkSzYiCGG_1", "Dez7Su1RRY6_f3"])],
         lead="Беж, який ніколи не вийде з моди: універсальний базовий відтінок, який залишається актуальним сезон за сезоном. Це та пара, до якої рука тягнеться щодня.",
         details=FUR + [SHIP],
         source="DaJEyhJEX05", date="2026-09-15", new=True),
    dict(slug="fluffy-powder", cat="fluffy", fabric="fur", name="Пухнасті тапулі Пудра", price=None, sizes=S6,
         colors=[("powder", "Пудровий (Dusty Pink)", "#c98793", ["DdSF84dCJwy_6", "DaJGPNekSCM_2", "DaJD4ykEV9v_0", "DaJD4ykEV9v_1",
                                                                   "DaJD4ykEV9v_2", "DdTeBjJILKH_f7"])],
         lead="Пудра, в яку закохуються: благородний пудрово-рожевий відтінок додає образу ніжності, виглядає дорого та створює відчуття затишку з першого кроку.",
         details=FUR + ["Ідеальний подарунок собі", SHIP],
         source="DaJD4ykEV9v", date="2026-09-15", new=True),
    dict(slug="fluffy-olive", cat="fluffy", fabric="fur", name="Пухнасті тапулі Оливка", price=None, sizes=S6,
         colors=[("olive", "Оливковий (Green)", "#8c9a2f", ["DdSF84dCJwy_8", "DaJGPNekSCM_1", "DaJDpHeEdaT_0", "DaJDpHeEdaT_1",
                                                             "DaJDpHeEdaT_2", "DdTcq3MIizT_f4"])],
         lead="Оливка, яка закохує з першого погляду: незвичний, стильний і дуже актуальний відтінок — для тих, хто любить виділятися без зайвої яскравості.",
         details=FUR + [SHIP],
         source="DaJDpHeEdaT", date="2026-09-15", new=True),
    dict(slug="fluffy-yellow", cat="fluffy", fabric="fur", name="Пухнасті тапулі Жовті", price=None, sizes=S6,
         colors=[("yellow", "Жовтий (Mustard Yellow)", "#d6a51f", ["DdTfk_WolrT_f5", "DaJGPNekSCM_7", "DaJDOOjkXPu_0", "DaJDOOjkXPu_1",
                                                                    "DaJDOOjkXPu_2"])],
         lead="Сонце, яке можна носити: жовті тапулі, які неможливо не помітити, — яскравий акцент навіть у найзвичайніший день.",
         details=FUR + ["Трендовий колір сезону", SHIP],
         source="DdTfk_WolrT", date="2026-09-15", new=True),
    dict(slug="fluffy-chocolate", cat="fluffy", fabric="fur", name="Пухнасті тапулі Шоколад", price=None, sizes=S6,
         colors=[("choco", "Темно-коричневий", "#4b2f25", ["DdSF84dCJwy_2", "DdTadqeoIeM_f3", "DdTadqeoIeM_f6", "DdTadqeoIeM_f0"])],
         lead="Темно-коричневі тапулі — фаворит тих, хто любить спокійні та благородні відтінки. Мʼякі, теплі та настільки комфортні, що не захочеться знімати.",
         details=FUR + [SHIP],
         source="DdTadqeoIeM", date="2026-09-15", new=True),
    dict(slug="fluffy-navy", cat="fluffy", fabric="fur", name="Пухнасті тапулі Темно-сині", price=None, sizes=S6,
         colors=[("navy", "Темно-синій", "#1f2442", ["DdTa_OkozQ1_f2", "DdTa_OkozQ1_f6", "DdTa_OkozQ1_f0", "DdTa_OkozQ1_f8"])],
         lead="Колір, який виглядає найдорожче: глибокий темно-синій — елегантний, стильний і поза трендами.",
         details=FUR + ["Ідеальний подарунок для себе та близьких", SHIP],
         source="DdTa_OkozQ1", date="2026-09-15", new=True),
    dict(slug="fluffy-leopard", cat="fluffy", fabric="fur", name="Пухнасті тапулі Леопард", price=None, sizes=S6,
         colors=[("leo", "Леопардовий", "radial-gradient(circle at 30% 35%,#3a2418 18%,transparent 19%),radial-gradient(circle at 70% 65%,#3a2418 16%,transparent 17%),#a7804f",
                  ["DdSF84dCJwy_7", "Df2--PMoXtr_f9", "DdTZFkyoupU_f3", "DdTZFkyoupU_f6"])],
         lead="Леопард — найзухваліший колір у колекції: тапулі, які додають характеру навіть найпростішому домашньому образу.",
         details=["Преміальна еко-хутряна текстура", "Трендовий леопардовий принт", "Легка та зручна підошва", "Кількість обмежена", SHIP],
         source="DdTZFkyoupU", date="2026-09-15", new=True),
    # ════════════════════════════ ПЛЮШЕВІ (кучерявий плюш, форма H) ════════════════════════════
    dict(slug="teddy-milk", cat="teddy", fabric="plush", name="Плюшеві тапулі Молочні", price=None, sizes=S5,
         colors=[("milk", "Молочний", "#f1ebdf", ["DXTgBo2CIYN_1", "DXRlT0XCJWZ_0", "DXTgBo2CIYN_0", "DXTgBo2CIYN_2", "DXTgBo2CIYN_3", "hl_white_05"])],
         lead="Тиха розкіш для твого дому: неймовірно мʼякі тапулі світлого відтінку, які пасують до будь-якого образу й виглядають «чисто і дорого».",
         details=PLUSH + [SHIP],
         source="DXTgBo2CIYN", date="2026-04-19"),
    dict(slug="teddy-black", cat="teddy", fabric="plush", name="Плюшеві тапулі Чорні", price=None, sizes=S5,
         colors=[("black", "Чорний", "#171616", ["DXThaehCFjP_1", "DXRk-LuCOlm_0", "DXThaehCFjP_0", "DXThaehCFjP_2", "hl_black_05", "hl_black_04"])],
         lead="Чорний — це завжди стиль. Ті самі тапки, які підходять до всього: мінімалістичні на вигляд і максимально комфортні на нозі.",
         details=PLUSH + [SHIP],
         source="DXThaehCFjP", date="2026-04-19"),
    dict(slug="teddy-beige", cat="teddy", fabric="plush", name="Плюшеві тапулі Беж", price=None, sizes=S35,
         colors=[("beige", "Бежевий", "#d8c19f", ["DXTgsjoiJKm_1", "DXRkH-hCA7f_0", "DXTgsjoiJKm_0", "DXTgsjoiJKm_2", "DXTgsjoiJKm_3", "hl_beige_04"])],
         lead="Той самий беж, який виглядає дорого: ніжні, як плед, з мінімалістичним дизайном — для тих, хто любить естетику в деталях.",
         details=PLUSH + [SHIP],
         source="DXTgsjoiJKm", date="2026-04-19"),
    dict(slug="teddy-chocolate", cat="teddy", fabric="plush", name="Плюшеві тапулі Шоколад", price=None, sizes=S35,
         colors=[("choco", "Шоколадний", "#5a3524", ["DXTg_7RiNR__1", "DXRkfPbCHlI_0", "DXTg_7RiNR__0", "DXTg_7RiNR__2", "DXTg_7RiNR__3", "hl_choco_04"])],
         lead="Шоколад, який не хочеться знімати: відтінок, як гаряче какао вдома, — про стиль, затишок і той самий «дорогий» вайб.",
         details=PLUSH + [SHIP],
         source="DXTg_7RiNR_", date="2026-04-19"),
    dict(slug="teddy-olive", cat="teddy", fabric="plush", name="Плюшеві тапулі Оливка", price=None, sizes=S5,
         colors=[("olive", "Оливковий", "#7d9a2b", ["DXRm3IiCBYQ_0", "DXTiipViD8a_1", "DXTiipViD8a_0", "DXTiipViD8a_2", "DXRm3IiCBYQ_1", "hl_green_05"])],
         lead="Твоя спокійна розкіш на кожен день: відтінок про спокій, естетику і смак. Ультрамʼякі та ідеальні під мінімалістичні образи.",
         details=PLUSH + [SHIP],
         source="DXRm3IiCBYQ", date="2026-04-18"),
    dict(slug="teddy-pink", cat="teddy", fabric="plush", name="Плюшеві тапулі Рожеві", price=None, sizes=S5,
         colors=[("pink", "Рожевий", "#e7a6b2", ["DXThs3NiBn__2", "DXThs3NiBn__1", "DXThs3NiBn__0", "DXThs3NiBn__3", "DXRmBX_iPvh_0", "hl_pink_05"])],
         lead="Це просто любов з першого кроку: мʼякі, як хмаринка, і дуже ніжні на вигляд — додають «вау» навіть простому образу.",
         details=PLUSH + [SHIP],
         source="DXThs3NiBn_", date="2026-04-19"),
    dict(slug="teddy-fuchsia", cat="teddy", fabric="plush", name="Плюшеві тапулі Фуксія", price=None, sizes=S5,
         colors=[("fuchsia", "Фуксія", "#a3175e", ["DXTiL1HiP0U_1", "DXRme9dCEKG_0", "DXTiL1HiP0U_0", "DXTiL1HiP0U_2", "DXTiL1HiP0U_3", "hl_fuchsia_05"])],
         lead="Колір, який неможливо ігнорувати: яскраві, мʼякі та нереально стильні тапулі, які піднімають настрій і притягують погляди.",
         details=PLUSH + [SHIP],
         source="DXTiL1HiP0U", date="2026-04-19"),
    dict(slug="teddy-yellow", cat="teddy", fabric="plush", name="Плюшеві тапулі Жовті", price=None, sizes=S5,
         colors=[("yellow", "Жовтий", "#f1b80c", ["DXRnYTxCArV_0", "DXTjVz4CF2K_1", "DXTjVz4CF2K_0", "DXTjVz4CF2K_2", "DXTjVz4CF2K_3", "hl_yellow_05"])],
         lead="Ті самі тапки, які піднімають настрій: твій маленький дофамін щодня. Яскраві, як настрій, і дуже стильні.",
         details=PLUSH + [SHIP],
         source="DXRnYTxCArV", date="2026-04-18"),
]

# editorial photos (native ratio) → public/images/ed: hero, tiles, banners, about
ED = [
    "DdSJFhTIR5n_f7", "DdSF84dCJwy_5", "DdSF84dCJwy_7",
    "Dez7Su1RRY6_f1", "Df2--PMoXtr_f9", "Dez7Su1RRY6_f3",
    "DXTgBo2CIYN_0", "DXTjVz4CF2K_0", "DXTiipViD8a_0",
    "DaJGPNekSCM_4", "DXTiL1HiP0U_0", "DaJGPNekSCM_0", "DdSF84dCJwy_0", "Dez7Su1RRY6_f7", "DdSJFhTIR5n_f9",
    "DdSF84dCJwy_1", "DdSF84dCJwy_3", "DdSF84dCJwy_6", "DdSF84dCJwy_8", "DaJEbUPkYMf_0", "DXRm3IiCBYQ_0",
]
