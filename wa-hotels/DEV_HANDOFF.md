# DEV_HANDOFF — WA Hotels Jeddah
**Spec Version:** HANDOFF_SPEC + v1.1 update | **Design Version:** v1.0 | **التاريخ:** 2026-12-26

## 0. نوع المشروع
<!-- fill:type -->
- **النوع:** إعادة تصميم كاملة لموقع فندق WA Hotels جدة (فندق مستقل في التحلية، 137 غرفة وجناحاً).
- **المنصة المستهدفة:** WordPress + Elementor (Blocksy child theme + plugin الموقع)، بنفس هيكل الفولدرات هنا.
- **اللغات:** العربي (RTL) هو الأساسي وكل الصفحات متصممة. **الإنجليزي:** لينك `en/` في الهيدر لسه مش متبني؛ يتعمل بـ Polylang على نفس القوالب بعد اعتماد النصوص الإنجليزية.
- **الديمو:** https://demos-zeta-lac.vercel.app/wa-hotels/ (آخر رفع قبل تحديث الفوتر v3).
- **محرك الحجز:** Swiftbook. التفاصيل في `DEV_CHANGES.md` القسم 0. ممنوع iframe.
- **ملف مكمّل:** `DEV_CHANGES.md` فيه تفاصيل الحجز، وكروت الغرف، والأصول من ملف الهوية. اقراه مع الملف ده.
<!-- /fill -->

## بيانات البيزنس
<!-- fill:business -->
| البند | القيمة |
|---|---|
| الهاتف | 012 617 2172 (`tel:+966126172172`) |
| الرقم الموحد | 920011766 (**يتأكد**) |
| واتساب | +966 53 793 3302 (`https://wa.me/966537933302`) |
| الإيميل | **ناقص** (ملف الهوية فيه `info@WA-Hotels.com`، مستني تأكيد العميل) |
| أرقام ملف الهوية | `+966 12 617 1434` / `+966 567 500 170`: مستني العميل يقول الصح |
| العنوان | جدة – التحلية (Swiftbook كاتب «الصفا»: **يتأكد**) |
| الخريطة | `https://www.google.com/maps/search/?api=1&query=21.56698,39.22460` |
| مطعم سما (الدور الثامن) | 16:00 – 00:00 أيام الأسبوع، وحتى 02:00 في الويك إند |
| السوشيال | Instagram و X: `@wahoteljeddah` |
| التقييم | Booking.com 8.7 من 2,113 تقييم (ديسمبر 2026). TripAdvisor: **ناقص** |
| السجل التجاري / الرقم الوطني الموحد | شركة سماء الضيافة للتجارة · 7006097187 |
| ترخيص السياحة | 10001062 (**يتأكد**) · الرقم الضريبي: **ناقص** |
<!-- /fill -->

## ملخص القرارات
<!-- fill:decisions -->
- **الفكرة:** «ضيافة الآرت ديكو في قلب التحلية»: أسود دافئ وذهبي من ملف الهوية الرسمي، بفخامة فندقية هادية من غير بهرجة.
- **الألوان:** لونين بس من الهوية: ذهبي Pantone 7555 C `#D29F22` وأسود `#231F20`. نص الزراير أسود. `--gold-ink` للذهبي على الفاتح، و`--champ` للذهبي على الغامق (عشان التباين AA).
- **الموتيف:** النقشة الهندسية الإسلامية وشريط الداماسك من ملف الهوية، والمعيّن الذهبي الصغير (diamond) تحت العناوين وفي hover اللينكات.
- **اللحظة المميزة:** إنترو اللوجو في الرئيسية، وخريطة جدة التخطيطية اللي بترسم المسافات حوالين الفندق، وكلمة WA HOTELS الكبيرة في آخر الفوتر.
- **الخطوط:** خطوط الهوية الرسمية: GE SS Two (العربي) وAvenir (الإنجليزي والأرقام) في عائلة واحدة `WA Sans` (`assets/css/fonts.css` بـ unicode-range). أوزان GE SS Two: Light للـ 300 و400، وMedium للـ 500 و600، وBold من 700. **قبل الإطلاق لازم رخصة ويب** (Boutros للـ GE SS Two، وLinotype/Monotype للـ Avenir)، لأن الملفات اللي وصلت من مواقع تحميل مجانية. الخطوط الثانوية في الهوية (Hacen Liner وTimes) للمستندات، **مش للموقع**.
<!-- /fill -->

## 1. الصفحات
| الملف | الـ Slug | السكاشن بالترتيب |
|---|---|---|
| about.html | /about | page-hero ← split ← chairman ← facts ← mission-vision ← team ← official-data ← final-cta |
| accessibility.html | /accessibility | page-hero ← features ← explore ← final-cta |
| booking-policy.html | /booking-policy | page-hero ← policies ← explore |
| booking-request.html | /booking-request | page-hero ← booking-request-form |
| gallery.html | /gallery | page-hero ← gallery ← explore |
| index.html | / | top ← proof ← sec ← rooms ← facilities ← location ← sec ← events ← acc ← faq ← offers |
| meetings.html | /meetings | page-hero ← meeting-halls ← meeting-services ← group-request ← quote-form |
| offers-honeymoon.html | /offers-honeymoon | page-hero ← honeymoon-packages ← package-terms ← steps ← split ← final-cta |
| offers-long-stay.html | /offers-long-stay | page-hero ← offer-details ← facilities ← steps ← final-cta |
| offers.html | /offers | page-hero ← offers-list ← steps ← final-cta |
| outside-catering.html | /outside-catering | page-hero ← partners ← services ← certificates ← gallery ← quote-form |
| privacy.html | /privacy | page-hero ← policies ← explore |
| restaurants.html | /restaurants | page-hero ← venue ← venue ← certificates ← explore |
| rooms-deluxe.html | /rooms-deluxe | room-gallery ← room-detail ← rate-options ← similar-rooms ← facilities |
| rooms-executive.html | /rooms-executive | room-gallery ← room-detail ← rate-options ← similar-rooms ← facilities |
| rooms-junior-suite.html | /rooms-junior-suite | room-gallery ← room-detail ← rate-options ← similar-rooms ← facilities |
| rooms-standard-king.html | /rooms-standard-king | room-gallery ← room-detail ← rate-options ← similar-rooms ← facilities |
| rooms-standard-twin.html | /rooms-standard-twin | room-gallery ← room-detail ← rate-options ← similar-rooms ← facilities |
| rooms-superior.html | /rooms-superior | room-gallery ← room-detail ← rate-options ← similar-rooms ← facilities |
| rooms-wa-club.html | /rooms-wa-club | room-gallery ← room-detail ← rate-options ← similar-rooms ← facilities |
| rooms-wa-suite.html | /rooms-wa-suite | room-gallery ← room-detail ← rate-options ← similar-rooms ← facilities |
| rooms.html | /rooms | page-hero ← rooms-list ← rooms-compare ← facilities ← group-request ← final-cta |
| spa-fitness.html | /spa-fitness | page-hero ← hours ← split ← explore |
| thank-you.html | /thank-you | thank-you |
| umrah-stay.html | /umrah-stay | page-hero ← features ← facilities ← group-request ← final-cta |
| weddings.html | /weddings | page-hero ← halls ← wedding-packages ← split ← certificates ← timeline ← quote-form ← faq |


## 2. Design Tokens
```css
:root {
--color-primary:#D29F22;
--color-secondary:#231F20;
--color-text:#231F20;
--color-accent:#E6C57A;
--color-on-primary:#231F20;
--color-bg:#FAF9F7;
--color-surface:#F6F1E6;
--color-muted:#6B6466;
--color-line:#E7E1D6;
--color-error:#B3402A;
--color-success:#2F6B4A;
--font-display:'WA Sans',system-ui,sans-serif;
--font-body:'WA Sans',system-ui,sans-serif;
--night:#231F20;
--night-deep:#1A1718;
--surface-night:#2F2A2B;
--day:#F6F1E6;
--paper:#FAF9F7;
--white:#FFFFFF;
--cream:#F6ECD3;
--primary:#D29F22;
--primary-hover:#C4921C;
--on-primary:#231F20;
--champ:#E3BD5E;
--accent:#E6C57A;
--gold-ink:#7E5C0E;
--line:#E7E1D6;
--line-night:#3D3738;
--ink:#231F20;
--ink-2:#6B6466;
--ink-n:#F4F1EC;
--ink-n2:#BDB6B2;
--f-display:var(--font-display);
--f-body:var(--font-body);
--r:18px;
--r-sm:12px;
--ease:cubic-bezier(.16,1,.3,1);
--hh:86px;
--shadow:0 1px 2px rgba(35,31,32,.04),0 18px 40px -24px rgba(35,31,32,.22);
}
```

## 3. الخطوط
ملفات WOFF2 مرفقة في assets/fonts: ge-ss-two-light/medium/bold (العربي) وavenir-light/roman/medium/heavy (اللاتيني والأرقام)، كلها تحت عائلة واحدة `WA Sans` في fonts.css. في Elementor: Custom Fonts ← WA Sans بنفس الأوزان. **رخصة ويب مطلوبة قبل الإطلاق.**

## 4. المكتبات
(لا يوجد)

## 5. الـ Breakpoints
900px, 1080px, 960px, 860px, 420px, 640px, 768px, 760px, 700px, 1024px, 1023px, 1079px, 1279px, 1100px, 767px, 520px, 1200px, 440px, 359px, 1079.98px

## 6. المكونات
| data-component | الـ Class | الصفحات |
|---|---|---|
| booking-request | .qform | booking-request.html |
| gallery-filter | .blk | gallery.html |
| quote-form | .qform | meetings.html, outside-catering.html, weddings.html |
| tier-view | .seg-toggle | offers-honeymoon.html |
| room-gallery | .rgal | rooms-deluxe.html, rooms-executive.html, rooms-junior-suite.html, rooms-standard-king.html, rooms-standard-twin.html, rooms-superior.html, rooms-wa-club.html, rooms-wa-suite.html |

كل مكوّن بيشتغل من `SiteUI.init(root)` في `assets/js/main.js`، وينفع يتنادى أكتر من مرة.

## 7. الحركة والتفاعلات
<!-- fill:motion -->
| العنصر | الحركة | بتشتغل إمتى | الموبايل | Reduced Motion |
|---|---|---|---|---|
| إنترو اللوجو (الرئيسية بس) | اللوجو يظهر بـ fade + blur وبعدين الستارة تختفي (~1.6 ث) | أول تحميل | نفس الحركة | يتشال، والصفحة تظهر على طول |
| سلايدر الهيرو | تبديل الصور كل بضع ثواني + شريط تقدّم، وأزرار تشغيل/إيقاف | تلقائي | نفسه | متوقف، والتبديل يدوي |
| كلمات عنوان الهيرو | الكلمات تطلع واحدة ورا التانية | مع ظهور الهيرو | نفسه | تظهر مرة واحدة |
| Reveal للسكاشن | fade + translateY بسيط | لما السكشن يدخل الشاشة | نفسه | من غير حركة |
| العدّادات (الأرقام) | Count-up | لما تظهر | نفسه | الرقم النهائي على طول |
| Parallax للصور + زراير magnetic | تحريك خفيف مع السكرول والماوس | سكرول / hover | **متوقف** | متوقف |
| خريطة جدة | رسم خطوط المسافات (stroke-dashoffset) ونبض النقط | لما تظهر | نفسه | الخطوط مرسومة من غير حركة |
| شريط الشركاء (marquee) | حركة أفقية مستمرة، تقف مع hover/focus | دايماً | نفسه | متوقف |
| الهيدر | يصغر ويبقى صلب بعد السكرول | سكرول | نفسه | من غير transition |
| أيقونة الاتصال في الهيدر | رنّة (ring) كل فترة | دايماً | نفسه | متوقفة |
| الفوتر | لينكات: المعيّن الذهبي يظهر والنص يتزحزح 16px. أيقونات التواصل والسوشيال تتملي ذهبي. «العودة للأعلى» smooth scroll | hover / focus | الأعمدة accordion | من غير حركة، والسكرول فوري |
| Booking sheet ومنتقي الضيوف | Popover على الديسكتوب، Bottom Sheet على الموبايل | ضغطة | Bottom Sheet | من غير حركة |
كل الحركة على transform وopacity، وكلها في `main.js` و`styles.css` (keyframes: logoIn, fadeR, fill, draw, glow, pulse, marq, ring, up, pop).
<!-- /fill -->

