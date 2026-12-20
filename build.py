# -*- coding: utf-8 -*-
import json, urllib.parse, html

WA = "201211685849"
PHONE_LOCAL = "0121 168 5849"
CALL_LOCAL = "01096543496"
PHONE_INTL = "+201211685849"
CALL_INTL = "+201096543496"
BRAND = "الكشك"

menu = json.load(open("/tmp/ksrc/menu.json", encoding="utf-8"))

CATS = [
    ("hawaoshi", "حواوشي"),
    ("chicken-burger", "برجر فراخ"),
    ("smash-burger", "سماش بيف"),
    ("meals", "الوجبات"),
    ("fries", "فرايز"),
    ("crispy-box", "بوكس كريسبي"),
    ("extras", "إضافات"),
]
CAT_EMOJI = {
    "hawaoshi": "🫓",
    "chicken-burger": "🍔",
    "smash-burger": "🔥",
    "meals": "🍱",
    "fries": "🍟",
    "crispy-box": "📦",
    "extras": "🧀",
}
CAT_ICON = {
    "hawaoshi": "M3.5 12c0-3.3 3.8-6 8.5-6s8.5 2.7 8.5 6-3.8 6-8.5 6-8.5-2.7-8.5-6zM6 12.4c2-1.9 4-1.9 6 0s4 1.9 6 0",
    "chicken-burger": "M4 10c0-3.2 3.6-5.4 8-5.4s8 2.2 8 5.4M4 10h16M5 13.6h14M4 16.6c0 2.2 3.6 3.6 8 3.6s8-1.4 8-3.6",
    "smash-burger": "M4 8.6c0-2.7 3.6-4.6 8-4.6s8 1.9 8 4.6M4 8.6h16M4 12.4h16M4 16.2h16M5 19.4h14",
    "meals": "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8.6a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0-6.8z",
    "fries": "M5.2 10h13.6l-1.6 9.6H6.8zM9 10V4.8M12 10V3.6M15 10V5.8",
    "crispy-box": "M4 9.2 6.2 4.4h11.6L20 9.2V20H4zM4 9.2h16M10 13.4h4",
    "extras": "M6.4 9h11.2l-1.4 10.2H7.8zM6.4 9c2 1.6 3.9 1.6 5.6 0 1.7 1.6 3.6 1.6 5.6 0",
}

def wa(dish, size, price):
    if price:
        lines = ["أهلاً %s 👋" % BRAND, "عايز أطلب:", "• %s%s — %s ج.م" % (dish, (" — " + size) if size else "", price), "(من الموقع)"]
    else:
        lines = ["أهلاً %s 👋" % BRAND, "عايز أطلب من المنيو"]
    return "https://wa.me/%s?text=%s" % (WA, urllib.parse.quote("\n".join(lines)))

def esc(t):
    return html.escape(t, quote=True)

def svg(path, cls="icon"):
    return ('<svg class="%s" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" '
            'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="%s"/></svg>' % (cls, path))

ICON_WA = ('<svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">'
           '<path d="M12.04 2A9.9 9.9 0 0 0 3.6 17.1L2.05 22l5.03-1.52A9.9 9.9 0 1 0 12.04 2zm0 18.1c-1.55 0-3.06-.44-4.34-1.26l-.31-.19-2.98.9.9-2.9-.2-.32a8.1 8.1 0 1 1 6.93 3.77zm4.5-6.06c-.25-.13-1.47-.72-1.7-.8-.23-.09-.4-.13-.56.12-.17.25-.65.8-.8.96-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.1-.5.12-.13.25-.29.37-.44.12-.14.16-.25.25-.41.08-.17.04-.31-.03-.44-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.16 0-.43.06-.65.31-.23.25-.86.84-.86 2.05s.88 2.38 1 2.54c.13.17 1.73 2.64 4.2 3.7.58.25 1.04.4 1.4.51.58.19 1.11.16 1.53.1.47-.07 1.47-.6 1.68-1.18.2-.58.2-1.08.14-1.18-.06-.11-.23-.17-.48-.3z"/></svg>')
