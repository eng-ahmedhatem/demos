# DEV_HANDOFF — درع التميز (dr3-altamayoz.com)
**Spec Version:** v1.1 + Addendum v1.2 | **Design Version:** v1.1 | **التاريخ:** 2026-12-22

## 0. نوع المشروع
- **النوع:** إعادة تصميم موقع موجود بالكامل.
- **الموقع الحالي:** https://dr3-altamayoz.com — WordPress (Rank Math).
- **المنصة المستهدفة:** WordPress + Elementor + WooCommerce (Catalog mode: الشراء على واتساب، من غير سلة ولا دفع).
- **اللغات:** عربي بس (RTL). بلوك إنجليزي واحد في صفحة التصدير (`dir="ltr"`).
- **الديمو:** https://github.com/eng-ahmedhatem/demos/tree/main/dr3-altamayoz (على Vercel: `/dr3-altamayoz/`).

### ملخص القرارات
- **الاتجاه:** "التموجة". لغة بصرية صناعية دقيقة: كحلي اللوجو + كريمي، وموتيف تموج اللوح (البروفايل) والمسطرة في كل الموقع.
- **الألوان:** كحلي `#082441` (أساسي) · كريمي `#F4EEE3` (خلفية) · دهبي `#C9A24B` (CTA بس، والنص عليه كحلي 6.5:1، والنص الدهبي على الفاتح `#7A5C17`) · أخضر `#25D366` (واتساب بس) · أزرق قياس `#4F7FB0` (رسومات ومقاسات).
- **الخطوط:** Beiruti (عناوين) + Readex Pro (نص). الأرقام إنجليزي و`tabular-nums` وفاصلة آلاف.
- **اللحظة المميزة:** الحاسبة بترسم السقف 3D وتقسّمه ألواح مترقمة، والبروفايل بيتحوّل من لوح لقرميد. ومعاهم "جوه اللوح" (الطبقات بتنفصل).
- **الحاجة المصنوعة مخصوص:** رسومات البروفايل المرسومة بالكود لكل منتج (عدد الطبقات واللون)، ورسومات السقف الأيزومترية.
- **الحركة:** مستوى 2 + لحظة واحدة سينمائية. أول شاشة مش بتستنى أي أنيميشن. من غير GSAP: كل الحركة CSS + IntersectionObserver.

## بيانات البيزنس (من ملف التخطيط والموقع الحالي)
| البند | القيمة |
|---|---|
| التليفون | 0100 202 0182 (`+201002020182`) |
| واتساب أفراد / مقاولين / تصدير | 201002020182 للتلاتة. **ناقصة:** أرقام منفصلة لكل قسم لو موجودة |
| فرع 6 أكتوبر (الإدارة والمخزن) | **ناقص:** فيه عنوانين مختلفين في الموقع الحالي (Open Item `ADDR_OCT`) |
| فرع البساتين (الفرع التجاري) | **ناقص** |
| لينكات الخرايط | **ناقصة** (`branches[].mapUrl`، ولحد ما توصل بيتعمل بحث جوجل بالعنوان) |
| مواعيد العمل | **ناقصة** (`company.hours`) |
| السجل التجاري / البطاقة الضريبية | **ناقصين** |
| السوشيال | **ناقص** (`company.social`) |
| الكتالوج PDF | موجود على الموقع الحالي (`company.catalogPdf`) |

## 1. الصفحات
| الملف | الـ Slug | الحالة | ملاحظات |
|---|---|---|---|
| index.html | `/` | ✅ | 14 سيكشن (الملف بيقول 12 بالكتير، والمنتجات والمقالات اتضافوا بطلب صاحب المشروع) |
| calculator.html | `/حاسبة-الأسقف/` | ✅ | C1 كاملة: 5 أشكال سقف + "عارف المساحة" |
| template-product.html | `/product/{slug}/` | ✅ | قالب WooCommerce واحد لكل المنتجات (`?p=slug` في البروتوتايب). فيه شريط مميزات، وناف أقسام ثابت |
| category-sheets.html | `/بديل-الصاج/` | ✅ | الدليل الطويل = المحتوى الحالي يتنقل زي ما هو |
| category-tiles.html | `/قرميد-بلاستيك-للأسطح/` | ✅ | نفس القالب |
| prices-sheets.html / prices-tiles.html | `/اسعار-بديل-الصاج/` · `/اسعار-القرميد-البلاستيك/` | ✅ | جدول + فلاتر، وعلى الموبايل كروت |
| contractors.html | `/للمقاولين/` | ✅ | |
| warranty.html | `/الضمان/` | ✅ | |
| shipping.html | `/الشحن-والتوصيل/` | ✅ | بحث + قايمة الـ 27 محافظة |
| inspection.html | `/طلب-معاينة/` | ✅ | فورم Forminator |
| thank-you.html | `/شكرا/` | ✅ | بعد فورم المعاينة وفورم التواصل |
| about.html | `/about-the-company/` | ✅ v1.2 | |
| contact.html | `/contact-us/` | ✅ v1.2 | فورم "سيب رقمك ونكلمك" |
| projects.html | `/سابقة-أعمال-درع-التميز/` | ✅ v1.2 | فلاتر + Modal (فيه لينك لصفحة المشروع) + Empty state |
| template-project.html | `/project/{slug}/` | ✅ | قالب المشروع الواحد: CPT "project" بحقول ACF (العنوان، التاريخ، المحافظة، المساحة، المنتج، السُمك، اللون، المدة، الوصف، الصور) |
| certifications.html | `/product-tests-and-certifications/` | ✅ v1.2 | |
| export.html | `/export-department/` | ✅ v1.2 | |
| blog.html | المدونة (الأرشيف) | ✅ | أحدث 3 مقالات فوق، وفلتر (بحث بيعلّم الكلمة، قسم، سنة، ترتيب، شبكة/قايمة، شيبس للفلاتر الشغالة)، وسايدبار ثابت (الأقسام، أحدث المقالات، الحاسبة). الحالة في الـ URL، و`/` بيفتح البحث |
| blog-post.html | `/{post-slug}/` | ✅ | قالب Single Post: شريط مشاركة ثابت، والفهرس والحاسبة ثابتين على الجنب، وكارت الكاتب، وستايل لكل عناصر المحرر (قوايم، اقتباس، جداول، صور) |
| style-guide.html | — | مرجع | الألوان والخطوط والمكونات بكل حالاتها |