## 8. الفورمز
| الفورم | الصفحة | الحقول | رسالة النجاح | محتاج Backend |
|---|---|---|---|---|
| - | about.html | checkin (date، إجباري)، checkout (date، إجباري) | لحجز أكثر من 4 غرف أو إقامة طويلة، أرسل طلب حجز لسعر خاص | إرسال وإشعار بالإيميل |
| - | accessibility.html | checkin (date، إجباري)، checkout (date، إجباري) | لحجز أكثر من 4 غرف أو إقامة طويلة، أرسل طلب حجز لسعر خاص | إرسال وإشعار بالإيميل |
| - | booking-policy.html | checkin (date، إجباري)، checkout (date، إجباري) | لحجز أكثر من 4 غرف أو إقامة طويلة، أرسل طلب حجز لسعر خاص | إرسال وإشعار بالإيميل |
| booking-request-form | booking-request.html | br-type (radio، إجباري)، br-type (radio)، br-type (radio)، br-type (radio)، br-name (text، إجباري)، br-phone (tel، إجباري)، br-email (email، إجباري)، br-in (date، إجباري)، br-out (date، إجباري)، br-rooms (number، إجباري)، br-guests (number، إجباري)، br-notes (textarea)، br-website (text) | تحويل لـ `thank-you.html?type=…&ref=…` والرسالة حسب النوع | إرسال وإشعار بالإيميل |
| - | booking-request.html | checkin (date، إجباري)، checkout (date، إجباري) | لحجز أكثر من 4 غرف أو إقامة طويلة، أرسل طلب حجز لسعر خاص | إرسال وإشعار بالإيميل |
| - | gallery.html | checkin (date، إجباري)، checkout (date، إجباري) | لحجز أكثر من 4 غرف أو إقامة طويلة، أرسل طلب حجز لسعر خاص | إرسال وإشعار بالإيميل |
| top | index.html | checkin (date، إجباري)، checkout (date، إجباري) | لحجز أكثر من 4 غرف أو إقامة طويلة، أرسل طلب حجز لسعر خاص | إرسال وإشعار بالإيميل |
| - | index.html | checkin (date، إجباري)، checkout (date، إجباري) | لحجز أكثر من 4 غرف أو إقامة طويلة، أرسل طلب حجز لسعر خاص | إرسال وإشعار بالإيميل |
| quote-form | meetings.html | m-org (text، إجباري)، m-phone (tel، إجباري)، m-date (date، إجباري)، m-guests (number، إجباري)، m-type (select، إجباري) | تحويل لـ `thank-you.html?type=…&ref=…` والرسالة حسب النوع | إرسال وإشعار بالإيميل |
| - | meetings.html | checkin (date، إجباري)، checkout (date، إجباري) | لحجز أكثر من 4 غرف أو إقامة طويلة، أرسل طلب حجز لسعر خاص | إرسال وإشعار بالإيميل |
| - | offers-honeymoon.html | checkin (date، إجباري)، checkout (date، إجباري) | لحجز أكثر من 4 غرف أو إقامة طويلة، أرسل طلب حجز لسعر خاص | إرسال وإشعار بالإيميل |
| - | offers-long-stay.html | checkin (date، إجباري)، checkout (date، إجباري) | لحجز أكثر من 4 غرف أو إقامة طويلة، أرسل طلب حجز لسعر خاص | إرسال وإشعار بالإيميل |
| - | offers.html | checkin (date، إجباري)، checkout (date، إجباري) | لحجز أكثر من 4 غرف أو إقامة طويلة، أرسل طلب حجز لسعر خاص | إرسال وإشعار بالإيميل |
| quote-form | outside-catering.html | c-org (text، إجباري)، c-phone (tel، إجباري)، c-date (date، إجباري)، c-guests (number، إجباري)، c-place (text، إجباري) | تحويل لـ `thank-you.html?type=…&ref=…` والرسالة حسب النوع | إرسال وإشعار بالإيميل |
| - | outside-catering.html | checkin (date، إجباري)، checkout (date، إجباري) | لحجز أكثر من 4 غرف أو إقامة طويلة، أرسل طلب حجز لسعر خاص | إرسال وإشعار بالإيميل |
| - | privacy.html | checkin (date، إجباري)، checkout (date، إجباري) | لحجز أكثر من 4 غرف أو إقامة طويلة، أرسل طلب حجز لسعر خاص | إرسال وإشعار بالإيميل |
| - | restaurants.html | checkin (date، إجباري)، checkout (date، إجباري) | لحجز أكثر من 4 غرف أو إقامة طويلة، أرسل طلب حجز لسعر خاص | إرسال وإشعار بالإيميل |
| - | rooms-deluxe.html | checkin (date، إجباري)، checkout (date، إجباري) | لحجز أكثر من 4 غرف أو إقامة طويلة، أرسل طلب حجز لسعر خاص | إرسال وإشعار بالإيميل |
| - | rooms-executive.html | checkin (date، إجباري)، checkout (date، إجباري) | لحجز أكثر من 4 غرف أو إقامة طويلة، أرسل طلب حجز لسعر خاص | إرسال وإشعار بالإيميل |
| - | rooms-junior-suite.html | checkin (date، إجباري)، checkout (date، إجباري) | لحجز أكثر من 4 غرف أو إقامة طويلة، أرسل طلب حجز لسعر خاص | إرسال وإشعار بالإيميل |
| - | rooms-standard-king.html | checkin (date، إجباري)، checkout (date، إجباري) | لحجز أكثر من 4 غرف أو إقامة طويلة، أرسل طلب حجز لسعر خاص | إرسال وإشعار بالإيميل |
| - | rooms-standard-twin.html | checkin (date، إجباري)، checkout (date، إجباري) | لحجز أكثر من 4 غرف أو إقامة طويلة، أرسل طلب حجز لسعر خاص | إرسال وإشعار بالإيميل |
| - | rooms-superior.html | checkin (date، إجباري)، checkout (date، إجباري) | لحجز أكثر من 4 غرف أو إقامة طويلة، أرسل طلب حجز لسعر خاص | إرسال وإشعار بالإيميل |
| - | rooms-wa-club.html | checkin (date، إجباري)، checkout (date، إجباري) | لحجز أكثر من 4 غرف أو إقامة طويلة، أرسل طلب حجز لسعر خاص | إرسال وإشعار بالإيميل |
| - | rooms-wa-suite.html | checkin (date، إجباري)، checkout (date، إجباري) | لحجز أكثر من 4 غرف أو إقامة طويلة، أرسل طلب حجز لسعر خاص | إرسال وإشعار بالإيميل |
| - | rooms.html | checkin (date، إجباري)، checkout (date، إجباري) | لحجز أكثر من 4 غرف أو إقامة طويلة، أرسل طلب حجز لسعر خاص | إرسال وإشعار بالإيميل |
| - | spa-fitness.html | checkin (date، إجباري)، checkout (date، إجباري) | لحجز أكثر من 4 غرف أو إقامة طويلة، أرسل طلب حجز لسعر خاص | إرسال وإشعار بالإيميل |
| - | thank-you.html | checkin (date، إجباري)، checkout (date، إجباري) | لحجز أكثر من 4 غرف أو إقامة طويلة، أرسل طلب حجز لسعر خاص | إرسال وإشعار بالإيميل |
| - | umrah-stay.html | checkin (date، إجباري)، checkout (date، إجباري) | لحجز أكثر من 4 غرف أو إقامة طويلة، أرسل طلب حجز لسعر خاص | إرسال وإشعار بالإيميل |
| quote-form | weddings.html | w-name (text، إجباري)، w-phone (tel، إجباري)، w-date (date، إجباري)، w-guests (number، إجباري)، w-type (radio، إجباري)، w-type (radio)، w-type (radio) | تحويل لـ `thank-you.html?type=…&ref=…` والرسالة حسب النوع | إرسال وإشعار بالإيميل |
| - | weddings.html | checkin (date، إجباري)، checkout (date، إجباري) | لحجز أكثر من 4 غرف أو إقامة طويلة، أرسل طلب حجز لسعر خاص | إرسال وإشعار بالإيميل |