ICON_PHONE = ('<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" '
              'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 '
              '19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2 4.2 2 2 0 0 1 4 2h3a2 2 0 0 1 2 1.7c.1 1 '
              '.4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.1a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>')
ICON_PLUS = ('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" '
             'aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>')
ICON_CART = ('<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
             '<path d="M4 6h2l2.2 10.2h9.6L20 8H7"/><circle cx="10" cy="19" r="1.5"/><circle cx="17.5" cy="19" r="1.5"/></svg>')
ICON_CLOSE = ('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">'
              '<path d="M6 6l12 12M18 6L6 18"/></svg>')
ICON_ARROW = ('<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" '
              'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>')


ICON_TRUCK = ('<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
              '<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.6"/><circle cx="17.5" cy="18" r="1.6"/></svg>')
ICON_LEAF = ('<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
             '<path d="M4 20c8 0 16-4 16-16C12 4 4 8 4 16z"/><path d="M4 20c2-6 6-9 10-11"/></svg>')
ICON_CLOCK = ('<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
              '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>')
ICON_FLAME = ('<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
              '<path d="M12 3c3 4 5 6 5 9a5 5 0 0 1-10 0c0-1.5.7-2.7 1.7-4 .4 1 1.1 1.7 1.9 1.7C11.8 8.3 12 5.6 12 3z"/></svg>')
ICON_STAR = ('<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.4L12 17.4 6.2 20.4l1.1-6.4L2.6 9.4l6.5-.9z"/></svg>')

hero_wa = wa("", "", "")
menu_wa = wa("", "", "")

POPULAR = [
    ("حواوشي لحمة سادة", 75, "hawaoshi.webp", "لحمة مفرومة طازجة بتوابل الكشك في عيش بلدي مقرمش", "الأكثر طلباً"),
    ("تشيكن كلاسيك", 80, "chicken-burger.webp", "دجاج كرسبي مع خس وطماطم وصوص الكشك في خبز كيزر طري", "برجر الفراخ"),
    ("سماش", 90, "hero-burger.webp", "لحم بقري سماش طازج مع شيدر سايح وصوص خاص", "سماش بيف"),
    ("وجبة كريسبي", 180, "meal-plate.webp", "قطع دجاج كرسبي مع بطاطس وخبز وثومية", "وجبة كاملة"),
    ("بوكس 2 قطعة", 180, "crispy-box.webp", "قطعتين كرسبي مع فرايز وأربع صوصات", "للمشاركة"),
    ("تشيز فرايز", 55, "loaded-fries.webp", "فرايز مغطاة بصوص الجبنة السايح", "فرايز"),
]
pop_cards = []
for name, price, img, desc, pill in POPULAR:
    pop_cards.append("""
        <article class="dish reveal">
          <div class="dish-media">
            <span class="pill hot">%s</span>
            <img src="assets/img/%s" alt="%s" loading="lazy" width="600" height="400">
          </div>
          <div class="dish-body">
            <h3 class="dish-name">%s</h3>
            <p class="dish-desc">%s</p>
            <div class="dish-foot">
              <span class="price">%d <small>ج.م</small></span>
              <button class="add" type="button" data-add data-name="%s" data-price="%d" aria-label="ضيف %s للسلة">%s</button>
            </div>
          </div>
        </article>""" % (esc(pill), img, esc(name), esc(name), esc(desc), price, esc(name), price, esc(name), ICON_PLUS))

meal_rows = []
for m in [x for x in menu if x["category"] == "meals"]:
    meal_rows.append("""
          <div class="meal-row reveal">
            <div>
              <h4>%s</h4>
              <p>%s</p>
            </div>
            <div class="meal-buy">
              <span class="price">%d <small>ج.م</small></span>
              <button class="buy" type="button" data-add data-name="%s" data-price="%d">أضف للسلة</button>
            </div>
          </div>""" % (esc(m["name"]), esc(m["description"]), m["price"], esc(m["name"]), m["price"]))