## 2. Design Tokens
الأسماء بالأدوار (`--color-*`) مربوطة بالـ Tokens اللي المكونات بتستخدمها (`--c-*`). اربط `--color-*` بـ Elementor Global Colors.
```css
:root{
  /* color — role names (map these to Elementor Global Colors). The --c-* names below are what components use. */
  --color-primary:var(--c-ink);      /* #082441 navy */
  --color-secondary:var(--c-cream);  /* #F4EEE3 page background */
  --color-text:var(--c-ink-2);       /* #45505D body text */
  --color-accent:var(--c-accent);    /* #C9A24B CTA only */
  --color-surface:var(--c-paper);    /* #FFFDF9 cards */
  --color-whatsapp:var(--c-wa);      /* #25D366 WhatsApp buttons only */
  --color-measure:var(--c-measure);  /* #4F7FB0 dimensions, rulers, drawings */
  /* color — brand */
  --c-ink:#082441;          /* brand navy (logo) — text, dark surfaces. 13.6:1 on cream */
  --c-ink-hover:#0E3561;
  --c-ink-2:#45505D;        /* secondary text. 7.1:1 on cream */
  --c-muted:#56606C;        /* captions/meta. 5.5:1 on cream */
  --c-cream:#F4EEE3;        /* page background */
  --c-cream-2:#EBE2D2;      /* sunken surfaces, chips, wells */
  --c-paper:#FFFDF9;        /* raised surfaces (cards, inputs) */
  --c-line:rgba(8,36,65,.12);
  --c-line-strong:rgba(8,36,65,.28);
  /* color — action (one accent, CTA only) */
  --c-accent:#C9A24B;       /* gold — primary CTA fill only */
  --c-accent-hover:#D8B566;
  --c-gold-text:#7A5C17;   /* gold for text on cream/paper · 5.4:1 */
  --c-on-accent:#082441;    /* 6.5:1 on gold */
  --c-wa:#25D366;           /* WhatsApp buttons only */
  --c-wa-hover:#2BE070;
  --c-on-wa:#062417;        /* 8.3:1 */
  /* color — measurement & detail (never CTA) */
  --c-measure:#4F7FB0;      /* graphics/dimension lines only (3.6:1, non-text) */
  --c-measure-text:#3E6C9C; /* when measurement colour carries text (4.8:1) */
  --c-sky:#8FB8E6;          /* detail on navy (7.6:1) */
  --c-on-ink:#F4EEE3;
  --c-on-ink-2:#C9D3DE;     /* 10.4:1 on navy */
  /* color — product (imagery & swatches only) */
  --c-tile:#B5532A;
  --c-sheet:#9FB0C3;
  /* color — feedback */
  --c-error:#B42318;  --c-error-bg:#FCEDEB;
  --c-success:#1E7A46; --c-success-bg:#E8F4EC;
  --c-warn:#8A5A00;   --c-warn-bg:#FBF1DC;
  /* type */
  --f-display:'Beiruti Variable','Beiruti','Noto Kufi Arabic',system-ui,sans-serif;
  --f-body:'Readex Pro Variable','Readex Pro','IBM Plex Sans Arabic',system-ui,sans-serif;
  --fs-display:clamp(2.75rem,1.6rem + 5.6vw,7rem);   /* hero H1 */
  --fs-h2:clamp(2rem,1.45rem + 2.4vw,3.5rem);
  --fs-h3:clamp(1.35rem,1.2rem + .7vw,1.75rem);
  --fs-h4:1.125rem;
  --fs-lead:clamp(1.02rem,.98rem + .25vw,1.15rem);
  --fs-body:1rem;
  --fs-small:.875rem;
  --fs-caption:.8125rem;
  --lh-display:1.12;  /* Beiruti display — tall ascenders already */
  --lh-heading:1.35;
  --lh-body:1.8;
  --fw-display:900; --fw-heading:800; --fw-strong:600; --fw-body:400;
  /* space — 4pt scale */
  --s-1:4px; --s-2:8px; --s-3:12px; --s-4:16px; --s-5:24px; --s-6:32px;
  --s-7:48px; --s-8:64px; --s-9:96px; --s-10:128px;
  --gutter:clamp(16px,4vw,48px);
  --section:clamp(64px,8vw,128px);
  --maxw:1320px;
  /* radius — two values only */
  --r-sm:10px;   /* controls, chips, inputs, buttons */
  --r-lg:18px;   /* cards, sheets, media */
  /* elevation — navy-tinted, neutral, always offset + blur */
  --sh-1:0 1px 0 rgba(8,36,65,.06),0 2px 6px -2px rgba(8,36,65,.10);
  --sh-2:0 1px 0 rgba(8,36,65,.06),0 12px 28px -14px rgba(8,36,65,.30);
  --sh-3:0 1px 0 rgba(8,36,65,.06),0 24px 50px -24px rgba(8,36,65,.38);
  /* motion */
  --d-fast:150ms; --d-ui:200ms; --d-ui-slow:250ms;
  --d-reveal:700ms; --d-signature:900ms;
  --ease-out:cubic-bezier(.22,1,.36,1);
  --ease-in-out:cubic-bezier(.65,0,.35,1);
  /* layout */
  --header-h:72px; --header-h-sm:56px; --bar-h:68px;
}
```

## 3. الخطوط
| الخط | الاستخدام | الأوزان | المصدر |
|---|---|---|---|
| Beiruti Variable | العناوين والأرقام الكبيرة | 200–900 (المستخدم 700 و800) | `@fontsource-variable/beiruti` |
| Readex Pro Variable | النص والواجهة | 160–700 (المستخدم 400 و500 و600 و700) | `@fontsource-variable/readex-pro` |