## 9. أحداث التتبع
| الحدث | العنصر | الصفحة | السيكشن |
|---|---|---|---|
| nav_click | كل الغرف والأجنحة | كل الصفحات | header |
| phone_click | اتصل بنا 012 617 2172 | كل الصفحات | header |
| booking_open | احجز الآن | كل الصفحات | header |
| phone_click | اتصل بنا: 012 617 2172 | كل الصفحات | header |
| booking_open | احجز | كل الصفحات | header |
| booking_open | احجز الآن | about.html | - |
| phone_click | اتصال | about.html | - |
| whatsapp_click | واتساب | about.html | - |
| nav_click | English | about.html | - |
| booking_open | اعرض الأسعار المتاحة | about.html | final-cta |
| whatsapp_click | أو تواصل معنا عبر واتساب | about.html | final-cta |
| booking_open | احجز الآن | كل الصفحات | footer |
| booking_request_open | طلب حجز | كل الصفحات | footer |
| whatsapp_click | واتساب | كل الصفحات | footer |
| map_click | العنوان جدة – التحلية | كل الصفحات | footer |
| phone_click | هاتف 012 617 2172 | كل الصفحات | footer |
| phone_click | الرقم الموحد 920011766 يتأكد | كل الصفحات | footer |
| phone_click | الرقم الموحد 920011766 | كل الصفحات | footer |
| whatsapp_click | واتساب +966 53 793 3302 | كل الصفحات | footer |
| booking_open | احجز | about.html | - |
| whatsapp_click | واتساب | about.html | - |
| phone_click | اتصال | about.html | - |
| booking_guests | إغلاق | about.html | - |
| booking_guests | إضافة غرفة | about.html | - |
| booking_guests | تم | about.html | - |
| booking_search | اعرض الأسعار المتاحة | about.html | - |
| booking_request_open | أرسل طلب حجز لسعر خاص | about.html | - |
| booking_request_open | إقامة طويلة أو باقة عرسان أو مجموعة؟ أرسل طلب حجز | about.html | - |
| whatsapp_click | راسلنا | about.html | - |
| booking_open | احجز الآن | accessibility.html | - |
| phone_click | اتصال | accessibility.html | - |
| whatsapp_click | واتساب | accessibility.html | - |
| nav_click | English | accessibility.html | - |
| nav_click | الغرف والأجنحة 8 أنواع، من 32 إلى 72 م² | accessibility.html | explore |
| nav_click | المطاعم مطعم سما على السطح، والنكهات طوال اليوم | accessibility.html | explore |
| nav_click | السبا والمسابح مسبحان منفصلان للرجال والسيدات | accessibility.html | explore |
| booking_open | اعرض الأسعار المتاحة | accessibility.html | final-cta |
| whatsapp_click | أو تواصل معنا عبر واتساب | accessibility.html | final-cta |
| booking_open | احجز | accessibility.html | - |
| whatsapp_click | واتساب | accessibility.html | - |
| phone_click | اتصال | accessibility.html | - |
| booking_guests | إغلاق | accessibility.html | - |
| booking_guests | إضافة غرفة | accessibility.html | - |
| booking_guests | تم | accessibility.html | - |
| booking_search | اعرض الأسعار المتاحة | accessibility.html | - |
| booking_request_open | أرسل طلب حجز لسعر خاص | accessibility.html | - |
| booking_request_open | إقامة طويلة أو باقة عرسان أو مجموعة؟ أرسل طلب حجز | accessibility.html | - |
| whatsapp_click | راسلنا | accessibility.html | - |
| booking_open | احجز الآن | booking-policy.html | - |
| phone_click | اتصال | booking-policy.html | - |
| whatsapp_click | واتساب | booking-policy.html | - |
| nav_click | English | booking-policy.html | - |
| nav_click | الغرف والأجنحة 8 أنواع، من 32 إلى 72 م² | booking-policy.html | explore |
| nav_click | العروض والباقات باقات العرسان وخصم الإقامة الطويلة | booking-policy.html | explore |
| nav_click | عن الفندق قصتنا والفندق بالأرقام | booking-policy.html | explore |
| booking_open | احجز | booking-policy.html | - |
| whatsapp_click | واتساب | booking-policy.html | - |
| phone_click | اتصال | booking-policy.html | - |
| booking_guests | إغلاق | booking-policy.html | - |
| booking_guests | إضافة غرفة | booking-policy.html | - |
| booking_guests | تم | booking-policy.html | - |
| booking_search | اعرض الأسعار المتاحة | booking-policy.html | - |
| booking_request_open | أرسل طلب حجز لسعر خاص | booking-policy.html | - |
| booking_request_open | إقامة طويلة أو باقة عرسان أو مجموعة؟ أرسل طلب حجز | booking-policy.html | - |
| whatsapp_click | راسلنا | booking-policy.html | - |
| booking_open | احجز الآن | booking-request.html | - |
| phone_click | اتصال | booking-request.html | - |
| whatsapp_click | واتساب | booking-request.html | - |
| nav_click | English | booking-request.html | - |
| booking_open | احجز فوراً | booking-request.html | page-hero |
| whatsapp_click | تواصل معنا عبر واتساب | booking-request.html | booking-request-form |
| booking_open | احجز | booking-request.html | - |
| whatsapp_click | واتساب | booking-request.html | - |
| phone_click | اتصال | booking-request.html | - |
| booking_guests | إغلاق | booking-request.html | - |
| booking_guests | إضافة غرفة | booking-request.html | - |
| booking_guests | تم | booking-request.html | - |
| booking_search | اعرض الأسعار المتاحة | booking-request.html | - |
| booking_request_open | أرسل طلب حجز لسعر خاص | booking-request.html | - |
| booking_request_open | إقامة طويلة أو باقة عرسان أو مجموعة؟ أرسل طلب حجز | booking-request.html | - |
| whatsapp_click | راسلنا | booking-request.html | - |
| booking_open | احجز الآن | gallery.html | - |
| phone_click | اتصال | gallery.html | - |
| whatsapp_click | واتساب | gallery.html | - |
| nav_click | English | gallery.html | - |
| nav_click | الغرف والأجنحة 8 أنواع، من 32 إلى 72 م² | gallery.html | explore |
| nav_click | المطاعم مطعم سما على السطح، والنكهات طوال اليوم | gallery.html | explore |
| nav_click | الأفراح والقاعات أربع قاعات بسعات مختلفة | gallery.html | explore |
| booking_open | احجز | gallery.html | - |
| whatsapp_click | واتساب | gallery.html | - |
| phone_click | اتصال | gallery.html | - |
| booking_guests | إغلاق | gallery.html | - |
| booking_guests | إضافة غرفة | gallery.html | - |
| booking_guests | تم | gallery.html | - |
| booking_search | اعرض الأسعار المتاحة | gallery.html | - |
| booking_request_open | أرسل طلب حجز لسعر خاص | gallery.html | - |
| booking_request_open | إقامة طويلة أو باقة عرسان أو مجموعة؟ أرسل طلب حجز | gallery.html | - |
| whatsapp_click | راسلنا | gallery.html | - |
| booking_open | احجز الآن | index.html | - |
| phone_click | اتصال | index.html | - |
| whatsapp_click | واتساب | index.html | - |
| nav_click | English | index.html | - |
| room_view | كل الغرف والأجنحة | index.html | top |
| nav_click | المطاعم والمرافق | index.html | top |
| nav_click | اطلب عرض سعر لفرحك | index.html | top |
| booking_guests | إغلاق | index.html | top |
| booking_guests | إضافة غرفة | index.html | top |
| booking_guests | تم | index.html | top |
| booking_search | اعرض الأسعار المتاحة | index.html | top |
| booking_request_open | أرسل طلب حجز لسعر خاص | index.html | top |
| booking_request_open | إقامة طويلة أو باقة عرسان أو مجموعة؟ أرسل طلب حجز | index.html | top |
| whatsapp_click | لديك سؤال؟ تواصل معنا عبر واتساب | index.html | top |
| room_view | كل الغرف والأجنحة | index.html | rooms |
| nav_click | افتح الموقع على الخريطة | index.html | location |
| map_load | عرض الخريطة | index.html | location |
| nav_click | اقرأ كل التقييمات على Booking.com | index.html | sec |
| nav_click | استعرض القاعات | index.html | events |
| nav_click | الضيافة الخارجية | index.html | events |
| nav_click | التفاصيل | index.html | acc |
| whatsapp_click | اسأل على واتساب | index.html | faq |
| booking_open | اعرض الأسعار المتاحة | index.html | offers |
| whatsapp_click | أو تواصل معنا عبر واتساب | index.html | offers |
| booking_open | احجز | index.html | - |
| whatsapp_click | واتساب | index.html | - |
| phone_click | اتصال | index.html | - |
| booking_guests | إغلاق | index.html | - |
| booking_guests | إضافة غرفة | index.html | - |
| booking_guests | تم | index.html | - |
| booking_search | اعرض الأسعار المتاحة | index.html | - |
| booking_request_open | أرسل طلب حجز لسعر خاص | index.html | - |
| booking_request_open | إقامة طويلة أو باقة عرسان أو مجموعة؟ أرسل طلب حجز | index.html | - |
| whatsapp_click | راسلنا | index.html | - |
| booking_open | احجز الآن | meetings.html | - |
| phone_click | اتصال | meetings.html | - |
| whatsapp_click | واتساب | meetings.html | - |
| nav_click | English | meetings.html | - |
| quote_open | اطلب عرض سعر | meetings.html | page-hero |
| whatsapp_click | واتساب | meetings.html | page-hero |
| booking_request_open | أرسل طلب حجز | meetings.html | group-request |
| whatsapp_click | واتساب | meetings.html | group-request |
| whatsapp_click | واتساب | meetings.html | quote-form |
| quote_submit | أرسل الطلب | meetings.html | quote-form |
| quote_open | اطلب عرض سعر | meetings.html | - |
| whatsapp_click | واتساب | meetings.html | - |
| phone_click | اتصال | meetings.html | - |
| booking_guests | إغلاق | meetings.html | - |
| booking_guests | إضافة غرفة | meetings.html | - |
| booking_guests | تم | meetings.html | - |
| booking_search | اعرض الأسعار المتاحة | meetings.html | - |
| booking_request_open | أرسل طلب حجز لسعر خاص | meetings.html | - |
| booking_request_open | إقامة طويلة أو باقة عرسان أو مجموعة؟ أرسل طلب حجز | meetings.html | - |
| whatsapp_click | راسلنا | meetings.html | - |
| booking_open | احجز الآن | offers-honeymoon.html | - |
| phone_click | اتصال | offers-honeymoon.html | - |
| whatsapp_click | واتساب | offers-honeymoon.html | - |
| nav_click | English | offers-honeymoon.html | - |
| package_view | اختاروا باقتكم | offers-honeymoon.html | page-hero |
| whatsapp_click | استفسر على واتساب | offers-honeymoon.html | page-hero |
| booking_request_open | اطلب هذه الباقة | offers-honeymoon.html | honeymoon-packages |
| whatsapp_click | استفسر على واتساب | offers-honeymoon.html | honeymoon-packages |
| booking_request_open | اطلب هذه الباقة | offers-honeymoon.html | honeymoon-packages |
| whatsapp_click | استفسر على واتساب | offers-honeymoon.html | honeymoon-packages |
| booking_request_open | اطلب هذه الباقة | offers-honeymoon.html | honeymoon-packages |
| whatsapp_click | استفسر على واتساب | offers-honeymoon.html | honeymoon-packages |
| nav_click | استعرض القاعات | offers-honeymoon.html | split |
| booking_request_open | اطلب باقتك | offers-honeymoon.html | final-cta |
| whatsapp_click | أو تواصل معنا عبر واتساب | offers-honeymoon.html | final-cta |
| booking_open | احجز | offers-honeymoon.html | - |
| whatsapp_click | واتساب | offers-honeymoon.html | - |
| phone_click | اتصال | offers-honeymoon.html | - |
| booking_guests | إغلاق | offers-honeymoon.html | - |
| booking_guests | إضافة غرفة | offers-honeymoon.html | - |
| booking_guests | تم | offers-honeymoon.html | - |
| booking_search | اعرض الأسعار المتاحة | offers-honeymoon.html | - |
| booking_request_open | أرسل طلب حجز لسعر خاص | offers-honeymoon.html | - |
| booking_request_open | إقامة طويلة أو باقة عرسان أو مجموعة؟ أرسل طلب حجز | offers-honeymoon.html | - |
| whatsapp_click | راسلنا | offers-honeymoon.html | - |
| booking_open | احجز الآن | offers-long-stay.html | - |
| phone_click | اتصال | offers-long-stay.html | - |
| whatsapp_click | واتساب | offers-long-stay.html | - |
| nav_click | English | offers-long-stay.html | - |
| booking_request_open | اطلب هذه الباقة | offers-long-stay.html | page-hero |
| whatsapp_click | استفسر على واتساب | offers-long-stay.html | page-hero |
| booking_request_open | اطلب هذه الباقة | offers-long-stay.html | offer-details |
| nav_click | مطعم سما على السطح في الدور الثامن من 16:00 حتى 00 | offers-long-stay.html | facilities |
| nav_click | النكهات في الميزانين، طوال اليوم الإفطار من 6:30 ح | offers-long-stay.html | facilities |
| nav_click | مسبحان منفصلان أوكسجين للرجال، وديزاير للسيدات من | offers-long-stay.html | facilities |
| nav_click | السبا للرجال والسيدات من 9 صباحاً حتى 10 مساءً | offers-long-stay.html | facilities |
| nav_click | النادي الرياضي لكل ضيوف الفندق من 6 صباحاً حتى 10 | offers-long-stay.html | facilities |
| nav_click | ستاربكس في بهو الفندق | offers-long-stay.html | facilities |
| booking_open | اعرض الأسعار المتاحة | offers-long-stay.html | final-cta |
| whatsapp_click | أو تواصل معنا عبر واتساب | offers-long-stay.html | final-cta |
| booking_open | احجز | offers-long-stay.html | - |
| whatsapp_click | واتساب | offers-long-stay.html | - |
| phone_click | اتصال | offers-long-stay.html | - |
| booking_guests | إغلاق | offers-long-stay.html | - |
| booking_guests | إضافة غرفة | offers-long-stay.html | - |
| booking_guests | تم | offers-long-stay.html | - |
| booking_search | اعرض الأسعار المتاحة | offers-long-stay.html | - |
| booking_request_open | أرسل طلب حجز لسعر خاص | offers-long-stay.html | - |
| booking_request_open | إقامة طويلة أو باقة عرسان أو مجموعة؟ أرسل طلب حجز | offers-long-stay.html | - |
| whatsapp_click | راسلنا | offers-long-stay.html | - |
| booking_open | احجز الآن | offers.html | - |
| phone_click | اتصال | offers.html | - |
| whatsapp_click | واتساب | offers.html | - |
| nav_click | English | offers.html | - |
| whatsapp_click | استفسر على واتساب | offers.html | page-hero |
| booking_request_open | اطلب هذه الباقة | offers.html | offers-list |
| whatsapp_click | استفسر على واتساب | offers.html | offers-list |
| package_view | تفاصيل الباقات | offers.html | offers-list |
| booking_request_open | اطلب هذه الباقة | offers.html | offers-list |
| whatsapp_click | استفسر على واتساب | offers.html | offers-list |
| package_view | تفاصيل العرض | offers.html | offers-list |
| nav_click | الأفراح والقاعات | offers.html | offers-list |
| booking_open | اعرض الأسعار المتاحة | offers.html | final-cta |
| whatsapp_click | أو تواصل معنا عبر واتساب | offers.html | final-cta |
| booking_open | احجز | offers.html | - |
| whatsapp_click | واتساب | offers.html | - |
| phone_click | اتصال | offers.html | - |
| booking_guests | إغلاق | offers.html | - |
| booking_guests | إضافة غرفة | offers.html | - |
| booking_guests | تم | offers.html | - |
| booking_search | اعرض الأسعار المتاحة | offers.html | - |
| booking_request_open | أرسل طلب حجز لسعر خاص | offers.html | - |
| booking_request_open | إقامة طويلة أو باقة عرسان أو مجموعة؟ أرسل طلب حجز | offers.html | - |
| whatsapp_click | راسلنا | offers.html | - |
| booking_open | احجز الآن | outside-catering.html | - |
| phone_click | اتصال | outside-catering.html | - |
| whatsapp_click | واتساب | outside-catering.html | - |
| nav_click | English | outside-catering.html | - |
| quote_open | اطلب عرض سعر | outside-catering.html | page-hero |
| whatsapp_click | واتساب | outside-catering.html | quote-form |
| quote_submit | أرسل الطلب | outside-catering.html | quote-form |
| quote_open | اطلب عرض سعر | outside-catering.html | - |
| whatsapp_click | واتساب | outside-catering.html | - |
| phone_click | اتصال | outside-catering.html | - |
| booking_guests | إغلاق | outside-catering.html | - |
| booking_guests | إضافة غرفة | outside-catering.html | - |
| booking_guests | تم | outside-catering.html | - |
| booking_search | اعرض الأسعار المتاحة | outside-catering.html | - |
| booking_request_open | أرسل طلب حجز لسعر خاص | outside-catering.html | - |
| booking_request_open | إقامة طويلة أو باقة عرسان أو مجموعة؟ أرسل طلب حجز | outside-catering.html | - |
| whatsapp_click | راسلنا | outside-catering.html | - |
| booking_open | احجز الآن | privacy.html | - |
| phone_click | اتصال | privacy.html | - |
| whatsapp_click | واتساب | privacy.html | - |
| nav_click | English | privacy.html | - |
| nav_click | الغرف والأجنحة 8 أنواع، من 32 إلى 72 م² | privacy.html | explore |
| nav_click | العروض والباقات باقات العرسان وخصم الإقامة الطويلة | privacy.html | explore |
| nav_click | عن الفندق قصتنا والفندق بالأرقام | privacy.html | explore |
| booking_open | احجز | privacy.html | - |
| whatsapp_click | واتساب | privacy.html | - |
| phone_click | اتصال | privacy.html | - |
| booking_guests | إغلاق | privacy.html | - |
| booking_guests | إضافة غرفة | privacy.html | - |
| booking_guests | تم | privacy.html | - |
| booking_search | اعرض الأسعار المتاحة | privacy.html | - |
| booking_request_open | أرسل طلب حجز لسعر خاص | privacy.html | - |
| booking_request_open | إقامة طويلة أو باقة عرسان أو مجموعة؟ أرسل طلب حجز | privacy.html | - |
| whatsapp_click | راسلنا | privacy.html | - |
| booking_open | احجز الآن | restaurants.html | - |
| phone_click | اتصال | restaurants.html | - |
| whatsapp_click | واتساب | restaurants.html | - |
| nav_click | English | restaurants.html | - |
| whatsapp_click | احجز طاولتك على واتساب | restaurants.html | page-hero |
| whatsapp_click | احجز طاولتك | restaurants.html | venue |
| nav_click | الغرف والأجنحة 8 أنواع، من 32 إلى 72 م² | restaurants.html | explore |
| nav_click | السبا والمسابح مسبحان منفصلان للرجال والسيدات | restaurants.html | explore |
| nav_click | الأفراح والقاعات أربع قاعات بسعات مختلفة | restaurants.html | explore |
| booking_open | احجز | restaurants.html | - |
| whatsapp_click | واتساب | restaurants.html | - |
| phone_click | اتصال | restaurants.html | - |
| booking_guests | إغلاق | restaurants.html | - |
| booking_guests | إضافة غرفة | restaurants.html | - |
| booking_guests | تم | restaurants.html | - |
| booking_search | اعرض الأسعار المتاحة | restaurants.html | - |
| booking_request_open | أرسل طلب حجز لسعر خاص | restaurants.html | - |
| booking_request_open | إقامة طويلة أو باقة عرسان أو مجموعة؟ أرسل طلب حجز | restaurants.html | - |
| whatsapp_click | راسلنا | restaurants.html | - |
| booking_open | احجز الآن | rooms-deluxe.html | - |
| phone_click | اتصال | rooms-deluxe.html | - |
| whatsapp_click | واتساب | rooms-deluxe.html | - |
| nav_click | English | rooms-deluxe.html | - |
| booking_open | احجز هذه الغرفة | rooms-deluxe.html | room-detail |
| whatsapp_click | اسأل على واتساب | rooms-deluxe.html | room-detail |
| booking_open | احجز هذه الغرفة | rooms-deluxe.html | room-detail |
| booking_open | احجز هذه الغرفة | rooms-deluxe.html | rate-options |
| room_view | غرفة تبدأ من 410 ر.س / الليلة قبل الضريبة ستاندرد | rooms-deluxe.html | similar-rooms |
| room_view | غرفة تبدأ من 513 ر.س / الليلة قبل الضريبة سوبيريور | rooms-deluxe.html | similar-rooms |
| nav_click | مطعم سما على السطح في الدور الثامن من 16:00 حتى 00 | rooms-deluxe.html | facilities |
| nav_click | النكهات في الميزانين، طوال اليوم الإفطار من 6:30 ح | rooms-deluxe.html | facilities |
| nav_click | مسبحان منفصلان أوكسجين للرجال، وديزاير للسيدات من | rooms-deluxe.html | facilities |
| nav_click | السبا للرجال والسيدات من 9 صباحاً حتى 10 مساءً | rooms-deluxe.html | facilities |
| nav_click | النادي الرياضي لكل ضيوف الفندق من 6 صباحاً حتى 10 | rooms-deluxe.html | facilities |
| nav_click | ستاربكس في بهو الفندق | rooms-deluxe.html | facilities |
| booking_open | احجز | rooms-deluxe.html | - |
| whatsapp_click | واتساب | rooms-deluxe.html | - |
| phone_click | اتصال | rooms-deluxe.html | - |
| booking_guests | إغلاق | rooms-deluxe.html | - |
| booking_guests | إضافة غرفة | rooms-deluxe.html | - |
| booking_guests | تم | rooms-deluxe.html | - |
| booking_search | اعرض الأسعار المتاحة | rooms-deluxe.html | - |
| booking_request_open | أرسل طلب حجز لسعر خاص | rooms-deluxe.html | - |
| booking_request_open | إقامة طويلة أو باقة عرسان أو مجموعة؟ أرسل طلب حجز | rooms-deluxe.html | - |
| whatsapp_click | راسلنا | rooms-deluxe.html | - |
| booking_open | احجز الآن | rooms-executive.html | - |
| phone_click | اتصال | rooms-executive.html | - |
| whatsapp_click | واتساب | rooms-executive.html | - |
| nav_click | English | rooms-executive.html | - |
| booking_open | احجز هذه الغرفة | rooms-executive.html | room-detail |
| whatsapp_click | اسأل على واتساب | rooms-executive.html | room-detail |
| booking_open | احجز هذه الغرفة | rooms-executive.html | room-detail |
| booking_open | احجز هذه الغرفة | rooms-executive.html | rate-options |
| room_view | غرفة تبدأ من 513 ر.س / الليلة قبل الضريبة سوبيريور | rooms-executive.html | similar-rooms |
| room_view | جناح تبدأ من 697 ر.س / الليلة قبل الضريبة جناح جون | rooms-executive.html | similar-rooms |
| nav_click | مطعم سما على السطح في الدور الثامن من 16:00 حتى 00 | rooms-executive.html | facilities |
| nav_click | النكهات في الميزانين، طوال اليوم الإفطار من 6:30 ح | rooms-executive.html | facilities |
| nav_click | مسبحان منفصلان أوكسجين للرجال، وديزاير للسيدات من | rooms-executive.html | facilities |
| nav_click | السبا للرجال والسيدات من 9 صباحاً حتى 10 مساءً | rooms-executive.html | facilities |
| nav_click | النادي الرياضي لكل ضيوف الفندق من 6 صباحاً حتى 10 | rooms-executive.html | facilities |
| nav_click | ستاربكس في بهو الفندق | rooms-executive.html | facilities |
| booking_open | احجز | rooms-executive.html | - |
| whatsapp_click | واتساب | rooms-executive.html | - |
| phone_click | اتصال | rooms-executive.html | - |
| booking_guests | إغلاق | rooms-executive.html | - |
| booking_guests | إضافة غرفة | rooms-executive.html | - |
| booking_guests | تم | rooms-executive.html | - |
| booking_search | اعرض الأسعار المتاحة | rooms-executive.html | - |
| booking_request_open | أرسل طلب حجز لسعر خاص | rooms-executive.html | - |
| booking_request_open | إقامة طويلة أو باقة عرسان أو مجموعة؟ أرسل طلب حجز | rooms-executive.html | - |
| whatsapp_click | راسلنا | rooms-executive.html | - |
| booking_open | احجز الآن | rooms-junior-suite.html | - |
| phone_click | اتصال | rooms-junior-suite.html | - |
| whatsapp_click | واتساب | rooms-junior-suite.html | - |
| nav_click | English | rooms-junior-suite.html | - |
| booking_open | احجز هذه الغرفة | rooms-junior-suite.html | room-detail |
| whatsapp_click | اسأل على واتساب | rooms-junior-suite.html | room-detail |
| booking_open | احجز هذه الغرفة | rooms-junior-suite.html | room-detail |
| booking_open | احجز هذه الغرفة | rooms-junior-suite.html | rate-options |
| room_view | غرفة تبدأ من 595 ر.س / الليلة قبل الضريبة الغرفة ا | rooms-junior-suite.html | similar-rooms |
| room_view | جناح تبدأ من 738 ر.س / الليلة قبل الضريبة WA كلوب | rooms-junior-suite.html | similar-rooms |
| nav_click | مطعم سما على السطح في الدور الثامن من 16:00 حتى 00 | rooms-junior-suite.html | facilities |
| nav_click | النكهات في الميزانين، طوال اليوم الإفطار من 6:30 ح | rooms-junior-suite.html | facilities |
| nav_click | مسبحان منفصلان أوكسجين للرجال، وديزاير للسيدات من | rooms-junior-suite.html | facilities |
| nav_click | السبا للرجال والسيدات من 9 صباحاً حتى 10 مساءً | rooms-junior-suite.html | facilities |
| nav_click | النادي الرياضي لكل ضيوف الفندق من 6 صباحاً حتى 10 | rooms-junior-suite.html | facilities |
| nav_click | ستاربكس في بهو الفندق | rooms-junior-suite.html | facilities |
| booking_open | احجز | rooms-junior-suite.html | - |
| whatsapp_click | واتساب | rooms-junior-suite.html | - |
| phone_click | اتصال | rooms-junior-suite.html | - |
| booking_guests | إغلاق | rooms-junior-suite.html | - |
| booking_guests | إضافة غرفة | rooms-junior-suite.html | - |
| booking_guests | تم | rooms-junior-suite.html | - |
| booking_search | اعرض الأسعار المتاحة | rooms-junior-suite.html | - |
| booking_request_open | أرسل طلب حجز لسعر خاص | rooms-junior-suite.html | - |
| booking_request_open | إقامة طويلة أو باقة عرسان أو مجموعة؟ أرسل طلب حجز | rooms-junior-suite.html | - |
| whatsapp_click | راسلنا | rooms-junior-suite.html | - |
| booking_open | احجز الآن | rooms-standard-king.html | - |
| phone_click | اتصال | rooms-standard-king.html | - |
| whatsapp_click | واتساب | rooms-standard-king.html | - |
| nav_click | English | rooms-standard-king.html | - |
| booking_open | احجز هذه الغرفة | rooms-standard-king.html | room-detail |
| whatsapp_click | اسأل على واتساب | rooms-standard-king.html | room-detail |
| booking_open | احجز هذه الغرفة | rooms-standard-king.html | room-detail |
| booking_open | احجز هذه الغرفة | rooms-standard-king.html | rate-options |
| room_view | غرفة تبدأ من 410 ر.س / الليلة قبل الضريبة ستاندرد | rooms-standard-king.html | similar-rooms |
| room_view | غرفة تبدأ من 472 ر.س / الليلة قبل الضريبة ديلوكس ك | rooms-standard-king.html | similar-rooms |
| nav_click | مطعم سما على السطح في الدور الثامن من 16:00 حتى 00 | rooms-standard-king.html | facilities |
| nav_click | النكهات في الميزانين، طوال اليوم الإفطار من 6:30 ح | rooms-standard-king.html | facilities |
| nav_click | مسبحان منفصلان أوكسجين للرجال، وديزاير للسيدات من | rooms-standard-king.html | facilities |
| nav_click | السبا للرجال والسيدات من 9 صباحاً حتى 10 مساءً | rooms-standard-king.html | facilities |
| nav_click | النادي الرياضي لكل ضيوف الفندق من 6 صباحاً حتى 10 | rooms-standard-king.html | facilities |
| nav_click | ستاربكس في بهو الفندق | rooms-standard-king.html | facilities |
| booking_open | احجز | rooms-standard-king.html | - |
| whatsapp_click | واتساب | rooms-standard-king.html | - |
| phone_click | اتصال | rooms-standard-king.html | - |
| booking_guests | إغلاق | rooms-standard-king.html | - |
| booking_guests | إضافة غرفة | rooms-standard-king.html | - |
| booking_guests | تم | rooms-standard-king.html | - |
| booking_search | اعرض الأسعار المتاحة | rooms-standard-king.html | - |
| booking_request_open | أرسل طلب حجز لسعر خاص | rooms-standard-king.html | - |
| booking_request_open | إقامة طويلة أو باقة عرسان أو مجموعة؟ أرسل طلب حجز | rooms-standard-king.html | - |
| whatsapp_click | راسلنا | rooms-standard-king.html | - |
| booking_open | احجز الآن | rooms-standard-twin.html | - |
| phone_click | اتصال | rooms-standard-twin.html | - |
| whatsapp_click | واتساب | rooms-standard-twin.html | - |
| nav_click | English | rooms-standard-twin.html | - |
| booking_open | احجز هذه الغرفة | rooms-standard-twin.html | room-detail |
| whatsapp_click | اسأل على واتساب | rooms-standard-twin.html | room-detail |
| booking_open | احجز هذه الغرفة | rooms-standard-twin.html | room-detail |
| booking_open | احجز هذه الغرفة | rooms-standard-twin.html | rate-options |
| room_view | غرفة تبدأ من 390 ر.س / الليلة قبل الضريبة ستاندرد | rooms-standard-twin.html | similar-rooms |
| room_view | غرفة تبدأ من 472 ر.س / الليلة قبل الضريبة ديلوكس ك | rooms-standard-twin.html | similar-rooms |
| nav_click | مطعم سما على السطح في الدور الثامن من 16:00 حتى 00 | rooms-standard-twin.html | facilities |
| nav_click | النكهات في الميزانين، طوال اليوم الإفطار من 6:30 ح | rooms-standard-twin.html | facilities |
| nav_click | مسبحان منفصلان أوكسجين للرجال، وديزاير للسيدات من | rooms-standard-twin.html | facilities |
| nav_click | السبا للرجال والسيدات من 9 صباحاً حتى 10 مساءً | rooms-standard-twin.html | facilities |
| nav_click | النادي الرياضي لكل ضيوف الفندق من 6 صباحاً حتى 10 | rooms-standard-twin.html | facilities |
| nav_click | ستاربكس في بهو الفندق | rooms-standard-twin.html | facilities |
| booking_open | احجز | rooms-standard-twin.html | - |
| whatsapp_click | واتساب | rooms-standard-twin.html | - |
| phone_click | اتصال | rooms-standard-twin.html | - |
| booking_guests | إغلاق | rooms-standard-twin.html | - |
| booking_guests | إضافة غرفة | rooms-standard-twin.html | - |
| booking_guests | تم | rooms-standard-twin.html | - |
| booking_search | اعرض الأسعار المتاحة | rooms-standard-twin.html | - |
| booking_request_open | أرسل طلب حجز لسعر خاص | rooms-standard-twin.html | - |
| booking_request_open | إقامة طويلة أو باقة عرسان أو مجموعة؟ أرسل طلب حجز | rooms-standard-twin.html | - |
| whatsapp_click | راسلنا | rooms-standard-twin.html | - |
| booking_open | احجز الآن | rooms-superior.html | - |
| phone_click | اتصال | rooms-superior.html | - |
| whatsapp_click | واتساب | rooms-superior.html | - |
| nav_click | English | rooms-superior.html | - |
| booking_open | احجز هذه الغرفة | rooms-superior.html | room-detail |
| whatsapp_click | اسأل على واتساب | rooms-superior.html | room-detail |
| booking_open | احجز هذه الغرفة | rooms-superior.html | room-detail |
| booking_open | احجز هذه الغرفة | rooms-superior.html | rate-options |
| room_view | غرفة تبدأ من 472 ر.س / الليلة قبل الضريبة ديلوكس ك | rooms-superior.html | similar-rooms |
| room_view | غرفة تبدأ من 595 ر.س / الليلة قبل الضريبة الغرفة ا | rooms-superior.html | similar-rooms |
| nav_click | مطعم سما على السطح في الدور الثامن من 16:00 حتى 00 | rooms-superior.html | facilities |
| nav_click | النكهات في الميزانين، طوال اليوم الإفطار من 6:30 ح | rooms-superior.html | facilities |
| nav_click | مسبحان منفصلان أوكسجين للرجال، وديزاير للسيدات من | rooms-superior.html | facilities |
| nav_click | السبا للرجال والسيدات من 9 صباحاً حتى 10 مساءً | rooms-superior.html | facilities |
| nav_click | النادي الرياضي لكل ضيوف الفندق من 6 صباحاً حتى 10 | rooms-superior.html | facilities |
| nav_click | ستاربكس في بهو الفندق | rooms-superior.html | facilities |
| booking_open | احجز | rooms-superior.html | - |
| whatsapp_click | واتساب | rooms-superior.html | - |
| phone_click | اتصال | rooms-superior.html | - |
| booking_guests | إغلاق | rooms-superior.html | - |
| booking_guests | إضافة غرفة | rooms-superior.html | - |
| booking_guests | تم | rooms-superior.html | - |
| booking_search | اعرض الأسعار المتاحة | rooms-superior.html | - |
| booking_request_open | أرسل طلب حجز لسعر خاص | rooms-superior.html | - |
| booking_request_open | إقامة طويلة أو باقة عرسان أو مجموعة؟ أرسل طلب حجز | rooms-superior.html | - |
| whatsapp_click | راسلنا | rooms-superior.html | - |
| booking_open | احجز الآن | rooms-wa-club.html | - |
| phone_click | اتصال | rooms-wa-club.html | - |
| whatsapp_click | واتساب | rooms-wa-club.html | - |
| nav_click | English | rooms-wa-club.html | - |
| booking_open | احجز هذه الغرفة | rooms-wa-club.html | room-detail |
| whatsapp_click | اسأل على واتساب | rooms-wa-club.html | room-detail |
| booking_open | احجز هذه الغرفة | rooms-wa-club.html | room-detail |
| booking_open | احجز هذه الغرفة | rooms-wa-club.html | rate-options |
| room_view | جناح تبدأ من 697 ر.س / الليلة قبل الضريبة جناح جون | rooms-wa-club.html | similar-rooms |
| room_view | جناح تبدأ من 1,025 ر.س / الليلة قبل الضريبة جناح W | rooms-wa-club.html | similar-rooms |
| nav_click | مطعم سما على السطح في الدور الثامن من 16:00 حتى 00 | rooms-wa-club.html | facilities |
| nav_click | النكهات في الميزانين، طوال اليوم الإفطار من 6:30 ح | rooms-wa-club.html | facilities |
| nav_click | مسبحان منفصلان أوكسجين للرجال، وديزاير للسيدات من | rooms-wa-club.html | facilities |
| nav_click | السبا للرجال والسيدات من 9 صباحاً حتى 10 مساءً | rooms-wa-club.html | facilities |
| nav_click | النادي الرياضي لكل ضيوف الفندق من 6 صباحاً حتى 10 | rooms-wa-club.html | facilities |
| nav_click | ستاربكس في بهو الفندق | rooms-wa-club.html | facilities |
| booking_open | احجز | rooms-wa-club.html | - |
| whatsapp_click | واتساب | rooms-wa-club.html | - |
| phone_click | اتصال | rooms-wa-club.html | - |
| booking_guests | إغلاق | rooms-wa-club.html | - |
| booking_guests | إضافة غرفة | rooms-wa-club.html | - |
| booking_guests | تم | rooms-wa-club.html | - |
| booking_search | اعرض الأسعار المتاحة | rooms-wa-club.html | - |
| booking_request_open | أرسل طلب حجز لسعر خاص | rooms-wa-club.html | - |
| booking_request_open | إقامة طويلة أو باقة عرسان أو مجموعة؟ أرسل طلب حجز | rooms-wa-club.html | - |
| whatsapp_click | راسلنا | rooms-wa-club.html | - |
| booking_open | احجز الآن | rooms-wa-suite.html | - |
| phone_click | اتصال | rooms-wa-suite.html | - |
| whatsapp_click | واتساب | rooms-wa-suite.html | - |
| nav_click | English | rooms-wa-suite.html | - |
| booking_open | احجز هذه الغرفة | rooms-wa-suite.html | room-detail |
| whatsapp_click | اسأل على واتساب | rooms-wa-suite.html | room-detail |
| booking_open | احجز هذه الغرفة | rooms-wa-suite.html | room-detail |
| booking_open | احجز هذه الغرفة | rooms-wa-suite.html | rate-options |
| room_view | جناح تبدأ من 697 ر.س / الليلة قبل الضريبة جناح جون | rooms-wa-suite.html | similar-rooms |
| room_view | جناح تبدأ من 738 ر.س / الليلة قبل الضريبة WA كلوب | rooms-wa-suite.html | similar-rooms |
| nav_click | مطعم سما على السطح في الدور الثامن من 16:00 حتى 00 | rooms-wa-suite.html | facilities |
| nav_click | النكهات في الميزانين، طوال اليوم الإفطار من 6:30 ح | rooms-wa-suite.html | facilities |
| nav_click | مسبحان منفصلان أوكسجين للرجال، وديزاير للسيدات من | rooms-wa-suite.html | facilities |
| nav_click | السبا للرجال والسيدات من 9 صباحاً حتى 10 مساءً | rooms-wa-suite.html | facilities |
| nav_click | النادي الرياضي لكل ضيوف الفندق من 6 صباحاً حتى 10 | rooms-wa-suite.html | facilities |
| nav_click | ستاربكس في بهو الفندق | rooms-wa-suite.html | facilities |
| booking_open | احجز | rooms-wa-suite.html | - |
| whatsapp_click | واتساب | rooms-wa-suite.html | - |
| phone_click | اتصال | rooms-wa-suite.html | - |
| booking_guests | إغلاق | rooms-wa-suite.html | - |
| booking_guests | إضافة غرفة | rooms-wa-suite.html | - |
| booking_guests | تم | rooms-wa-suite.html | - |
| booking_search | اعرض الأسعار المتاحة | rooms-wa-suite.html | - |
| booking_request_open | أرسل طلب حجز لسعر خاص | rooms-wa-suite.html | - |
| booking_request_open | إقامة طويلة أو باقة عرسان أو مجموعة؟ أرسل طلب حجز | rooms-wa-suite.html | - |
| whatsapp_click | راسلنا | rooms-wa-suite.html | - |
| booking_open | احجز الآن | rooms.html | - |
| phone_click | اتصال | rooms.html | - |
| whatsapp_click | واتساب | rooms.html | - |
| nav_click | English | rooms.html | - |
| booking_open | اعرض الأسعار المتاحة | rooms.html | page-hero |
| room_view | ستاندرد كينج | rooms.html | rooms-compare |
| room_view | ستاندرد توين | rooms.html | rooms-compare |
| room_view | ديلوكس كينج | rooms.html | rooms-compare |
| room_view | سوبيريور | rooms.html | rooms-compare |
| room_view | الغرفة التنفيذية | rooms.html | rooms-compare |
| room_view | جناح جونيور | rooms.html | rooms-compare |
| room_view | WA كلوب | rooms.html | rooms-compare |
| room_view | جناح WA | rooms.html | rooms-compare |
| nav_click | مطعم سما على السطح في الدور الثامن من 16:00 حتى 00 | rooms.html | facilities |
| nav_click | النكهات في الميزانين، طوال اليوم الإفطار من 6:30 ح | rooms.html | facilities |
| nav_click | مسبحان منفصلان أوكسجين للرجال، وديزاير للسيدات من | rooms.html | facilities |
| nav_click | السبا للرجال والسيدات من 9 صباحاً حتى 10 مساءً | rooms.html | facilities |
| nav_click | النادي الرياضي لكل ضيوف الفندق من 6 صباحاً حتى 10 | rooms.html | facilities |
| nav_click | ستاربكس في بهو الفندق | rooms.html | facilities |
| booking_request_open | أرسل طلب حجز | rooms.html | group-request |
| whatsapp_click | واتساب | rooms.html | group-request |
| booking_open | اعرض الأسعار المتاحة | rooms.html | final-cta |
| whatsapp_click | أو تواصل معنا عبر واتساب | rooms.html | final-cta |
| booking_open | احجز | rooms.html | - |
| whatsapp_click | واتساب | rooms.html | - |
| phone_click | اتصال | rooms.html | - |
| booking_guests | إغلاق | rooms.html | - |
| booking_guests | إضافة غرفة | rooms.html | - |
| booking_guests | تم | rooms.html | - |
| booking_search | اعرض الأسعار المتاحة | rooms.html | - |
| booking_request_open | أرسل طلب حجز لسعر خاص | rooms.html | - |
| booking_request_open | إقامة طويلة أو باقة عرسان أو مجموعة؟ أرسل طلب حجز | rooms.html | - |
| whatsapp_click | راسلنا | rooms.html | - |
| booking_open | احجز الآن | spa-fitness.html | - |
| phone_click | اتصال | spa-fitness.html | - |
| whatsapp_click | واتساب | spa-fitness.html | - |
| nav_click | English | spa-fitness.html | - |
| nav_click | الغرف والأجنحة 8 أنواع، من 32 إلى 72 م² | spa-fitness.html | explore |
| nav_click | المطاعم مطعم سما على السطح، والنكهات طوال اليوم | spa-fitness.html | explore |
| nav_click | العروض والباقات باقات العرسان وخصم الإقامة الطويلة | spa-fitness.html | explore |
| booking_open | احجز | spa-fitness.html | - |
| whatsapp_click | واتساب | spa-fitness.html | - |
| phone_click | اتصال | spa-fitness.html | - |
| booking_guests | إغلاق | spa-fitness.html | - |
| booking_guests | إضافة غرفة | spa-fitness.html | - |
| booking_guests | تم | spa-fitness.html | - |
| booking_search | اعرض الأسعار المتاحة | spa-fitness.html | - |
| booking_request_open | أرسل طلب حجز لسعر خاص | spa-fitness.html | - |
| booking_request_open | إقامة طويلة أو باقة عرسان أو مجموعة؟ أرسل طلب حجز | spa-fitness.html | - |
| whatsapp_click | راسلنا | spa-fitness.html | - |
| booking_open | احجز الآن | thank-you.html | - |
| phone_click | اتصال | thank-you.html | - |
| whatsapp_click | واتساب | thank-you.html | - |
| nav_click | English | thank-you.html | - |
| package_view | باقة العرسان | thank-you.html | thank-you |
| room_view | الغرف | thank-you.html | thank-you |
| whatsapp_click | واتساب | thank-you.html | thank-you |
| booking_open | احجز | thank-you.html | - |
| whatsapp_click | واتساب | thank-you.html | - |
| phone_click | اتصال | thank-you.html | - |
| booking_guests | إغلاق | thank-you.html | - |
| booking_guests | إضافة غرفة | thank-you.html | - |
| booking_guests | تم | thank-you.html | - |
| booking_search | اعرض الأسعار المتاحة | thank-you.html | - |
| booking_request_open | أرسل طلب حجز لسعر خاص | thank-you.html | - |
| booking_request_open | إقامة طويلة أو باقة عرسان أو مجموعة؟ أرسل طلب حجز | thank-you.html | - |
| whatsapp_click | راسلنا | thank-you.html | - |
| booking_open | احجز الآن | umrah-stay.html | - |
| phone_click | اتصال | umrah-stay.html | - |
| whatsapp_click | واتساب | umrah-stay.html | - |
| nav_click | English | umrah-stay.html | - |
| booking_open | اعرض الأسعار المتاحة | umrah-stay.html | page-hero |
| nav_click | مطعم سما على السطح في الدور الثامن من 16:00 حتى 00 | umrah-stay.html | facilities |
| nav_click | النكهات في الميزانين، طوال اليوم الإفطار من 6:30 ح | umrah-stay.html | facilities |
| nav_click | مسبحان منفصلان أوكسجين للرجال، وديزاير للسيدات من | umrah-stay.html | facilities |
| nav_click | السبا للرجال والسيدات من 9 صباحاً حتى 10 مساءً | umrah-stay.html | facilities |
| nav_click | النادي الرياضي لكل ضيوف الفندق من 6 صباحاً حتى 10 | umrah-stay.html | facilities |
| nav_click | ستاربكس في بهو الفندق | umrah-stay.html | facilities |
| booking_request_open | أرسل طلب حجز | umrah-stay.html | group-request |
| whatsapp_click | واتساب | umrah-stay.html | group-request |
| booking_open | اعرض الأسعار المتاحة | umrah-stay.html | final-cta |
| whatsapp_click | أو تواصل معنا عبر واتساب | umrah-stay.html | final-cta |
| booking_open | احجز | umrah-stay.html | - |
| whatsapp_click | واتساب | umrah-stay.html | - |
| phone_click | اتصال | umrah-stay.html | - |
| booking_guests | إغلاق | umrah-stay.html | - |
| booking_guests | إضافة غرفة | umrah-stay.html | - |
| booking_guests | تم | umrah-stay.html | - |
| booking_search | اعرض الأسعار المتاحة | umrah-stay.html | - |
| booking_request_open | أرسل طلب حجز لسعر خاص | umrah-stay.html | - |
| booking_request_open | إقامة طويلة أو باقة عرسان أو مجموعة؟ أرسل طلب حجز | umrah-stay.html | - |
| whatsapp_click | راسلنا | umrah-stay.html | - |
| booking_open | احجز الآن | weddings.html | - |
| phone_click | اتصال | weddings.html | - |
| whatsapp_click | واتساب | weddings.html | - |
| nav_click | English | weddings.html | - |
| quote_open | اطلب عرض سعر لفرحك | weddings.html | page-hero |
| whatsapp_click | واتساب | weddings.html | page-hero |
| quote_open | اطلب عرض سعر | weddings.html | wedding-packages |
| quote_open | اطلب عرض سعر | weddings.html | wedding-packages |
| quote_open | اطلب عرض سعر | weddings.html | wedding-packages |
| package_view | باقة العرسان | weddings.html | split |
| whatsapp_click | واتساب | weddings.html | quote-form |
| quote_submit | أرسل الطلب | weddings.html | quote-form |
| quote_open | اطلب عرض سعر | weddings.html | - |
| whatsapp_click | واتساب | weddings.html | - |
| phone_click | اتصال | weddings.html | - |
| booking_guests | إغلاق | weddings.html | - |
| booking_guests | إضافة غرفة | weddings.html | - |
| booking_guests | تم | weddings.html | - |
| booking_search | اعرض الأسعار المتاحة | weddings.html | - |
| booking_request_open | أرسل طلب حجز لسعر خاص | weddings.html | - |
| booking_request_open | إقامة طويلة أو باقة عرسان أو مجموعة؟ أرسل طلب حجز | weddings.html | - |
| whatsapp_click | راسلنا | weddings.html | - |