tabs, groups = [], []
for key, label in CATS:
    items = [m for m in menu if m["category"] == key]
    if not items:
        continue
    tabs.append('<button class="tab" data-target="sec-%s" type="button">%s <span class="n">%d</span></button>' % (key, esc(label), len(items)))
    rows = []
    for it in items:
        sizes = it["sizes"] or []
        size_html = ""
        price = it["price"]
        size_label = ""
        if sizes:
            chips = []
            for i, pair in enumerate(sizes):
                lbl, p = pair[0], pair[1]
                chips.append('<button class="size%s" type="button" data-i="%d" aria-pressed="%s">%s · %d</button>' % (" on" if i == 0 else "", i, "true" if i == 0 else "false", esc(lbl), p))
            size_html = '<div class="sizes">%s</div>' % "".join(chips)
            price = sizes[0][1]
            size_label = sizes[0][0]
        tag = '<span class="tag">الأكثر طلباً</span>' if it["popular"] else ""
        rows.append("""
            <div class="item" data-item="%s" data-sizes="%s">
              <div class="item-body">
                <h4 class="item-name">%s %s</h4>
                <p class="item-desc">%s</p>
                %s
              </div>
              <div class="item-buy">
                <span class="price">%d <small>ج.م</small></span>
                <button class="add" type="button" data-add data-name="%s" data-price="%d" aria-label="ضيف %s للسلة">%s</button>
              </div>
            </div>""" % (esc(it["name"]), esc(json.dumps([{"l": a, "p": b} for a, b in sizes], ensure_ascii=False)),
                          esc(it["name"]), tag, esc(it["description"]), size_html, price,
                          esc(it["name"]), price, esc(it["name"]), ICON_PLUS))
    groups.append("""
        <div class="menu-group reveal" id="sec-%s">
          <div class="menu-group-head"><h3>%s</h3><span>%d صنف</span></div>
          <div class="items">%s</div>
        </div>""" % (key, esc(label), len(items), "".join(rows)))


COMBOS = [
    ("وجبة كريسبي", 180, "chicken-platter.webp", "قطع دجاج كرسبي مقرمشة + بطاطس + خبز + ثومية", "وجبة كاملة"),
    ("وجبة دجاج مكسيكي", 195, "crispy-box-2.webp", "دجاج بخلطة البهارات + صوص التورتيلا + بطاطس", "الأكثر طلباً"),
    ("وجبة ميكس جريل", 260, "meal-plate.webp", "تشكيلة مشاوي (كفتة، شيش طاووق، كفتة دجاج) + أرز + بطاطس", "للمشاركة"),
]
combo_cards = []
for name, price, img, desc, badge in COMBOS:
    combo_cards.append("""
        <article class="combo reveal">
          <div class="combo-media">
            <span class="combo-badge">%s</span>
            <img src="assets/img/%s" alt="%s" loading="lazy" width="600" height="375">
          </div>
          <div class="combo-body">
            <h3>%s</h3>
            <p>%s</p>
            <div class="combo-foot">
              <span class="price">%d <small>ج.م</small></span>
              <button class="buy" type="button" data-add data-name="%s" data-price="%d">أضف للسلة</button>
            </div>
          </div>
        </article>""" % (esc(badge), img, esc(name), esc(name), esc(desc), price, esc(name), price))

REVIEWS = [
    ("الحواوشي طالع سخن ومقرمش، والطلب وصل أسرع من المتوقع.", "ع"),
    ("أسهل حاجة إني بطلب على واتساب في دقيقة، والرد سريع.", "م"),
    ("برجر الفراخ حلو بجد، والفرايز تستاهل تطلبها لوحدها.", "أ"),
]
review_cards = []
for quote, initial in REVIEWS:
    review_cards.append("""
        <article class="review reveal">
          <div class="stars">%s%s%s%s%s</div>
          <p>%s</p>
          <div class="who"><span class="avatar">%s</span><div><b>عميل الكشك</b><span>طلب من المنيو</span></div></div>
        </article>""" % (ICON_STAR, ICON_STAR, ICON_STAR, ICON_STAR, ICON_STAR, esc(quote), esc(initial)))