في البروتوتايب بيتحملوا من `cdn.jsdelivr.net/npm/@fontsource-variable/...`. في WordPress حمّلهم Local (Elementor › Custom Fonts أو من الثيم) وخلي `font-display: swap`.

## 4. المكتبات
| المكتبة | النسخة | المصدر | بتستخدم في |
|---|---|---|---|
| مفيش | — | — | Vanilla JS بالكامل. مفيش GSAP ولا jQuery ولا Swiper |
| الأيقونات | Sprite خاص (40 أيقونة خطية + لوجوهات السوشيال) | `assets/icons/sprite.svg` | `<use href="#icon-NAME">`. البروتوتايب بيحط الـ Sprite جوه كل صفحة عشان المعاينة من `file://` تشتغل |

## 5. الـ Breakpoints
Mobile-first، `min-width` لفوق: **768 · 1024 · 1440** (مقاسات Elementor). و`max-width` = الرقم − 1. مكتوبين في أول `dr3.css`.

## 6. المكونات
| المكوّن | الـ Class | `data-component` | الحالات | سلوك الـ JS |
|---|---|---|---|---|
| الحاسبة الكاملة / المدمجة | `.calc` | `calculator` (`data-mode="full\|inline"`) | فاضي، خطأ لكل حقل، نتيجة، "قريباً" لو الثوابت ناقصة، استكمال حسبة محفوظة | `calculator.js`: الحساب، الرسمة، المقارنة، الشحن، واتساب، PDF، اللينك. بتشتغل أكتر من نسخة في الصفحة |
| الحاسبة المصغرة (الهيرو) | `.calc-card` | `calc-mini` | | بتبعت المقاسات للحاسبة الكاملة في الـ URL |
| مقارنة المناشئ (C2) | `.cmp` | `comparison` | تاب صاج/قرميد | |
| جوه اللوح (C3) | `.layers` | `layers` | طبقة مختارة | الطبقات بتنفصل مع السكرول |
| صوت المطر (C4) | `.audio` | `audio-compare` | تشغيل/إيقاف | WebAudio، ملفات الصوت الحقيقية في `media.audio` |
| نوع العميل (C7) | `.aud__inner` | `audience` | | بيحفظ النوع وبيفلتر المشاريع ويغيّر الـ CTA |
| كارت المنتج (C9) | `.prod` | (جوه `products`) | بسعر / "اسأل عن السعر" | الرسمة من `productVisual()` |
| المشاريع (C10) | `.proj` / `.pcard` | `projects` | فلتر، فاضي، Modal | `data-modal="1"` في صفحة سابقة الأعمال |
| الريلز (C6) | `.reels` | `reels` | | |
| الآراء | `.voices` | `testimonials` | رأي مختار | Tabs بالكيبورد + Swipe |
| الفروع (A7) | `.branch` | `branches` | خريطة صورة / بديل مرسوم | |
| الأسئلة | `.acc` | `accordion` | واحد مفتوح بس | |
| منيو واتساب الأقسام | `.sheet` | `wa-sheet` (يتفتح بـ `data-wa-sheet`) | | Bottom sheet على الموبايل |
| شريط الموبايل | `.mbar` | — | 3 أشكال | بيختفي مع الكيبورد |
| المدونة | `.btools` / `.bcard` | `blog` | بحث، قسم، سنة، ترتيب، شبكة/قايمة، فاضي، المزيد | `blog.js` |
| المقال | `.post-body` / `.toc` / `.share` | `toc` · `share` | الفهرس بيعلّم الجزء الحالي | `blog.js`: مدة القراءة، شريط التقدم، المشاركة |
| الهيدر | `.site-header` | `site-header` | اللينكات في النص (Pill)، الحالي كحلي | Grid 3 أعمدة على ≥1024. من 1024 لـ 1279 رقم التليفون أيقونة بس |
| ناف أقسام المنتج | `.pdp-nav` | `pdp-nav` | القسم الحالي متعلّم | ثابت تحت الهيدر |
| صفحة المشروع | `.pj-*` | `project` | | `project.js`: بيقرا المشروع وبيملى الحقول والجاليري (Lightbox) والسابق/التالي |
| الفورمز | `.form-card` | `inspection-form` · `lead-form` | خطأ لكل حقل، إرسال، فشل | `pages.js` |

## 7. الحركة والتفاعلات
| العنصر | الحركة | بتشتغل إمتى | في الموبايل | في Reduced Motion |
|---|---|---|---|---|
| ظهور السكاشن (`data-reveal`) | `transform` + `opacity` خفيف | أول ما السيكشن يدخل الشاشة | نفسها | من غير حركة |
| البروفايل (الهوية) | تبديل لوح ↔ قرميد | مع اختيار المادة | نفسها | تبديل فوري |
| رسمة السقف 3D | دخول 520ms | مع أي تغيير في المقاسات | نفسها | من غير حركة |
| جوه اللوح | الطبقات بتنفصل | مع السكرول | نفسها | الطبقات مفصولة ثابتة |
| الكروت | رفع 3–4px + زووم الصورة | Hover | — | من غير حركة |
| الآراء | تبديل النص 180ms | اختيار رأي | Swipe | فوري |
| المقال | شريط التقدم + زرار مشاركة عايم | السكرول | الزرار عالموبايل بس | الشريط شغال (مش حركة) |

أول شاشة: الـ H1 والـ CTA ظاهرين من غير ما يستنوا أي حركة. مفيش Smooth Scroll ولا Preloader.