## 10. SEO لكل صفحة
| الصفحة | Title | Meta | H1 | Schema |
|---|---|---|---|---|
| about.html | عن فندق دبليو اي \| WA Hotels جدة | فندق مستقل في التحلية بجدة، فيه 137 غرفة وجناحاً بتصميم يجمع طراز الآرت ديكو بالطابع الحديث. | عن فندق دبليو اي | Hotel, PostalAddress, GeoCoordinates, AggregateRating |
| accessibility.html | إمكانية الوصول \| WA Hotels جدة | غرف مجهزة لضعاف السمع والبصر، وأخرى لذوي الإعاقة الحركية، ومنزلقات للكراسي في كل المداخل. | إمكانية الوصول | Hotel, PostalAddress, GeoCoordinates, AggregateRating |
| booking-policy.html | سياسات الحجز \| WA Hotels جدة | سياسات الحجز في WA Hotels جدة: الدخول والخروج، والإلغاء، وطرق الدفع، والحجز عبر واتساب، والأطفال. | سياسات الحجز | Hotel, PostalAddress, GeoCoordinates, AggregateRating |
| booking-request.html | طلب حجز \| WA Hotels جدة | طلب حجز للإقامات الطويلة والباقات والمجموعات في WA Hotels جدة. يؤكد لك فريق الاستقبال التوفر والسعر قبل أي دفع. | طلب حجز للإقامات الطويلة والباقات والمجموعات | Hotel, PostalAddress, GeoCoordinates, AggregateRating |
| gallery.html | معرض الصور \| WA Hotels جدة | صور الغرف والمطاعم والقاعات والمرافق في WA Hotels جدة. | معرض الصور | Hotel, PostalAddress, GeoCoordinates, AggregateRating |
| index.html | WA Hotels جدة \| فندق في التحلية | فندق في جدة – التحلية: 137 غرفة وجناحاً، مسبح للسيدات وآخر للرجال، ومطعم على السطح يطل على جدة. | غرف واسعة في قلب التحلية، على بُعد دقائق من المطار وطريق الحرمين | Hotel, PostalAddress, GeoCoordinates, AggregateRating |
| meetings.html | الاجتماعات والشركات \| WA Hotels جدة | قاعات اجتماعات ومؤتمرات في التحلية، قريباً من مطار جدة. | اجتماعك ومؤتمرك في التحلية، قريباً من المطار | Hotel, PostalAddress, GeoCoordinates, AggregateRating |
| offers-honeymoon.html | باقات شهر العسل \| WA Hotels جدة | الباقة الفضية والذهبية والماسية لشهر العسل في WA Hotels جدة، من 499 ريال سعودي. | باقات شهر العسل | Hotel, PostalAddress, GeoCoordinates, AggregateRating |
| offers-long-stay.html | عرض الإقامات الطويلة \| WA Hotels جدة | عرض خاص للإقامات الطويلة: خصم 20% على الغرف في WA Hotels جدة. | عرض خاص للإقامات الطويلة | Hotel, PostalAddress, GeoCoordinates, AggregateRating |
| offers.html | العروض والباقات \| WA Hotels جدة | باقات شهر العسل وعرض الإقامة الطويلة في WA Hotels جدة – التحلية. | العروض والباقات | Hotel, PostalAddress, GeoCoordinates, AggregateRating |
| outside-catering.html | الضيافة الخارجية \| WA Hotels جدة | بوفيه بمستوى الفندق في موقع مناسبتك: طهاة وفريق خدمة وتجهيزات كاملة للشركات والجهات والأفراح. | بوفيه بمستوى الفندق، في موقع مناسبتك | Hotel, PostalAddress, GeoCoordinates, AggregateRating |
| privacy.html | سياسة الخصوصية \| WA Hotels جدة | سياسة الخصوصية في موقع WA Hotels جدة. | سياسة الخصوصية | Hotel, PostalAddress, GeoCoordinates, AggregateRating |
| restaurants.html | المطاعم \| WA Hotels جدة | مطعم سما على السطح في الدور الثامن، ومطعم النكهات طوال اليوم، وستاربكس في بهو الفندق. | المطاعم | Hotel, PostalAddress, GeoCoordinates, AggregateRating |
| rooms-deluxe.html | ديلوكس كينج \| WA Hotels جدة | ديلوكس كينج في WA Hotels جدة: 46 م²، سرير كينج، وإطلالة على المسبح. احجز مباشرة من محرك الحجز. | ديلوكس كينج | Hotel, PostalAddress, GeoCoordinates, AggregateRating |
| rooms-executive.html | الغرفة التنفيذية \| WA Hotels جدة | الغرفة التنفيذية في WA Hotels جدة: 70 م²، سرير كينج، وإطلالة على المدينة. احجز مباشرة من محرك الحجز. | الغرفة التنفيذية | Hotel, PostalAddress, GeoCoordinates, AggregateRating |
| rooms-junior-suite.html | جناح جونيور \| WA Hotels جدة | جناح جونيور في WA Hotels جدة: 47 م²، سرير كينج، وإطلالة على المسبح. احجز مباشرة من محرك الحجز. | جناح جونيور | Hotel, PostalAddress, GeoCoordinates, AggregateRating |
| rooms-standard-king.html | ستاندرد كينج \| WA Hotels جدة | ستاندرد كينج في WA Hotels جدة: 32 م²، سرير كينج، وإطلالة على المدينة. احجز مباشرة من محرك الحجز. | ستاندرد كينج | Hotel, PostalAddress, GeoCoordinates, AggregateRating |
| rooms-standard-twin.html | ستاندرد توين \| WA Hotels جدة | ستاندرد توين في WA Hotels جدة: 35 م²، سريران منفصلان، وإطلالة على المدينة. احجز مباشرة من محرك الحجز. | ستاندرد توين | Hotel, PostalAddress, GeoCoordinates, AggregateRating |
| rooms-superior.html | سوبيريور \| WA Hotels جدة | سوبيريور في WA Hotels جدة: 57 م²، سرير كينج، وإطلالة على المدينة. احجز مباشرة من محرك الحجز. | سوبيريور | Hotel, PostalAddress, GeoCoordinates, AggregateRating |
| rooms-wa-club.html | WA كلوب \| WA Hotels جدة | WA كلوب في WA Hotels جدة: 72 م²، سرير كينج، وإطلالة على المدينة. احجز مباشرة من محرك الحجز. | WA كلوب | Hotel, PostalAddress, GeoCoordinates, AggregateRating |
| rooms-wa-suite.html | جناح WA \| WA Hotels جدة | جناح WA في WA Hotels جدة: 62 م²، سرير كينج، وإطلالة على المدينة. احجز مباشرة من محرك الحجز. | جناح WA | Hotel, PostalAddress, GeoCoordinates, AggregateRating |
| rooms.html | الغرف والأجنحة \| WA Hotels جدة | 137 غرفة وجناحاً في WA Hotels جدة – التحلية، لكل واحدة منها مساحتها وطابعها. | الغرف والأجنحة | Hotel, PostalAddress, GeoCoordinates, AggregateRating |
| spa-fitness.html | السبا والمسابح \| WA Hotels جدة | السبا والنادي الرياضي والصالون، ومسبح أوكسجين للرجال ومسبح ديزاير للسيدات. | السبا والمسابح | Hotel, PostalAddress, GeoCoordinates, AggregateRating |
| thank-you.html | وصلنا طلبك \| WA Hotels جدة | شكراً لك، وصلنا طلبك وسيتواصل معك فريقنا. | وصلنا طلبك، شكراً لك | Hotel, PostalAddress, GeoCoordinates, AggregateRating |
| umrah-stay.html | إقامة المعتمرين \| WA Hotels جدة | ابدأ رحلة العمرة من جدة: فندق في التحلية، وطريق الحرمين قريب منك. | ابدأ رحلة العمرة من جدة، وطريق الحرمين قريب منك | Hotel, PostalAddress, GeoCoordinates, AggregateRating |
| weddings.html | الأفراح والقاعات \| WA Hotels جدة | قاعات أفراح في جدة – التحلية، وقائمة طعام من مطبخ الفندق، وجناح العرسان في الفندق نفسه. | فرحكم في قاعة تليق بالليلة، وجناحكم في الفندق نفسه | Hotel, PostalAddress, GeoCoordinates, AggregateRating |