REVIEW_NOTE = "التقييمات دي مكتوبة كنموذج للتصميم — بتستبدل بتقييمات العملاء الحقيقية قبل تشغيل الإعلان."

cats_html = "".join(
    '<a class="cat" href="#sec-%s"><span class="cat-icon">%s</span><span class="cat-label">%s</span><span class="cat-count">%d صنف</span></a>' % (
        key, svg(CAT_ICON[key]), esc(label), len([m for m in menu if m["category"] == key]))
    for key, label in CATS if [m for m in menu if m["category"] == key])

ld_menu = []
for key, label in CATS:
    items = [m for m in menu if m["category"] == key]
    if not items:
        continue
    ld_menu.append({
        "@type": "MenuSection",
        "name": label,
        "hasMenuItem": [{
            "@type": "MenuItem",
            "name": m["name"],
            "description": m["description"],
            "offers": {"@type": "Offer", "price": m["sizes"][0][1] if m["sizes"] else m["price"], "priceCurrency": "EGP"},
        } for m in items],
    })
ld = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "name": "مطعم الكشك",
    "alternateName": "El Kushk",
    "slogan": "طعم بيكمل مزاجك",
    "servesCuisine": ["حواوشي", "برجر", "فرايز"],
    "telephone": CALL_INTL,
    "priceRange": "35 - 550 EGP",
    "openingHoursSpecification": [{
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "opens": "12:00", "closes": "03:00",
    }],
    "hasMenu": {"@type": "Menu", "hasMenuSection": ld_menu},
}
total_items = len(menu)

T = {}
T["LD"] = json.dumps(ld, ensure_ascii=False)
T["WA_MENU"] = menu_wa
T["HERO_WA"] = hero_wa
T["ICON_WA"] = ICON_WA
T["ICON_PHONE"] = ICON_PHONE
T["ICON_ARROW"] = ICON_ARROW
T["ICON_CART"] = ICON_CART
T["ICON_CLOSE"] = ICON_CLOSE
T["POP"] = "".join(pop_cards)
T["MEALS"] = "".join(meal_rows)
T["CATS"] = cats_html
T["TABS"] = "".join(tabs)
T["GROUPS"] = "".join(groups)
T["COMBOS"] = "".join(combo_cards)
T["REVIEWS"] = "".join(review_cards)
T["REVIEW_NOTE"] = REVIEW_NOTE
T["ICON_TRUCK"] = ICON_TRUCK
T["ICON_LEAF"] = ICON_LEAF
T["ICON_CLOCK"] = ICON_CLOCK
T["ICON_FLAME"] = ICON_FLAME
T["TOTAL"] = str(total_items)
T["PHONE_LOCAL"] = PHONE_LOCAL
T["PHONE_HTML"] = '<span dir="ltr">%s</span>' % PHONE_LOCAL
T["CALL_HTML"] = '<span dir="ltr">%s</span>' % CALL_LOCAL
T["CALL_INTL"] = CALL_INTL
T["PHONE_INTL"] = PHONE_INTL

tmpl = open("/tmp/site/template.html", encoding="utf-8").read()
doc = tmpl
for k, v in T.items():
    doc = doc.replace("{{%s}}" % k, v)
left = [k for k in T if "{{%s}}" % k in doc]
if left:
    raise SystemExit("unreplaced tokens: %s" % left)
import hashlib

def _v(path):
    return hashlib.sha1(open(path, "rb").read()).hexdigest()[:10]

doc = doc.replace('href="styles.css"', 'href="styles.css?v=%s"' % _v("/tmp/site/styles.css"))
doc = doc.replace('src="app.js"', 'src="app.js?v=%s"' % _v("/tmp/site/app.js"))
open("/tmp/site/index.html", "w", encoding="utf-8").write(doc)
print("index.html", len(doc), "bytes;", total_items, "items;", len(groups), "groups")