## 8. الفورمز
| الفورم | الصفحة | الحقول والـ Validation | بعد الإرسال | **محتاج Backend** |
|---|---|---|---|---|
| طلب معاينة | inspection.html | الاسم · الموبايل `^01[0125][0-9]{8}$` · المحافظة (27). الرسايل حرفيًا من §4 | تحويل لـ `/شكرا/`، والزرار بيتقفل | Forminator + إيميل/واتساب للمبيعات |
| سيب رقمك ونكلمك | contact.html | الاسم · الموبايل · المحافظة · محتاج إيه؟ (6 اختيارات) · رسالة (500 حرف) | تحويل لـ `/شكرا/` | Forminator |
| الحاسبة | calculator + المنتج + المقال | المقاسات (من 1 لـ 60 م، المساحة لحد 5000 م²) والزاوية والمحافظة | رسالة واتساب جاهزة + شاشة تأكيد + PDF | مفيش (كلها في المتصفح). لو عايزين تسجيل الطلبات: Webhook |

`action="{{FORM_ENDPOINT}}"`: في البروتوتايب الإرسال متمثّل وبيودي على صفحة الشكر.

## 9. أحداث التتبع
كل CTA عليه `data-event`، والأحداث بتتبعت لـ `window.dataLayer` (`{event, ...params}`). الأحداث اللي فيها `{slug}` أو `{dept}` بتتكوّن من البيانات.

| الحدث `data-event` | الصفحات |
|---|---|
| `click_about_certificates` | about |
| `click_about_service_clear` | about |
| `click_about_service_sheets` | about |
| `click_about_service_tiles` | about |
| `click_about_warranty` | about |
| `click_blog_all` | index |
| `click_calc_about_hero` | about |
| `click_calc_blog_end` | blog-post |
| `click_calc_blog_inline` | blog-post |
| `click_calc_blog_side` | blog-post |
| `click_calc_category_hero` | category-sheets, category-tiles |
| `click_calc_contact` | contact |
| `click_calc_footer_cta` | about, blog, category-sheets, category-tiles, certifications, index, prices-sheets, prices-tiles, projects, shipping |
| `click_calc_header` | about, blog-post, blog, calculator, category-sheets, category-tiles, certifications, contact, contractors, export, index, inspection, prices-sheets, prices-tiles, projects, shipping, template-product, thank-you, warranty |
| `click_calc_hero` | index |
| `click_calc_hero_mini` | index |
| `click_calc_inspection` | calculator, template-product |
| `click_calc_pdf` | calculator, template-product |
| `click_calc_product_tile-tr` | template-product |
| `click_calc_project_modal` | projects |
| `click_calc_send_whatsapp` | calculator, template-product |
| `click_calc_share_link` | calculator, template-product |
| `click_calc_sticky` | about, blog-post, blog, category-sheets, category-tiles, certifications, contact, contractors, export, index, inspection, prices-sheets, prices-tiles, projects, shipping, template-product, thank-you, warranty |
| `click_call_calc_fallback` | calculator, template-product |
| `click_call_contact` | contact |
| `click_call_footer_cta` | about, blog-post, blog, calculator, category-sheets, category-tiles, certifications, contact, contractors, export, index, inspection, prices-sheets, prices-tiles, projects, shipping, template-product, thank-you, warranty |
| `click_call_header` | about, blog-post, blog, calculator, category-sheets, category-tiles, certifications, contact, contractors, export, index, inspection, prices-sheets, prices-tiles, projects, shipping, template-product, thank-you, warranty |
| `click_call_sticky` | about, blog-post, blog, category-sheets, category-tiles, certifications, contact, contractors, export, index, inspection, prices-sheets, prices-tiles, projects, shipping, thank-you, warranty |
| `click_catalog_download` | contractors |
| `click_catalog_download_about` | about |
| `click_category_sheets` | index |
| `click_category_tiles` | index |
| `click_certificates` | index |
| `click_projects_all` | index |
| `click_share_copy` | blog-post |
| `click_share_facebook` | blog-post |
| `click_share_linkedin` | blog-post |
| `click_share_native` | blog-post |
| `click_share_telegram` | blog-post |
| `click_share_whatsapp` | blog-post |
| `click_share_x` | blog-post |
| `click_warranty_details` | index |
| `click_whatsapp_about_consult` | about |
| `click_whatsapp_about_hero` | about |
| `click_whatsapp_b2b_footer` | contractors |
| `click_whatsapp_b2b_hero` | contractors |
| `click_whatsapp_blog_end` | blog-post |
| `click_whatsapp_contact` | contact |
| `click_whatsapp_export_en` | export |
| `click_whatsapp_export_footer` | export |
| `click_whatsapp_export_hero` | export |
| `click_whatsapp_hero` | index |
| `click_whatsapp_inspection` | inspection |
| `click_whatsapp_product_tile-tr` | template-product |
| `click_whatsapp_sticky` | about, blog-post, blog, calculator, category-sheets, category-tiles, certifications, contact, contractors, export, index, inspection, prices-sheets, prices-tiles, projects, shipping, template-product, thank-you, warranty |
| `click_whatsapp_test_report` | certifications |
| `click_whatsapp_thankyou` | thank-you |
| `click_whatsapp_warranty` | warranty |
| `submit_contact_form` | contact |
| `submit_inspection_form` | inspection |
| `use_audience_select_contractor` | index |
| `use_audience_select_farm` | index |
| `use_audience_select_home` | index |
| `use_audio_compare_metal` | category-sheets, index |
| `use_audio_compare_upvc` | category-sheets, index |
| `use_blog_filter` | blog |
| `use_blog_load_more` | blog |
| `use_blog_search` | blog |
| `use_blog_sort` | blog |
| `use_projects_filter` | projects |
| `use_test_video_fire` | certifications |
| `use_test_video_impact` | certifications |

أحداث بتتبعت من الـ JS (مش على زرار): `use_calc_start` · `use_calc_complete` · `use_calc_compare` · `use_calc_slope_helper` · `use_calc_length_optimizer` · `use_calc_addon_{addon}` · `use_audience_select_{type}` · `use_audio_compare_{metal|upvc}` · `use_layers_explorer` · `use_color_preview` · `variant_select` · `use_price_filter` · `use_shipping_lookup` · `use_project_open` · `use_about_gallery` · `use_testimonial_select` · `use_blog_search` · `click_whatsapp_float_{retail|b2b|export}`.
**مش متنفذ:** `use_heat_slider` (سيكشن C5 اختبار الحرارة COULD ومفيش داتا، فمتعملش).