## 11. الصور
| الصفحة | المكان | الوصف | المقاس | الملف أو اللينك | النوع |
|---|---|---|---|---|---|
| about.html | header | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| about.html | - | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| about.html | final-cta | - | 1464x823 | assets/img/rooftop.webp | ملف مرفق |
| about.html | footer | WA Hotels | 72x67 | assets/img/logo-light.webp | ملف مرفق |
| about.html | - | - | 1464x823 | assets/img/room-a.webp | ملف مرفق |
| accessibility.html | header | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| accessibility.html | - | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| accessibility.html | page-hero | بهو الفندق | 1464x823 | assets/img/lobby.webp | ملف مرفق |
| accessibility.html | explore | - | 1464x823 | assets/img/room-a.webp | ملف مرفق |
| accessibility.html | explore | - | 1464x823 | assets/img/rooftop.webp | ملف مرفق |
| accessibility.html | explore | - | 1464x823 | assets/img/spa.webp | ملف مرفق |
| accessibility.html | final-cta | - | 1464x823 | assets/img/rooftop.webp | ملف مرفق |
| accessibility.html | footer | WA Hotels | 72x67 | assets/img/logo-light.webp | ملف مرفق |
| accessibility.html | - | - | 1464x823 | assets/img/room-a.webp | ملف مرفق |
| booking-policy.html | header | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| booking-policy.html | - | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| booking-policy.html | page-hero | بهو الفندق | 1464x823 | assets/img/lobby.webp | ملف مرفق |
| booking-policy.html | explore | - | 1464x823 | assets/img/room-a.webp | ملف مرفق |
| booking-policy.html | explore | - | 1464x823 | assets/img/room-b.webp | ملف مرفق |
| booking-policy.html | explore | - | 1464x823 | assets/img/lobby.webp | ملف مرفق |
| booking-policy.html | footer | WA Hotels | 72x67 | assets/img/logo-light.webp | ملف مرفق |
| booking-policy.html | - | - | 1464x823 | assets/img/room-a.webp | ملف مرفق |
| booking-request.html | header | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| booking-request.html | - | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| booking-request.html | footer | WA Hotels | 72x67 | assets/img/logo-light.webp | ملف مرفق |
| booking-request.html | - | - | 1464x823 | assets/img/room-a.webp | ملف مرفق |
| gallery.html | header | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| gallery.html | - | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| gallery.html | page-hero | قاعة أفراح بثريات | 1464x823 | assets/img/ballroom.webp | ملف مرفق |
| gallery.html | gallery | غرفة بسرير كينج | 1464x823 | assets/img/room-a.webp | ملف مرفق |
| gallery.html | gallery | غرفة بسريرين | 1464x823 | assets/img/room-b.webp | ملف مرفق |
| gallery.html | gallery | جلسة في غرفة واسعة | 1464x823 | assets/img/lounge.webp | ملف مرفق |
| gallery.html | gallery | سطح مطعم سما | 1464x823 | assets/img/rooftop.webp | ملف مرفق |
| gallery.html | gallery | بوفيه | 1464x823 | assets/img/buffet.webp | ملف مرفق |
| gallery.html | gallery | أطباق على طاولة | 1464x823 | assets/img/buffet-3.webp | ملف مرفق |
| gallery.html | gallery | قاعة أفراح بثريات | 1464x823 | assets/img/ballroom.webp | ملف مرفق |
| gallery.html | gallery | قاعة مناسبات | 1464x823 | assets/img/hall.webp | ملف مرفق |
| gallery.html | gallery | بوفيه مناسبة | 1464x823 | assets/img/buffet-2.webp | ملف مرفق |
| gallery.html | gallery | المسبح | 1464x823 | assets/img/pool.webp | ملف مرفق |
| gallery.html | gallery | السبا | 1464x823 | assets/img/spa.webp | ملف مرفق |
| gallery.html | gallery | بهو الفندق | 1464x823 | assets/img/lobby.webp | ملف مرفق |
| gallery.html | explore | - | 1464x823 | assets/img/room-a.webp | ملف مرفق |
| gallery.html | explore | - | 1464x823 | assets/img/rooftop.webp | ملف مرفق |
| gallery.html | explore | - | 1464x823 | assets/img/ballroom.webp | ملف مرفق |
| gallery.html | footer | WA Hotels | 72x67 | assets/img/logo-light.webp | ملف مرفق |
| gallery.html | - | - | 1464x823 | assets/img/room-a.webp | ملف مرفق |
| index.html | - | - | 108x100 | assets/img/logo.webp | ملف مرفق |
| index.html | header | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| index.html | - | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| index.html | top | - | 1464x823 | assets/img/rooftop.webp | ملف مرفق |
| index.html | top | - | 1464x823 | assets/img/room-b.webp | ملف مرفق |
| index.html | top | - | 1464x823 | assets/img/pool.webp | ملف مرفق |
| index.html | top | - | 1040x582 | assets/img/ballroom.webp | ملف مرفق |
| index.html | sec | - | 1464x823 | assets/img/room-b.webp | ملف مرفق |
| index.html | sec | - | 1464x823 | assets/img/lounge.webp | ملف مرفق |
| index.html | sec | - | 1464x823 | assets/img/jeddah.webp | ملف مرفق |
| index.html | sec | - | 1464x823 | assets/img/lobby.webp | ملف مرفق |
| index.html | facilities | سطح مطعم سما وقت الغروب | 1464x823 | assets/img/rooftop.webp | ملف مرفق |
| index.html | facilities | مسبح داخلي بإطلالة | 1464x823 | assets/img/pool.webp | ملف مرفق |
| index.html | facilities | منطقة السبا بإضاءة دافئة | 1464x823 | assets/img/spa.webp | ملف مرفق |
| index.html | events | قاعة أفراح بثريات كبيرة وطاولات مجهّزة | 1040x582 | assets/img/ballroom.webp | ملف مرفق |
| index.html | events | بوفيه بأطباق ساخنة وتنسيق ورد أبيض | 1464x823 | assets/img/buffet.webp | ملف مرفق |
| index.html | offers | - | 1464x823 | assets/img/rooftop.webp | ملف مرفق |
| index.html | footer | WA Hotels | 72x67 | assets/img/logo-light.webp | ملف مرفق |
| index.html | - | - | 1464x823 | assets/img/room-a.webp | ملف مرفق |
| meetings.html | header | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| meetings.html | - | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| meetings.html | page-hero | جلسة واسعة بتصميم خشبي | 1464x823 | assets/img/lobby.webp | ملف مرفق |
| meetings.html | footer | WA Hotels | 72x67 | assets/img/logo-light.webp | ملف مرفق |
| meetings.html | - | - | 1464x823 | assets/img/room-a.webp | ملف مرفق |
| offers-honeymoon.html | header | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| offers-honeymoon.html | - | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| offers-honeymoon.html | page-hero | جناح بسرير كبير وإضاءة دافئة | 1464x823 | assets/img/room-b.webp | ملف مرفق |
| offers-honeymoon.html | split | قاعة أفراح بثريات كبيرة | 1464x823 | assets/img/ballroom.webp | ملف مرفق |
| offers-honeymoon.html | final-cta | - | 1464x823 | assets/img/rooftop.webp | ملف مرفق |
| offers-honeymoon.html | footer | WA Hotels | 72x67 | assets/img/logo-light.webp | ملف مرفق |
| offers-honeymoon.html | - | - | 1464x823 | assets/img/room-a.webp | ملف مرفق |
| offers-long-stay.html | header | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| offers-long-stay.html | - | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| offers-long-stay.html | page-hero | جلسة واسعة | 1464x823 | assets/img/lounge.webp | ملف مرفق |
| offers-long-stay.html | final-cta | - | 1464x823 | assets/img/rooftop.webp | ملف مرفق |
| offers-long-stay.html | footer | WA Hotels | 72x67 | assets/img/logo-light.webp | ملف مرفق |
| offers-long-stay.html | - | - | 1464x823 | assets/img/room-a.webp | ملف مرفق |
| offers.html | header | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| offers.html | - | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| offers.html | page-hero | جناح بإضاءة دافئة | 1464x823 | assets/img/room-b.webp | ملف مرفق |
| offers.html | offers-list | جناح ليلة الزفاف | 1464x823 | assets/img/room-b.webp | ملف مرفق |
| offers.html | offers-list | جلسة واسعة في جناح | 1464x823 | assets/img/lounge.webp | ملف مرفق |
| offers.html | final-cta | - | 1464x823 | assets/img/rooftop.webp | ملف مرفق |
| offers.html | footer | WA Hotels | 72x67 | assets/img/logo-light.webp | ملف مرفق |
| offers.html | - | - | 1464x823 | assets/img/room-a.webp | ملف مرفق |
| outside-catering.html | header | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| outside-catering.html | - | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| outside-catering.html | page-hero | بوفيه مجهّز لمناسبة | 1464x823 | assets/img/buffet-2.webp | ملف مرفق |
| outside-catering.html | gallery | بوفيه مجهّز بالسلطات والمقبلات | 1464x823 | assets/img/buffet-2.webp | ملف مرفق |
| outside-catering.html | gallery | بوفيه بأطباق ساخنة وتنسيق ورد أبيض | 1464x823 | assets/img/buffet.webp | ملف مرفق |
| outside-catering.html | gallery | أطباق رز وسلطة | 1464x823 | assets/img/buffet-3.webp | ملف مرفق |
| outside-catering.html | footer | WA Hotels | 72x67 | assets/img/logo-light.webp | ملف مرفق |
| outside-catering.html | - | - | 1464x823 | assets/img/room-a.webp | ملف مرفق |
| privacy.html | header | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| privacy.html | - | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| privacy.html | page-hero | بهو الفندق | 1464x823 | assets/img/lobby.webp | ملف مرفق |
| privacy.html | explore | - | 1464x823 | assets/img/room-a.webp | ملف مرفق |
| privacy.html | explore | - | 1464x823 | assets/img/room-b.webp | ملف مرفق |
| privacy.html | explore | - | 1464x823 | assets/img/lobby.webp | ملف مرفق |
| privacy.html | footer | WA Hotels | 72x67 | assets/img/logo-light.webp | ملف مرفق |
| privacy.html | - | - | 1464x823 | assets/img/room-a.webp | ملف مرفق |
| restaurants.html | header | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| restaurants.html | - | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| restaurants.html | page-hero | سطح مطعم سما وقت الغروب | 1464x823 | assets/img/rooftop.webp | ملف مرفق |
| restaurants.html | venue | سطح مطعم سما | 1464x823 | assets/img/rooftop.webp | ملف مرفق |
| restaurants.html | venue | أطباق على طاولة | 1464x823 | assets/img/buffet-3.webp | ملف مرفق |
| restaurants.html | explore | - | 1464x823 | assets/img/room-a.webp | ملف مرفق |
| restaurants.html | explore | - | 1464x823 | assets/img/spa.webp | ملف مرفق |
| restaurants.html | explore | - | 1464x823 | assets/img/ballroom.webp | ملف مرفق |
| restaurants.html | footer | WA Hotels | 72x67 | assets/img/logo-light.webp | ملف مرفق |
| restaurants.html | - | - | 1464x823 | assets/img/room-a.webp | ملف مرفق |
| rooms-deluxe.html | header | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| rooms-deluxe.html | - | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| rooms-deluxe.html | room-gallery | غرفة مشرقة بنوافذ واسعة وأريكة | 1464x823 | assets/img/lounge.webp | ملف مرفق |
| rooms-deluxe.html | room-gallery | سرير كبير وإضاءة دافئة | 1464x823 | assets/img/room-b.webp | ملف مرفق |
| rooms-deluxe.html | room-gallery | جلسة واسعة | 1464x823 | assets/img/lounge.webp | ملف مرفق |
| rooms-deluxe.html | similar-rooms | غرفة بسريرين منفصلين | 1464x823 | assets/img/room-b.webp | ملف مرفق |
| rooms-deluxe.html | similar-rooms | غرفة سوبيريور | 1464x823 | assets/img/room-a.webp | ملف مرفق |
| rooms-deluxe.html | footer | WA Hotels | 72x67 | assets/img/logo-light.webp | ملف مرفق |
| rooms-deluxe.html | - | - | 1464x823 | assets/img/room-a.webp | ملف مرفق |
| rooms-executive.html | header | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| rooms-executive.html | - | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| rooms-executive.html | room-gallery | غرفة مشرقة بنوافذ واسعة وأريكة | 1464x823 | assets/img/lounge.webp | ملف مرفق |
| rooms-executive.html | room-gallery | سرير كبير وإضاءة دافئة | 1464x823 | assets/img/room-b.webp | ملف مرفق |
| rooms-executive.html | room-gallery | جلسة واسعة | 1464x823 | assets/img/lounge.webp | ملف مرفق |
| rooms-executive.html | similar-rooms | غرفة سوبيريور | 1464x823 | assets/img/room-a.webp | ملف مرفق |
| rooms-executive.html | similar-rooms | جناح بصالة جلوس منفصلة | 1464x823 | assets/img/lobby.webp | ملف مرفق |
| rooms-executive.html | footer | WA Hotels | 72x67 | assets/img/logo-light.webp | ملف مرفق |
| rooms-executive.html | - | - | 1464x823 | assets/img/room-a.webp | ملف مرفق |
| rooms-junior-suite.html | header | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| rooms-junior-suite.html | - | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| rooms-junior-suite.html | room-gallery | غرفة مشرقة بنوافذ واسعة وأريكة | 1464x823 | assets/img/lobby.webp | ملف مرفق |
| rooms-junior-suite.html | room-gallery | سرير كبير وإضاءة دافئة | 1464x823 | assets/img/room-b.webp | ملف مرفق |
| rooms-junior-suite.html | room-gallery | جلسة واسعة | 1464x823 | assets/img/lounge.webp | ملف مرفق |
| rooms-junior-suite.html | similar-rooms | صالة وغرفة نوم منفصلة | 1464x823 | assets/img/lounge.webp | ملف مرفق |
| rooms-junior-suite.html | similar-rooms | جناح واسع بجلسة | 1464x823 | assets/img/room-b.webp | ملف مرفق |
| rooms-junior-suite.html | footer | WA Hotels | 72x67 | assets/img/logo-light.webp | ملف مرفق |
| rooms-junior-suite.html | - | - | 1464x823 | assets/img/room-a.webp | ملف مرفق |
| rooms-standard-king.html | header | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| rooms-standard-king.html | - | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| rooms-standard-king.html | room-gallery | غرفة مشرقة بنوافذ واسعة وأريكة | 1464x823 | assets/img/room-a.webp | ملف مرفق |
| rooms-standard-king.html | room-gallery | سرير كبير وإضاءة دافئة | 1464x823 | assets/img/room-b.webp | ملف مرفق |
| rooms-standard-king.html | room-gallery | جلسة واسعة | 1464x823 | assets/img/lounge.webp | ملف مرفق |
| rooms-standard-king.html | similar-rooms | غرفة بسريرين منفصلين | 1464x823 | assets/img/room-b.webp | ملف مرفق |
| rooms-standard-king.html | similar-rooms | غرفة واسعة بجلسة | 1464x823 | assets/img/lounge.webp | ملف مرفق |
| rooms-standard-king.html | footer | WA Hotels | 72x67 | assets/img/logo-light.webp | ملف مرفق |
| rooms-standard-king.html | - | - | 1464x823 | assets/img/room-a.webp | ملف مرفق |
| rooms-standard-twin.html | header | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| rooms-standard-twin.html | - | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| rooms-standard-twin.html | room-gallery | غرفة مشرقة بنوافذ واسعة وأريكة | 1464x823 | assets/img/room-b.webp | ملف مرفق |
| rooms-standard-twin.html | room-gallery | سرير كبير وإضاءة دافئة | 1464x823 | assets/img/room-b.webp | ملف مرفق |
| rooms-standard-twin.html | room-gallery | جلسة واسعة | 1464x823 | assets/img/lounge.webp | ملف مرفق |
| rooms-standard-twin.html | similar-rooms | غرفة بسرير كينج | 1464x823 | assets/img/room-a.webp | ملف مرفق |
| rooms-standard-twin.html | similar-rooms | غرفة واسعة بجلسة | 1464x823 | assets/img/lounge.webp | ملف مرفق |
| rooms-standard-twin.html | footer | WA Hotels | 72x67 | assets/img/logo-light.webp | ملف مرفق |
| rooms-standard-twin.html | - | - | 1464x823 | assets/img/room-a.webp | ملف مرفق |
| rooms-superior.html | header | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| rooms-superior.html | - | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| rooms-superior.html | room-gallery | غرفة مشرقة بنوافذ واسعة وأريكة | 1464x823 | assets/img/room-a.webp | ملف مرفق |
| rooms-superior.html | room-gallery | سرير كبير وإضاءة دافئة | 1464x823 | assets/img/room-b.webp | ملف مرفق |
| rooms-superior.html | room-gallery | جلسة واسعة | 1464x823 | assets/img/lounge.webp | ملف مرفق |
| rooms-superior.html | similar-rooms | غرفة واسعة بجلسة | 1464x823 | assets/img/lounge.webp | ملف مرفق |
| rooms-superior.html | similar-rooms | صالة وغرفة نوم منفصلة | 1464x823 | assets/img/lounge.webp | ملف مرفق |
| rooms-superior.html | footer | WA Hotels | 72x67 | assets/img/logo-light.webp | ملف مرفق |
| rooms-superior.html | - | - | 1464x823 | assets/img/room-a.webp | ملف مرفق |
| rooms-wa-club.html | header | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| rooms-wa-club.html | - | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| rooms-wa-club.html | room-gallery | غرفة مشرقة بنوافذ واسعة وأريكة | 1464x823 | assets/img/room-b.webp | ملف مرفق |
| rooms-wa-club.html | room-gallery | سرير كبير وإضاءة دافئة | 1464x823 | assets/img/room-b.webp | ملف مرفق |
| rooms-wa-club.html | room-gallery | جلسة واسعة | 1464x823 | assets/img/lounge.webp | ملف مرفق |
| rooms-wa-club.html | similar-rooms | جناح بصالة جلوس منفصلة | 1464x823 | assets/img/lobby.webp | ملف مرفق |
| rooms-wa-club.html | similar-rooms | جناح بصالة وغرفة نوم منفصلة | 1464x823 | assets/img/room-b.webp | ملف مرفق |
| rooms-wa-club.html | footer | WA Hotels | 72x67 | assets/img/logo-light.webp | ملف مرفق |
| rooms-wa-club.html | - | - | 1464x823 | assets/img/room-a.webp | ملف مرفق |
| rooms-wa-suite.html | header | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| rooms-wa-suite.html | - | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| rooms-wa-suite.html | room-gallery | غرفة مشرقة بنوافذ واسعة وأريكة | 1464x823 | assets/img/room-b.webp | ملف مرفق |
| rooms-wa-suite.html | room-gallery | سرير كبير وإضاءة دافئة | 1464x823 | assets/img/room-b.webp | ملف مرفق |
| rooms-wa-suite.html | room-gallery | جلسة واسعة | 1464x823 | assets/img/lounge.webp | ملف مرفق |
| rooms-wa-suite.html | similar-rooms | جناح بصالة جلوس منفصلة | 1464x823 | assets/img/lobby.webp | ملف مرفق |
| rooms-wa-suite.html | similar-rooms | جناح واسع بجلسة | 1464x823 | assets/img/room-b.webp | ملف مرفق |
| rooms-wa-suite.html | footer | WA Hotels | 72x67 | assets/img/logo-light.webp | ملف مرفق |
| rooms-wa-suite.html | - | - | 1464x823 | assets/img/room-a.webp | ملف مرفق |
| rooms.html | header | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| rooms.html | - | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| rooms.html | page-hero | غرفة مشرقة بنوافذ واسعة | 1464x823 | assets/img/room-a.webp | ملف مرفق |
| rooms.html | final-cta | - | 1464x823 | assets/img/rooftop.webp | ملف مرفق |
| rooms.html | footer | WA Hotels | 72x67 | assets/img/logo-light.webp | ملف مرفق |
| rooms.html | - | - | 1464x823 | assets/img/room-a.webp | ملف مرفق |
| spa-fitness.html | header | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| spa-fitness.html | - | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| spa-fitness.html | page-hero | منطقة السبا بإضاءة دافئة | 1464x823 | assets/img/spa.webp | ملف مرفق |
| spa-fitness.html | split | مسبح داخلي بإطلالة | 1464x823 | assets/img/pool.webp | ملف مرفق |
| spa-fitness.html | explore | - | 1464x823 | assets/img/room-a.webp | ملف مرفق |
| spa-fitness.html | explore | - | 1464x823 | assets/img/rooftop.webp | ملف مرفق |
| spa-fitness.html | explore | - | 1464x823 | assets/img/room-b.webp | ملف مرفق |
| spa-fitness.html | footer | WA Hotels | 72x67 | assets/img/logo-light.webp | ملف مرفق |
| spa-fitness.html | - | - | 1464x823 | assets/img/room-a.webp | ملف مرفق |
| thank-you.html | header | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| thank-you.html | - | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| thank-you.html | footer | WA Hotels | 72x67 | assets/img/logo-light.webp | ملف مرفق |
| thank-you.html | - | - | 1464x823 | assets/img/room-a.webp | ملف مرفق |
| umrah-stay.html | header | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| umrah-stay.html | - | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| umrah-stay.html | page-hero | واجهة جدة البحرية | 1464x823 | assets/img/jeddah.webp | ملف مرفق |
| umrah-stay.html | final-cta | - | 1464x823 | assets/img/rooftop.webp | ملف مرفق |
| umrah-stay.html | footer | WA Hotels | 72x67 | assets/img/logo-light.webp | ملف مرفق |
| umrah-stay.html | - | - | 1464x823 | assets/img/room-a.webp | ملف مرفق |
| weddings.html | header | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| weddings.html | - | WA Hotels | 54x50 | assets/img/logo.webp | ملف مرفق |
| weddings.html | page-hero | القاعة الكبرى فاضية ومتجهزة | 1464x823 | assets/img/ballroom.webp | ملف مرفق |
| weddings.html | halls | قاعة الزفاف الكبرى | 1464x823 | assets/img/ballroom.webp | ملف مرفق |
| weddings.html | halls | القاعة الكبرى | 1464x823 | assets/img/hall.webp | ملف مرفق |
| weddings.html | split | جناح ليلة الزفاف | 1464x823 | assets/img/room-b.webp | ملف مرفق |
| weddings.html | footer | WA Hotels | 72x67 | assets/img/logo-light.webp | ملف مرفق |
| weddings.html | - | - | 1464x823 | assets/img/room-a.webp | ملف مرفق |


**أولوية الاستبدال وصفحات المصدر:**
<!-- fill:images -->
**كل الصور الحالية مؤقتة** (ماعدا اللوجو والنقشة والشعار من ملف الهوية). الصور الحقيقية لسه مستنيين العميل.

| الصورة | الصفحات | الأولوية |
|---|---|---|
| صور الغرف الـ 8 (3–5 صور لكل غرفة) | rooms، rooms-*.html، الرئيسية | 🔴 لازم |
| واجهة الفندق | about (الهيرو)، الرئيسية | 🔴 لازم |
| القاعات الأربع (فاضية ومتجهزة) | weddings، الرئيسية | 🔴 لازم |
| مطعم سما والسطح (rooftop) | restaurants، الرئيسية، الـ final CTA | 🔴 لازم |
| المسابح والسبا والنادي ونادي الأطفال | spa-fitness، الرئيسية | 🟡 يفضّل |
| قاعات الاجتماعات | meetings | 🟡 يفضّل |
| البوفيه والضيافة الخارجية | outside-catering، restaurants | 🟡 يفضّل |
| رئيس مجلس الإدارة + فريق العمل | about | 🟡 يفضّل (لو مفيش، السكشن يفضل بالـ placeholder أو يتشال) |
| لوجوهات الشركاء وصور الشهادات (HACCP / OSS / Crystal) | weddings، outside-catering، about | 🟡 يفضّل |
| صورة جدة / الكورنيش | الرئيسية (لماذا جدة) | 🟢 ممكن تفضل |