## 10. SEO لكل صفحة
| الصفحة | Title | Meta | H1 | Schema |
|---|---|---|---|---|
| about.html | عن درع التميز للمقاولات والتوريدات | فرعين في 6 أكتوبر والبساتين | درع التميز بتورّد وتركّب ألواح بديل الصاج والقرميد البلاستيك لكل محافظات مصر. +{{YEARS_EXPERIENCE}} سنة في المقاولات، وفرعين في 6 أكتوبر والبساتين. | درع التميز للمقاولات والتوريدات | AboutPage, BreadcrumbList, LocalBusiness, Organization |
| blog-post.html | كيفية حساب كمية بديل الصاج وعدد ألواح UPVC للسقف — درع التميز | — | كيفية حساب كمية بديل الصاج وعدد ألواح UPVC للسقف | BlogPosting, BreadcrumbList, FAQPage, Organization |
| blog.html | المقالات — درع التميز | مقالات درع التميز عن بديل الصاج والقرميد البلاستيك. | المقالات | Blog, BreadcrumbList, Organization |
| calculator.html | حاسبة أسقف بديل الصاج والقرميد | عدد الألواح والتكلفة — درع التميز | اكتب مقاسات سقفك واعرف عدد الألواح والإكسسوارات والتكلفة التقريبية، وقارن بين المصري والتركي والكوري. ابعت الحسبة على واتساب بضغطة. | حاسبة الأسقف | BreadcrumbList, Organization, WebApplication |
| category-sheets.html | بديل الصاج UPVC: الأنواع والأسعار والمقاسات — درع التميز | ألواح بديل صاج UPVC مصري وتركي وكوري، سُمك 2 و2.5 و3 مم وطول 6 م. قارن بين الأنواع واحسب الكمية لسقفك. | بديل الصاج UPVC: الأنواع والأسعار | BreadcrumbList, CollectionPage, Organization |
| category-tiles.html | قرميد بلاستيك للأسطح: الأنواع والأسعار والألوان — درع التميز | قرميد بلاستيك PVC مصري وتركي وكوري بطول 5.50 و5.93 م. قارن الأنواع والألوان واحسب عدد الألواح لسقفك. | قرميد بلاستيك للأسطح: الأنواع والأسعار | BreadcrumbList, CollectionPage, Organization |
| certifications.html | اختبارات ألواح بديل الصاج والقرميد البلاستيك — درع التميز | فيديوهات اختبار ألواح درع التميز لمقاومة الكسر والحريق، وتقارير الاختبار المتاحة لكل منتج. | اختبارات ألواحنا | BreadcrumbList, VideoObject, WebPage |
| contact.html | تواصل مع درع التميز | واتساب وتليفون وفروع 6 أكتوبر والبساتين | كلمنا على واتساب أو بالتليفون، أو زور فرع 6 أكتوبر أو البساتين. وتقدر تحسب سقفك وتبعت الحسبة كاملة على واتساب. | كلمنا بالطريقة اللي تريحك | BreadcrumbList, ContactPage, LocalBusiness, Organization |
| contractors.html | أسعار كميات بديل الصاج والقرميد للمقاولين والشركات — درع التميز | توريد ألواح بديل صاج وقرميد بلاستيك بالكميات للمقاولين والمصانع. ابعت المقايسة على واتساب، ومقاسات مخصوصة، وتوريد لكل المحافظات. | أسعار كميات للمقاولين والشركات | BreadcrumbList, Organization, Service |
| export.html | تصدير ألواح بديل الصاج والقرميد البلاستيك من مصر — درع التميز | توريد ألواح UPVC بديل الصاج والقرميد البلاستيك PVC للتصدير من مصر. ابعت الكمية والدولة على واتساب قسم التصدير. | تصدير ألواح بديل الصاج والقرميد البلاستيك من مصر | BreadcrumbList, WebPage |
| index.html | بديل الصاج والقرميد البلاستيك | احسب سقفك أونلاين — درع التميز | ألواح بديل صاج وقرميد بلاستيك مصري وتركي وكوري بأسعار معلنة. احسب عدد الألواح والتكلفة لسقفك في دقيقة، وتوريد وتركيب لكل المحافظات. | احسب سقفك قبل ما تتصل | FAQPage, LocalBusiness, Organization |
| inspection.html | اطلب معاينة لسقفك — درع التميز | سيب اسمك ورقمك ومحافظتك، وفريقنا يكلمك يحدد ميعاد معاينة ويأكد مقاسات سقفك. | اطلب معاينة لسقفك | BreadcrumbList, Organization |
| prices-sheets.html | أسعار بديل الصاج UPVC 2026 | مصري وتركي وكوري — درع التميز | جدول أسعار بديل الصاج حسب المنشأ والسُمك والطول، محدّث في 2026-12-19. احسب تكلفة سقفك بالكامل في دقيقة. | أسعار بديل الصاج UPVC | BreadcrumbList, Organization |
| prices-tiles.html | أسعار القرميد البلاستيك 2026 | مصري وتركي وكوري — درع التميز | جدول أسعار القرميد البلاستيك حسب المنشأ والسُمك والطول، محدّث في 2026-12-19. احسب تكلفة سقفك بالكامل في دقيقة. | أسعار القرميد البلاستيك | BreadcrumbList, Organization |
| projects.html | سابقة أعمال درع التميز | أسقف بديل صاج وقرميد بلاستيك | صور أسقف ركّبتها درع التميز لمصانع وهناجر وفلل وبرجولات، ومع كل مشروع المحافظة والمساحة ونوع الألواح. | أسقف ركّبناها | BreadcrumbList, CollectionPage, ImageGallery |
| shipping.html | توصيل ألواح بديل الصاج والقرميد لكل محافظات مصر — درع التميز | اختار محافظتك واعرف تكلفة ومدة توصيل الألواح. الشحن مجاني للطلبات اللي فوق 100,000 جنيه. | التوصيل لكل محافظات مصر | BreadcrumbList, Organization, WebPage |
| template-product.html | قرميد بلاستيك تركي 3 طبقات | السعر والمقاسات والألوان — درع التميز | قرميد بلاستيك تركي، 3 طبقات حماية، سُمك 2 · 2.5 · 3 مم. السعر يبدأ من 1,350 ج/لوح. احسب عدد الألواح لسقفك وابعت الحسبة على واتساب. | قرميد بلاستيك تركي 3 طبقات | AggregateOffer, BreadcrumbList, Organization, Product |
| thank-you.html | وصلنا طلبك — درع التميز | — | وصلنا طلبك | Organization |
| warranty.html | ضمان ألواح بديل الصاج والقرميد البلاستيك — درع التميز | ضمان 10 سنين ضد عيوب الصناعة. اعرف الضمان بيغطي إيه، ومبيغطيش إيه، وإزاي تقدّم طلب ضمان. | ضمان  سنين ضد عيوب الصناعة | BreadcrumbList, Organization, WebPage |