**Image Brief (جلسة تصوير واحدة):**
- **الإضاءة والجو:** دافي، Golden hour للخارج والسطح، وإضاءة الغرف الأصلية (أباجورات وضوء دافي) للداخل. ألوان طبيعية مايلة للذهبي، من غير فلاتر قوية.
- **النسب:** الهيرو والكروت العريضة 16:9 (1464×823 أو أكبر)، كروت الغرف 4:3، وصور الأشخاص 4:5.
- **الزوايا:** الغرف من الركن بعدسة 24mm على ارتفاع الصدر، وخطوط مستقيمة. القاعات من المحور الأوسط بالثريات. المطعم من زاوية بتبين الإطلالة.
- **المطلوب:** سرير مترتب، ستاير مفتوحة على إطلالة المدينة، تفاصيل ذهبية، ناس قليلة ومحتشمة في صور المطعم والقاعات.
- **الممنوع:** فوضى، أسلاك، شاشات منورة بإعلانات، وشوش واضحة من غير إذن، لوجوهات تجارية تانية، أي حاجة مش لايقة بالجمهور السعودي.
- **Prompt مرجعي (لو هتتعمل صور مؤقتة بالذكاء الاصطناعي، وبموافقة العميل):** `Luxury Art Deco hotel room in Jeddah, warm ambient lamp light, black and brushed gold accents, king bed with crisp white linen, floor-to-ceiling window with city view at golden hour, shot from room corner with 24mm lens, straight verticals, editorial interior photography, natural colors, no people, 16:9`
<!-- /fill -->