`{{...}}` في الـ Title أو الـ Meta = قيمة من الـ config (Rank Math Variables).

## 12ب. القوايم المتكررة والخانات
| الصفحة | `data-repeater` |
|---|---|
| about.html | `branches` · `commitments` · `gallery` · `services` · `stats` |
| blog-post.html | `posts` |
| blog.html | `posts` |
| category-sheets.html | `faq` · `products` · `thickness` · `uses` |
| category-tiles.html | `faq` · `products` · `thickness` · `uses` |
| certifications.html | `certificates` · `videos` |
| contact.html | `branches` · `faq` · `ways` |
| contractors.html | `projects` · `steps` · `tech` · `why` |
| export.html | `export-products` |
| index.html | `testimonials` |
| prices-sheets.html | `prices` |
| prices-tiles.html | `prices` |
| projects.html | `projects` |
| shipping.html | `shipping` |
| template-product.html | `compare` · `faq` · `gallery` · `related` · `specs` |
| warranty.html | `claim-steps` · `warranty` · `warranty-years` |

الخانات جوه كل عنصر عليها `data-field` (title · text · image · link · button · number · ...). القوايم اللي بتترسم من `config.js` في البروتوتايب (المنتجات، المشاريع، الآراء، المقالات، الفروع، الشحن) في WordPress بتبقى: **WooCommerce query** للمنتجات، **Posts query** للمقالات، و**Repeater / ACF / JetEngine** للباقي.

## 11. الصور
### الصور المؤقتة من الإنترنت (Pexels)
كلها عليها شارة "من الإنترنت"، ومتوحّدة بالـ CSS (`saturate(.88) contrast(1.05)` + تدرّج كحلي). **ممنوع تتعرض على إنها مشاريع الشركة.**
| المكان | الصفحة | الرابط | أولوية الاستبدال |
|---|---|---|---|
| خلفية الهيرو / الأقسام (`stock.hero`) | index | https://www.pexels.com/photo/17113695/ | 🔴 عالية |
| كارت بديل الصاج (`stock.sheets`) | index، category-sheets | https://www.pexels.com/photo/19408308/ | 🔴 عالية |
| كارت القرميد (`stock.tiles`) | index، category-tiles | https://www.pexels.com/photo/925684/ | 🔴 عالية |
| صوت المطر (`stock.rain`) | index | https://www.pexels.com/photo/9586506/ | 🟡 متوسطة |
| خطوات التركيب (`stock.install`) | index | https://www.pexels.com/photo/37704240/ | 🟡 متوسطة |
| صور المقارنة (`stock.cmpSheet` / `cmpTile`) | index | https://www.pexels.com/photo/18289258/ · https://www.pexels.com/photo/19603110/ | 🟡 متوسطة |
| الـ CTA الختامي (`stock.cta`) | كل الصفحات | https://www.pexels.com/photo/12319412/ | 🟢 منخفضة |
| هيرو التصدير (`stock.export`) | export | https://www.pexels.com/photo/4483610/ | 🔴 عالية |
| 4 مشاريع مثال (`media.projects[].stock`) | index، projects | https://www.pexels.com/photo/28720913/ · https://www.pexels.com/photo/18275847/ · https://www.pexels.com/photo/31763541/ · https://www.pexels.com/photo/38340835/ | 🔴 عالية: لازم تتبدل بمشاريع حقيقية أو تتشال |

**صور حقيقية من الموقع الحالي:** اللوجو، وصور المنتجات، وصورتين سابقة أعمال، وصور المقالات الـ 17.
**أماكن فاضية مقصودة (ممنوع Stock فيها بقرار v1.2):** صورة هيرو عن الشركة، وصورة القصة، وجاليري المخزن (6)، وصور الخرايط، وبوسترات فيديوهات الاختبار.

### Image Brief (كل الصور كأنها من جلسة تصوير واحدة)
**الجو العام:** نهار صافي، شمس مصرية دافية، سما زرقا فاتحة. ألوان: كحلي، كريمي، رمادي ألواح، طوبي القرميد. عدسة 35mm في مستوى العين أو من فوق شوية. من غير ناس بيبصّوا للكاميرا، ومن غير نصوص أو علامات تجارية تانية.
| الصورة | النسبة | الزاوية والإضاءة | العناصر | الممنوع | Prompt |
|---|---|---|---|---|---|
| هيرو عن الشركة | 4:3 | زاوية واسعة من مدخل المخزن، نور نهار جانبي | رصّات ألواح بالمقاسات، لوجو الشركة على الحيطة | فوضى، عمال من غير معدات أمان | `Wide interior photo of a clean Egyptian roofing-materials warehouse, neat stacks of corrugated UPVC sheets and terracotta PVC roof tiles on pallets, daylight from a side roller door, warm cream and navy tones, documentary style, 35mm, no people facing camera, no text` |
| القصة / التركيب | 5:4 | من مستوى السقف، شمس العصر | فريق بخوذات بيثبت ألواح على جمالون حديد | زوايا خطرة من غير حبال أمان | `Two installers in safety helmets fixing grey corrugated UPVC roof sheets onto a steel truss in Egypt, late-afternoon sun, clear sky, realistic documentary photo, 35mm, faces turned away` |
| جاليري المخزن ×6 | 4:3 | نفس إضاءة الهيرو | تحميل عربية، رصّ بالمقاسات، قرميد بالألوان، بالتات متغلفة | — | `Documentary photo inside an Egyptian roofing warehouse, {subject}, daylight, cream walls, navy accents, 35mm, consistent color grade` |
| مشروع (لكل مشروع) | 4:3 + صور إضافية | من الأرض بزاوية 30°، نهار | السقف كامل + المبنى | فلاتر قوية، HDR مبالغ | `Finished {roof type} roof made of {product} on a {building type} in {governorate}, Egypt, clear blue sky, midday, realistic architectural photo, 35mm` |
| هيرو التصدير | 4:3 | لقطة جانبية | ألواح متغلفة بالبلاستيك على بالتات جنب كونتينر | — | `Pallets of shrink-wrapped corrugated UPVC roofing sheets ready for export beside a shipping container, Egyptian port yard, daylight, realistic, 35mm` |
| بوستر اختبار الكسر / الحريق | 16:9 | قريب | اللوح في لحظة الاختبار | لهب مبالغ فيه | `Close-up of a corrugated UPVC roofing sheet during an impact (or flame) test in a simple workshop, neutral background, realistic, 16:9` |

## 12. المحتوى الناقص (Open Items)
كل القيم دي في `assets/js/config.js`، وأي قيمة `null` بتظهر في الديمو كمثال متعلّم عليه (أضف `class="show-ph"` على `<html>` عشان تشوف الإطار). لما `showDemoMedia: false` السكاشن الفاضية بتختفي.
- **أرقام:** `YEARS_EXPERIENCE` · `WARRANTY_YEARS` · `PROJECTS_COUNT` · `FOUNDED_YEAR` · `CR_NUMBER` · `TAX_ID` · ثوابت الحاسبة لكل منتج (العرض الفعّال، الركوب، الكاب، التثبيت، الأسعار) · أسعار الإضافات · جدول الشحن (27 محافظة) · مواعيد الرد والتوريد.
- **عناوين وخرايط:** `ADDR_OCT` (تعارض)، `ADDR_BASATIN`، صور الخرايط ولينكاتها، `HOURS`، `CALLBACK_TIME`، السوشيال.
- **نصوص:** `COMPANY_STORY` (3 فقرات) · `FAQ_SHOWROOM` · الاستشارة لسه مجانية؟ · `otherServices` · نصوص الضمان (بيغطي / مبيغطيش / الخطوات) · أسئلة القرميد والمنتجات · محتوى الصفحات الحالية (عن المشاريع، الأدلة الطويلة، نص المقالات).
- **ميديا:** صوت المطر (صاج / UPVC + المكان) · الريلز · فيديوهات الاختبار وملاحظاتها · `certificates[]` · شروط التصدير الخمسة · كل الصور في قسم 11.

## 12ج. خريطة الصفحات القديمة
| اللينك القديم | الملف الجديد | الـ Slug يفضل؟ |
|---|---|---|
| `/` | index.html | ✅ |
| `/about-the-company/` | about.html | ✅ |
| `/contact-us/` | contact.html | ✅ |
| `/سابقة-أعمال-درع-التميز/` | projects.html | ✅ |
| `/product-tests-and-certifications/` | certifications.html | ✅ |
| `/export-department/` | export.html | ✅ |
| المقالات (17) `/{slug}/` | blog-post.html | ✅ كل مقال بنفس الـ Slug |
| (جديد) | template-project.html | `/project/{slug}/` |
| صفحات المنتجات `/product/...` | template-product.html | ✅ |
الـ Title والـ Meta القديمة لصفحات المقالات تفضل زي ما هي في Rank Math.

## 12د. صفحات مش متصممة والموقع محتاجها
404 · نتايج البحث · سياسة الخصوصية · الشروط والأحكام · أرشيف قسم المقالات (نفس `blog.html` بفلتر القسم مختار). كلها تتبني بنفس الهيدر والفوتر و`page-head`.

## 13. اللي المطوّر لازم ينفذه (مش موجود في البروتوتايب)
1. **الـ Config:** `config.js` يتحول لـ ACF Options Page (أو JetEngine)، والقيم تتطبع كـ `window.DR3_CONFIG` في الـ footer، أو الـ Widgets تقراها مباشرة.
2. **WooCommerce Catalog mode:** منتج Variable بـ 3 خصايص (`pa_thickness`، `pa_length`، `pa_color`)، وكل Variation ليها سعرها. زرار "أضف للسلة" مستخبي، ومكانه خانة العدد و"اطلب على واتساب" (الرسالة فيها المنتج والمواصفات والعدد واللينك).
3. **الفورمز:** Forminator بنفس الحقول والرسايل، والتحويل لـ `/شكرا/`.
4. **المدونة:** `blog.html` = أرشيف المقالات. الفلاتر بتشتغل في المتصفح على الـ 17 مقال؛ لو المقالات زادت عن ~60 حوّل البحث والفلاتر لـ AJAX / `?s=` و`?cat=`. وكل كارت يروح لـ Permalink بتاعه (البروتوتايب بيودي كله على `blog-post.html`).
5. **المقال:** الفهرس ومدة القراءة وشريط التقدم بيتعملوا من الـ JS على أي محتوى، فمش محتاج غير إن العناوين تبقى H2 ليها `id` (Rank Math أو فلتر بسيط).
6. **تتبع:** GTM بيقرا `dataLayer` (قسم 9).
7. **صفحات قسم 12د.**