## 12. المحتوى الناقص (Open Items)



## 12ب. القوايم المتكررة والخانات
| الصفحة | السيكشن | data-repeater | خانات كل عنصر | العدد |
|---|---|---|---|---|
| about.html | facts | facts | number, text | 5 |
| about.html | mission-vision | mv | title, text | 2 |
| about.html | team | team | text, text | 3 |
| about.html | official-data | legal | title, text | 4 |
| accessibility.html | features | features | text | 4 |
| accessibility.html | explore | tiles | image, title, text | 3 |
| booking-policy.html | policies | policies | title, text | 5 |
| booking-request.html | booking-request-form | types | text | 4 |
| gallery.html | gallery | filters | button | 5 |
| gallery.html | gallery | gallery | image | 12 |
| index.html | top | slides | image | 4 |
| index.html | top | copies | title, text | 4 |
| index.html | top | dots | link | 4 |
| index.html | top | arrows | button | 3 |
| index.html | proof | proof-grid | text | 3 |
| index.html | sec | segs | link | 4 |
| index.html | rooms | filters | button | 4 |
| index.html | facilities | fac-row | image, title, text | 6 |
| index.html | facilities | tags | icon, text | 3 |
| index.html | facilities | amen-row | text | 4 |
| index.html | location | dist | text | 5 |
| index.html | sec | rv-grid | text, text, text | 3 |
| index.html | events | halls | icon, text | 3 |
| index.html | events | mtrack | text | 32 |
| index.html | acc | acc-ic | icon | 3 |
| index.html | faq | faq | icon, text | 5 |
| index.html | offers | fchips | icon, text | 3 |
| meetings.html | meeting-halls | halls | title, number, text, text, text | 3 |
| meetings.html | meeting-services | services | title, text | 4 |
| offers-honeymoon.html | page-hero | ol | text | 3 |
| offers-honeymoon.html | honeymoon-packages | packages | title, number, text, text, text, text, text, text, text, text, text, button, button, text | 29 |
| offers-honeymoon.html | honeymoon-packages | includes | text | 8 |
| offers-honeymoon.html | honeymoon-packages | includes | text | 9 |
| offers-honeymoon.html | package-terms | terms | title, text | 1 |
| offers-honeymoon.html | steps | steps | title, text | 3 |
| offers-long-stay.html | offer-details | includes | title, text | 3 |
| offers-long-stay.html | facilities | facilities | title, text, text | 6 |
| offers.html | offers-list | offers | image, title, text, text, text, text, number, button, button, link | 8 |
| offers.html | offers-list | includes | text | 4 |
| offers.html | offers-list | includes | text | 2 |
| outside-catering.html | partners | partners | image, title, number | 16 |
| outside-catering.html | services | services | title, text | 4 |
| outside-catering.html | certificates | certificates | image, title, text | 4 |
| outside-catering.html | gallery | gallery | image | 3 |
| restaurants.html | venue | facts | text | 4 |
| restaurants.html | venue | hours | text | 3 |
| restaurants.html | certificates | certificates | image, title, text | 2 |
| rooms-deluxe.html | room-gallery | gallery | image | 3 |
| rooms-deluxe.html | room-detail | ol | text | 3 |
| rooms-deluxe.html | room-detail | specs | text, text | 4 |
| rooms-deluxe.html | room-detail | amenities | text | 6 |
| rooms-deluxe.html | room-detail | ul | text | 3 |
| rooms-deluxe.html | rate-options | rates | title, text, number, text | 3 |
| rooms-deluxe.html | similar-rooms | rooms | image, title | 2 |
| rooms.html | rooms-list | filters | button | 5 |
| rooms.html | rooms-compare | rooms | link, text, text, text, text, text | 8 |
| spa-fitness.html | hours | hours | text | 5 |
| thank-you.html | thank-you | ty__links | button | 3 |
| umrah-stay.html | features | features | text | 5 |
| weddings.html | halls | halls | image, title, number, text | 4 |
| weddings.html | wedding-packages | packages | title, text, text, button | 3 |
| weddings.html | certificates | certificates | image, title, text | 3 |
| weddings.html | timeline | steps | text | 4 |
| weddings.html | quote-form | radios | text | 3 |
| weddings.html | faq | faq | title, text | 1 |


## 12ج. خريطة الصفحات القديمة (لو إعادة تصميم)
<!-- fill:oldmap -->
الموقع القديم مش متغطي في الملف ده. **قبل الإطلاق:** اعمل 301 من كل لينك قديم للصفحة الجديدة المقابلة (الغرف ← `rooms`، القاعات ← `weddings`، التواصل ← الفوتر/`booking-request`)، وحافظ على الـ Slugs اللي ليها ترافيك من Search Console.
<!-- /fill -->

## 12د. صفحات مش متصممة والموقع محتاجها
<!-- fill:missing_pages -->
- **404:** محتاجة (بنفس الهيدر والفوتر، وزرار للرئيسية وللحجز).
- **الشكر:** موجودة (`thank-you.html`).
- **الخصوصية:** موجودة والنص **ناقص**. **الشروط:** بتوجّه لـ `booking-policy.html`.
- **البحث والمدونة:** مش محتاجينهم (المدونة اتشالت).
- **النسخة الإنجليزية `en/`:** لسه.
<!-- /fill -->

## 13. اللي المطوّر لازم ينفذه
<!-- fill:todo_dev -->
1. **الفورمز** (طلب حجز + 3 فورمز عرض سعر): إرسال لإيميل الاستقبال (**ناقص**) + إيميل تلقائي للضيف من `emails/`، وhoneypot `br-website`، وتحويل لـ `thank-you.html?type=…&ref=…`.
2. **CMS:** Custom Post Types للغرف (مصدر الكروت والفلاتر والمقارنة)، والعروض، والقاعات، والأسئلة الشائعة، والتقييمات، والشركاء. كل القوايم المتكررة عليها `data-repeater` و`data-field`.
3. **Swiftbook:** الإعدادات في `BK` جوه `main.js`؛ `maxAdults` و`maxChildren` و`longStayNights` = null لحد ما العميل يبعت.
4. **تعدد اللغات:** Polylang، والعربي هو الأساسي.
5. **التتبع:** كل `data-event` (القائمة في القسم 9) يتبعت لـ GA4/GTM، ومنها `booking_search` و`booking_request_submit`.
6. **الخطوط:** GE SS Two وAvenir متركبين خلاص. المطلوب: العميل يشتري رخصة الويب قبل الإطلاق، وفي Elementor تتضاف `WA Sans` كـ Custom Font من نفس ملفات woff2.
7. **كل `.pending` و`.await`:** («بانتظار توفير المعلومة من العميل») يتملي من العميل أو يتشال قبل الإطلاق.
8. **الرسايل `.notice`:** Switcher في Elementor يتحكم في `data-visible` (شوف `DEV_CHANGES.md`).
9. **The Seasons:** خط اسم اللوجو بالإنجليزي (`--font-logo`)، والملف Demo: محتاج رخصة.
<!-- /fill -->

## 14. ملاحظات Accessibility والمتصفحات
<!-- fill:a11y -->
- كل الصفحات عدّت `check.py` (4 مقاسات + LTR) ماعدا:
  - **لينك `en/`:** مكسور لحد ما النسخة الإنجليزية تتبني.
  - **تباين كلمات عنوان الهيرو في الرئيسية:** قراءة غلط وقت الإنترو (الأرقام بتتغير كل تشغيل). بعد الإنترو النص على overlay غامق وبيعدّي AA.
  - **لينك TripAdvisor `#`:** مستني اللينك والتقييم من العميل.
- الأيقونات الاتجاهية عليها `icon--directional` وبتنعكس في LTR.
- الفوتر بيستخدم `:has()` عشان يخفي كارت «جاهز لإقامتك» في الصفحات اللي فيها سكشن الحجز الأخير (`.final`)؛ المتصفحات القديمة هتعرض الاتنين بس، ومفيش حاجة هتبوظ.
- Touch targets 44px، وفيه focus ظاهر، و`prefers-reduced-motion` متغطي.
<!-- /fill -->