## 14. ملاحظات Accessibility والمتصفحات
- التباين AA في كل النصوص (الأرقام مكتوبة جنب كل لون في الـ Tokens). أهداف اللمس 44px أو أكتر. Focus ظاهر.
- القوايم والتابات والـ Accordion والـ Dialogs بتشتغل بالكيبورد (`<dialog>`, `aria-selected`, `aria-pressed`, `aria-expanded`).
- `prefers-reduced-motion` بيوقف كل الحركة.
- المتصفحات: آخر نسختين من Chrome وSafari وEdge وFirefox، وiOS Safari 15+. مستخدم `color-mix()` و`text-wrap` و`:has()` (في مكان واحد، وكلهم بيتجاهلوا من غير ما يكسروا حاجة في المتصفحات القديمة).

## 15. حاجات عارفينها في الكود (مش مطابقة 100% للمعيار)
| البند | الوضع | المطلوب في WordPress |
|---|---|---|
| النصوص من الـ JS | المحتوى اللي جاي من البيانات (كروت المنتجات والمشاريع والآراء والمقالات والفروع وجدول الشحن) بيترسم من `config.js` | يتحول لـ Query أو Repeater زي ما في 12ب. كل نصوص التخطيط الثابتة مكتوبة في الـ HTML |
| Selectors بين سكاشن | مفيش | — |
| `!important` | سطر واحد في `prefers-reduced-motion` (المعيار المعروف) | يفضل |
| BEM | أغلب الكود BEM. أسماء قصيرة في أماكن (`.cmp`, `.aud__inner`) | — |
| Utilities للمسافات | `.u-mt4` وأخواتها بدل الـ inline styles | ممكن تتحول لـ Spacing في Elementor |
| الـ Sprite | جوه كل صفحة + نسخة في `assets/icons/sprite.svg` | استخدم الملف الخارجي |

## 16. Spec Issues (لموظف التخطيط)
```
ملاحظات على HANDOFF_SPEC v1.1 + Addendum v1.2 — درع التميز (للنسخة الجاية)

قرارات محتاجة تأكيد:
1) سعر بديل الصاج بالمتر الطولي، والحاسبة بتعد ألواح. المعادلة المنفذة: سعر المتر × طول اللوح × عدد الألواح. تأكيد؟
2) PRICES_YEAR مش في الـ config: بيتحسب من pricing.updated.
3) الرئيسية فيها 14 سيكشن بدل 12: سيكشن "المنتجات" و"المقالات" اتضافوا بطلب صاحب المشروع. محتاجين عناوينهم في الملف: "المنتجات" و"المقالات" و"شوف كل المقالات".
4) صفحة المنتج: اتضاف "اطلب على واتساب" + خانة العدد بطلب صاحب المشروع (الملف كان فيه "اسأل على واتساب" بس).
5) الصور: صاحب المشروع طلب صور من الإنترنت للأماكن الناقصة، وده بيتعارض مع "No foreign stock roofs". المنفذ: كلها عليها "من الإنترنت" ومش بتتعرض كمشاريع، وصفحة عن الشركة من غير Stock خالص. محتاجين قرار نهائي.
6) نصوص واجهة جديدة (مش في الملف) محتاجة موافقة:
   - صفحة المشروع الواحد كلها جديدة (مش في الملف): "عن المشروع" · "صور المشروع" · "المنتج المستخدم" · "شارك المشروع" · "المشروع السابق / التالي" · "مشاريع تانية" · "تفاصيل المشروع" في الـ Modal
   - المدونة: "أحدث المقالات" · "عرض X من Y" · "X مقال في Y أقسام" · المقال: "كتبه" (كارت الشركة بنص الهيرو بتاع عن الشركة)
   - المنتج: ناف الأقسام (احسب الكمية · المواصفات · اللون على السقف · جوه اللوح · المقارنة · الأسئلة) · شريط المميزات · "بنوصّل لكل محافظات مصر" · "اطلب معاينة" · "آخر تحديث"
   - الرئيسية: التبديل بين الآراء
   - المدونة: "ابحث في المقالات…" · "كل السنين" · "الأحدث الأول / الأقدم الأول" · "امسح الفلاتر" · "مفيش مقالات بالبحث ده." · "اعرض مقالات أكتر" · "أحدث مقال" · "اقرأ المقال"
   - المقال: "في المقال ده" · "شارك المقال" · "المقال الأقدم / الأحدث" · "مقالات تانية" · "كل المقالات" · "X دقايق قراءة"
   - سابقة الأعمال: "شوف المشروع" · "مفيش مشاريع من النوع ده لسه."
   - الشحن: قايمة كل المحافظات تحت البحث
7) C5 (اختبار الحرارة، COULD) متنفذش لأن مفيش داتا. لو الداتا هتيجي، محتاجين نحدد مكانه.

مشاكل في المحتوى الحالي:
8) المدونة فيها مقالين بنفس العنوان بالظبط: "الواح بديل صاج ايكون شفاف: الحل العصري لأقوى تغطية شفافة بديلة للصاج التقليدي" (الـ Slugs: الواح-بديل-صاج و الواح-بديل-صاج-ايكون-شفاف). محتاج Canonical أو دمج.
9) عناوين مقالات كتير آخرها "| شركة درع التميز للمقاولات والتوريدات | 01002020182". ده مكانه SEO Title مش عنوان المقال. نشيله من العنوان الظاهر؟
10) مقالين عن ألواح الفايبر والأيكون الشفاف متصنفين تحت "تصدير ألواح بديل الصاج".
11) أقسام المدونة في الووردبريس أساميها فيها تطويل حروف ("قســـم الـــواح..."). اتعرضت بأسامي نضيفة: ألواح بديل الصاج · القرميد البلاستيك · تصدير ألواح بديل الصاج.
12) ADDR_OCT: عنوانين مختلفين لفرع 6 أكتوبر في الموقع الحالي.
13) صفحة سابقة الأعمال القديمة فيها 6 صور، اتلقى منهم اتنين بس بلينكات شغالة.
15) لون الـ CTA اتغير من البرتقالي للدهبي `#C9A24B` بطلب صاحب المشروع.
14) الـ Addendum بيقول company.otherServices، وهيكل الـ config بيحطها تحت about.otherServices. المنفذ: about.otherServices.
```
