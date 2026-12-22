/* =========================================================
   DR3 — single config (spec §6.4). The UI reads ONLY from here.
   null  = real value not supplied yet → UI shows the sample (S) with a dev outline.
   In WordPress: output this object with wp_localize_script / wp_add_inline_script.
   ========================================================= */
window.DR3_CONFIG = {
  /* sample values shown while a real value is null */
  _samples: {
    yearsExperience: 15, warrantyYears: 10, deliveryDays: '3–5', replyTime: '30 دقيقة في مواعيد العمل',
    addrOct: '6 أكتوبر – الحي الثالث – مجاورة 8 – شارع 43 – عمارة 1761',
    addrBasatin: 'البساتين – شارع 306 – ناصية فرغلي',
    hours: 'السبت – الخميس 9 ص – 6 م', crNumber: '000000',
    colorClaim: 'طبقة ASA بتحمي اللون من شمس مصر',
    faqInspection: 'إجابة سياسة المعاينة (مجانية ولا بفلوس، والمحافظات المتاحة)',
    faqWarranty: 'ملخص وثيقة الضمان',
    layerAsa: 'بتحمي اللون من البهتان من الشمس', layerCore: 'بتدي اللوح الصلابة',
    layerReinf: 'بتزود مقاومة الصدمات', layerInner: 'سطح ناعم من تحت ومقاوم للرطوبة',
    audioLocation: 'المكان',
    projectsCount: 1200, foundedYear: 2010, taxId: '000-000-000', callbackTime: 'ساعتين',
    projectTitle: 'اسم المشروع', projectDate: 'الشهر والسنة', projectStory: 'وصف المشروع: العميل كان محتاج إيه، وركّبنا إيه، وإزاي خلصنا.',
    otherServices: ['أسوار خرسانية جاهزة', 'تشطيب واجهات'],
    faqShowroom: 'إجابة: هل في معرض في البساتين تقدر تشوف فيه الألواح؟',
    exportRows: { countries: '[الدول اللي بنصدّر لها]', moq: '[الحد الأدنى]', incoterms: '[FOB / CIF]', payment: '[طرق الدفع]', leadTime: '[مدة التجهيز]' },
    certificate: { name: '[اسم الاختبار]', issuer: '[الجهة]', product: '[المنتج]', date: '[التاريخ]', number: '[الرقم]' }
  },

  company: {
    yearsExperience: null,                 /* OPEN: الموقع الحالي بيقول أكثر من 15 */
    crNumber: null,
    phoneDisplay: '0100 202 0182', phoneTel: '+201002020182',
    whatsapp: { retail: '201002020182', b2b: '201002020182', export: '201002020182' },
    hours: null,
    branches: [
      /* OPEN ADDR_OCT: the current site has 2 different addresses for 6 October — one correct value, matching Google Business Profile.
         mapImage = static map picture (click opens mapUrl). whatsapp = branch number (null → retail). */
      { key: 'oct', name: 'فرع 6 أكتوبر', role: 'الإدارة والمخزن', address: null, map: null, mapImage: null, mapUrl: null, whatsapp: null },
      { key: 'basatin', name: 'فرع البساتين', role: 'الفرع التجاري', address: null, map: null, mapImage: null, mapUrl: null, whatsapp: null }
    ],
    social: [],                            /* [{name:'Facebook', url:''}] */
    replyTime: null, callbackTime: null, b2bQuoteTime: null, deliveryDays: null,
    catalogPdf: 'https://dr3-altamayoz.com/wp-content/uploads/2026/01/%D9%83%D8%AA%D8%A7%D9%84%D9%88%D8%AC-%D8%B4%D8%B1%D9%83%D8%A9-%D8%AF%D8%B1%D8%B9-%D8%A7%D9%84%D8%AA%D9%85%D9%8A%D8%B2-%D9%84%D9%84%D9%85%D9%82%D8%A7%D9%88%D9%84%D8%A7%D8%AA-%D9%88%D8%A7%D9%84%D8%AA%D9%88%D8%B1%D9%8A%D8%AF%D8%A7%D8%AA.pdf'
  },

  /* ===== v1.2 — عن الشركة / الاختبارات / التصدير. null or empty → the item hides (demo shows a flagged sample while showDemoMedia is true) ===== */
  about: {
    legalName: 'درع التميز للمقاولات والتوريدات', taxId: null, foundedYear: null,
    story: [],                       /* OPEN COMPANY_STORY: 3 short paragraphs [البداية، ليه الأسقف، النهارده] */
    projectsCount: null,             /* OPEN PROJECTS_COUNT */
    otherServices: [],               /* OPEN: owner decision — e.g. ['أسوار خرسانية جاهزة', 'تشطيب واجهات'] */
    heroImage: '', storyImage: '',   /* real photos only — no stock */
    gallery: [],                     /* [{src:'', caption:'ألواح قرميد تركي متخزنة في مخزن 6 أكتوبر'}] max 6 */
    freeConsultation: null,          /* OPEN: still free? */
    showroomFaq: ''                  /* OPEN FAQ_SHOWROOM */
  },
  tests: {
    videos: { impact: { url: '', poster: '', note: '' }, fire: { url: '', poster: '', note: '' } },
    certificates: []                 /* [{name, issuer, product, date, number, pdf}] — never write a name that is not here */
  },
  export: { countries: [], moq: null, incoterms: '', payment: '', leadTime: '', image: '' },

  warranty: { years: null },
  claims: { colorClaim: null },            /* OPEN: لو مفيش ASA → null وخانة "ألوان ثابتة" تختفي (set hideColorTile: true) */
  hideColorTile: false,
  faq: { inspection: null, warranty: null },
  layers: { asa: null, core: null, reinf: null, inner: null },

  pricing: {
    updated: '2026-12-19', freeShipMin: 100000, rangePct: 7, wastePct: 5, hipExtraPct: 10, quoteValidDays: 7,
    addons: { installPerM2: null, framePerM2: null, clearPerSheet: null },
    addonsSample: { installPerM2: 85, framePerM2: 450, clearPerSheet: 950 },
    accessories: { cap: null, sideCap: null, fixing: null }, accessoriesSample: { cap: 180, sideCap: 140, fixing: 6 },
    maxDim: 60, maxArea: 5000, defaultOverhangCm: 30
  },

  /* shipping per governorate (27). costSample/days are SAMPLES until the company supplies the table */
  shipping: [
    { gov: 'القاهرة', cost: null, costSample: 1500, days: '1–2' },
    { gov: 'الجيزة', cost: null, costSample: 1500, days: '1–2' },
    { gov: 'القليوبية', cost: null, costSample: 1800, days: '1–2' },
    { gov: 'الإسكندرية', cost: null, costSample: 3200, days: '2–3' },
    { gov: 'البحيرة', cost: null, costSample: 3000, days: '2–3' },
    { gov: 'الدقهلية', cost: null, costSample: 2800, days: '2–3' },
    { gov: 'الشرقية', cost: null, costSample: 2400, days: '2–3' },
    { gov: 'الغربية', cost: null, costSample: 2700, days: '2–3' },
    { gov: 'المنوفية', cost: null, costSample: 2500, days: '2–3' },
    { gov: 'كفر الشيخ', cost: null, costSample: 3000, days: '2–3' },
    { gov: 'دمياط', cost: null, costSample: 3200, days: '2–3' },
    { gov: 'بورسعيد', cost: null, costSample: 3200, days: '2–3' },
    { gov: 'الإسماعيلية', cost: null, costSample: 2800, days: '2–3' },
    { gov: 'السويس', cost: null, costSample: 2700, days: '2–3' },
    { gov: 'الفيوم', cost: null, costSample: 2400, days: '2–3' },
    { gov: 'بني سويف', cost: null, costSample: 2600, days: '2–3' },
    { gov: 'المنيا', cost: null, costSample: 3400, days: '3–4' },
    { gov: 'أسيوط', cost: null, costSample: 4200, days: '3–4' },
    { gov: 'سوهاج', cost: null, costSample: 4800, days: '3–5' },
    { gov: 'قنا', cost: null, costSample: 5200, days: '3–5' },
    { gov: 'الأقصر', cost: null, costSample: 5600, days: '3–5' },
    { gov: 'أسوان', cost: null, costSample: 6200, days: '4–5' },
    { gov: 'البحر الأحمر', cost: null, costSample: 5800, days: '4–5' },
    { gov: 'الوادي الجديد', cost: null, costSample: 6500, days: '4–6' },
    { gov: 'مطروح', cost: null, costSample: 5200, days: '3–5' },
    { gov: 'شمال سيناء', cost: null, costSample: 5400, days: '4–5' },
    { gov: 'جنوب سيناء', cost: null, costSample: 5800, days: '4–5' }
  ],

  /* products: only the fields the homepage needs are filled here; calculator constants come in calculator build */
  products: [
    { slug: 'upvc-eg', type: 'sheet', origin: 'eg', name: 'بديل صاج مصري', layers: 2, warrantyYears: null, priceUnit: 'متر طولي', priceFrom: null, priceFromSample: 220, thicknesses: [2, 2.5, 3], availableLengths: [6], bestFor: 'الميزانية المحدودة والمخازن', weightPerThickness: { '2': null, '2.5': null, '3': null }, colors: [{ n: 'طوبي', c: '#B5532A' }, { n: 'أزرق', c: '#2F5D8A' }, { n: 'رمادي', c: '#8A9099' }, { n: 'بيج', c: '#D8C7A6' }, { n: 'أخضر', c: '#3F6B4A' }, { n: 'أبيض', c: '#F1F0EB' }], colorsSample: true, calc: { sample: true, totalWidth: 1.08, effectiveWidth: 1.0, overlap: 0.15, customLength: { allowed: true, min: 1, max: 11.8 }, capEffectiveLength: 1.8, fixingsPerSheet: 8, pricePerMeter: { '2': 220, '2.5': 250, '3': 290 } } },
    { slug: 'upvc-tr', type: 'sheet', origin: 'tr', name: 'بديل صاج تركي', layers: 4, warrantyYears: null, priceUnit: 'متر طولي', priceFrom: null, priceFromSample: 260, thicknesses: [2, 2.5, 3], availableLengths: [6], bestFor: 'البيوت والفلل', weightPerThickness: { '2': null, '2.5': null, '3': null }, colors: [{ n: 'طوبي', c: '#B5532A' }, { n: 'أزرق', c: '#2F5D8A' }, { n: 'رمادي', c: '#8A9099' }, { n: 'بيج', c: '#D8C7A6' }, { n: 'أخضر', c: '#3F6B4A' }, { n: 'أبيض', c: '#F1F0EB' }], colorsSample: true, calc: { sample: true, totalWidth: 1.08, effectiveWidth: 1.0, overlap: 0.15, customLength: { allowed: true, min: 1, max: 11.8 }, capEffectiveLength: 1.8, fixingsPerSheet: 8, pricePerMeter: { '2': 260, '2.5': 295, '3': 340 } } },
    { slug: 'upvc-kr', type: 'sheet', origin: 'kr', name: 'بديل صاج كوري', layers: 4, warrantyYears: null, priceUnit: 'متر طولي', priceFrom: null, priceFromSample: 245, thicknesses: [2, 2.5, 3], availableLengths: [6], bestFor: 'المصانع والأماكن اللي عليها شمس قوية', weightPerThickness: { '2': null, '2.5': null, '3': null }, colors: [{ n: 'طوبي', c: '#B5532A' }, { n: 'أزرق', c: '#2F5D8A' }, { n: 'رمادي', c: '#8A9099' }, { n: 'بيج', c: '#D8C7A6' }, { n: 'أخضر', c: '#3F6B4A' }, { n: 'أبيض', c: '#F1F0EB' }], colorsSample: true, calc: { sample: true, totalWidth: 1.08, effectiveWidth: 1.0, overlap: 0.15, customLength: { allowed: true, min: 1, max: 11.8 }, capEffectiveLength: 1.8, fixingsPerSheet: 8, pricePerMeter: { '2': 245, '2.5': 280, '3': 320 } } },
    { slug: 'tile-eg', type: 'tile', origin: 'eg', name: 'قرميد مصري', layers: 2, warrantyYears: null, priceUnit: 'لوح', priceFrom: null, priceFromSample: 1150, thicknesses: [2, 2.5, 3], availableLengths: [5.5, 5.93], bestFor: 'الميزانية المحدودة والمخازن', weightPerThickness: { '2': null, '2.5': null, '3': null }, colors: [{ n: 'طوبي', c: '#B5532A' }, { n: 'أزرق', c: '#2F5D8A' }, { n: 'رمادي', c: '#8A9099' }, { n: 'بيج', c: '#D8C7A6' }, { n: 'أخضر', c: '#3F6B4A' }, { n: 'أبيض', c: '#F1F0EB' }], colorsSample: true, calc: { sample: true, totalWidth: 1.05, effectiveWidth: 0.96, overlap: 0.2, customLength: { allowed: false }, capEffectiveLength: 1.8, fixingsPerSheet: 10, pricePerSheet: { '2|5.5': 1150, '2|5.93': 1240, '2.5|5.5': 1290, '2.5|5.93': 1390, '3|5.5': 1430, '3|5.93': 1540 } } },
    { slug: 'tile-tr', type: 'tile', origin: 'tr', name: 'قرميد تركي', layers: 3, warrantyYears: null, priceUnit: 'لوح', priceFrom: null, priceFromSample: 1350, thicknesses: [2, 2.5, 3], availableLengths: [5.5, 5.93], bestFor: 'البيوت والفلل', weightPerThickness: { '2': null, '2.5': null, '3': null }, colors: [{ n: 'طوبي', c: '#B5532A' }, { n: 'أزرق', c: '#2F5D8A' }, { n: 'رمادي', c: '#8A9099' }, { n: 'بيج', c: '#D8C7A6' }, { n: 'أخضر', c: '#3F6B4A' }, { n: 'أبيض', c: '#F1F0EB' }], colorsSample: true, calc: { sample: true, totalWidth: 1.05, effectiveWidth: 0.96, overlap: 0.2, customLength: { allowed: false }, capEffectiveLength: 1.8, fixingsPerSheet: 10, pricePerSheet: { '2|5.5': 1350, '2|5.93': 1455, '2.5|5.5': 1500, '2.5|5.93': 1615, '3|5.5': 1660, '3|5.93': 1790 } } },
    { slug: 'clear', type: 'clear', origin: null, name: 'صاج أيكون شفاف', layers: null, warrantyYears: null, priceUnit: 'لوح', priceFrom: null, priceFromSample: null, thicknesses: [], availableLengths: [], bestFor: '', tab: 'sheet' },
    { slug: 'tile-kr', type: 'tile', origin: 'kr', name: 'قرميد كوري', layers: 4, warrantyYears: null, priceUnit: 'لوح', priceFrom: null, priceFromSample: 1300, thicknesses: [2, 2.5, 3], availableLengths: [5.5, 5.93], bestFor: 'المصانع والأماكن اللي عليها شمس قوية', weightPerThickness: { '2': null, '2.5': null, '3': null }, colors: [{ n: 'طوبي', c: '#B5532A' }, { n: 'أزرق', c: '#2F5D8A' }, { n: 'رمادي', c: '#8A9099' }, { n: 'بيج', c: '#D8C7A6' }, { n: 'أخضر', c: '#3F6B4A' }, { n: 'أبيض', c: '#F1F0EB' }], colorsSample: true, calc: { sample: true, totalWidth: 1.05, effectiveWidth: 0.96, overlap: 0.2, customLength: { allowed: false }, capEffectiveLength: 1.8, fixingsPerSheet: 10, pricePerSheet: { '2|5.5': 1300, '2|5.93': 1400, '2.5|5.5': 1445, '2.5|5.93': 1560, '3|5.5': 1600, '3|5.93': 1725 } } },
    { slug: 'tile-accessories', type: 'accessory', origin: null, name: 'إكسسوارات القرميد', layers: null, warrantyYears: null, priceUnit: 'قطعة', priceFrom: null, priceFromSample: null, thicknesses: [], availableLengths: [], bestFor: '', tab: 'tile' }
  ],
  productImg: {
    sheet: 'https://dr3-altamayoz.com/wp-content/uploads/2025/12/%D9%85%D9%86%D8%AA%D8%AC%D8%A7%D8%AA-%D8%A7%D9%84%D9%88%D8%A7%D8%AD-%D8%A8%D8%AF%D9%8A%D9%84-%D8%A7%D9%84%D8%B5%D8%A7%D8%AC-UPVC-%D8%A7%D9%84%D9%84%D9%88%D9%86-%D8%A7%D9%84%D8%B1%D9%85%D8%A7%D8%AF%D9%8A-430x491.webp',
    tile: 'https://dr3-altamayoz.com/wp-content/uploads/2025/12/%D9%85%D9%86%D8%AA%D8%AC%D8%A7%D8%AA-%D8%A7%D9%84%D9%88%D8%A7%D8%AD-%D8%A7%D9%84%D9%82%D8%B1%D9%85%D9%8A%D8%AF-%D8%A7%D9%84%D8%A8%D9%84%D8%A7%D8%B3%D8%AA%D9%8A%D9%83-%D8%A7%D9%84%D9%84%D9%88%D9%86-%D8%A7%D9%84%D8%B7%D9%88%D8%A8%D9%8A-430x491.webp',
    clear: null, accessory: null
  },

  /* [HIDE-IF-EMPTY] media. Set `demo:false` items only when real. Empty array → section is not rendered. */
  media: {
    audio: { metal: null, upvc: null, location: null, demoSynth: true },   /* demoSynth: WebAudio stand-in until real files */
    heatTest: null,
    reels: [
      { poster: 'https://images.pexels.com/photos/37704240/pexels-photo-37704240.jpeg?auto=compress&cs=tinysrgb&w=1200', stock: true, video: null, type: null, gov: null, demo: true },
      { poster: 'https://images.pexels.com/photos/31763537/pexels-photo-31763537.jpeg?auto=compress&cs=tinysrgb&w=1200', stock: true, video: null, type: null, gov: null, demo: true },
      { poster: 'https://images.pexels.com/photos/37623622/pexels-photo-37623622.jpeg?auto=compress&cs=tinysrgb&w=1200', stock: true, video: null, type: null, gov: null, demo: true },
      { poster: 'https://images.pexels.com/photos/32050401/pexels-photo-32050401.jpeg?auto=compress&cs=tinysrgb&w=1200', stock: true, video: null, type: null, gov: null, demo: true }
    ],
    /* projects: cat = homes | factories | farms | pergolas.
       Modal + single page (template-project.html?p=index) fields:
       title (PROJECT_TITLE), date ('YYYY-MM'), gov, area, product, productSlug (calculator preset), thickness, color, days (PROJECT_DAYS),
       story: [] (paragraphs — what the client needed, what we installed), gallery: [] (extra photos). null/empty → hidden on the live site. */
    projects: [
      { cat: 'homes', img: 'https://dr3-altamayoz.com/wp-content/uploads/2025/12/%D8%B3%D8%A7%D8%A8%D9%82%D8%A9-%D8%A7%D8%B9%D9%85%D8%A7%D9%84-%D8%A7%D9%84%D9%82%D8%B1%D9%85%D9%8A%D8%AF-%D8%A7%D9%84%D8%A8%D9%84%D8%A7%D8%B3%D8%AA%D9%8A%D9%83.webp', gov: null, area: null, product: 'قرميد بلاستيك', productSlug: 'tile-tr', thickness: null, color: null, days: null, title: null, date: null, story: [], gallery: [], demo: true },
      { cat: 'factories', img: 'https://dr3-altamayoz.com/wp-content/uploads/2025/12/%D8%B3%D8%A7%D8%A8%D9%82%D8%A9-%D8%A7%D8%B9%D9%85%D8%A7%D9%84-%D8%A8%D8%AF%D9%8A%D9%84-%D8%A7%D9%84%D8%B5%D8%A7%D8%AC.webp', gov: null, area: null, product: 'بديل صاج UPVC', productSlug: 'upvc-kr', thickness: null, color: null, days: null, title: null, date: null, story: [], gallery: [], demo: true },
      { cat: 'pergolas', img: 'https://images.pexels.com/photos/28720913/pexels-photo-28720913.jpeg?auto=compress&cs=tinysrgb&w=1200', stock: true, gov: null, area: null, product: 'قرميد بلاستيك', productSlug: 'tile-eg', thickness: null, color: null, days: null, title: null, date: null, story: [], gallery: [], demo: true },
      { cat: 'farms', img: 'https://images.pexels.com/photos/18275847/pexels-photo-18275847.jpeg?auto=compress&cs=tinysrgb&w=1200', stock: true, gov: null, area: null, product: 'بديل صاج UPVC', productSlug: 'upvc-eg', thickness: null, color: null, days: null, title: null, date: null, story: [], gallery: [], demo: true },
      { cat: 'homes', img: 'https://images.pexels.com/photos/31763541/pexels-photo-31763541.jpeg?auto=compress&cs=tinysrgb&w=1200', stock: true, gov: null, area: null, product: 'قرميد بلاستيك', productSlug: 'tile-kr', thickness: null, color: null, days: null, title: null, date: null, story: [], gallery: [], demo: true },
      { cat: 'factories', img: 'https://images.pexels.com/photos/38340835/pexels-photo-38340835.jpeg?auto=compress&cs=tinysrgb&w=1200', stock: true, gov: null, area: null, product: 'بديل صاج UPVC', productSlug: 'upvc-tr', thickness: null, color: null, days: null, title: null, date: null, story: [], gallery: [], demo: true }
    ],
    /* W2 empty state: the photos on the current projects page (6). Two URLs are known; add the other four from the live page. */
    legacyProjectImages: [
      'https://dr3-altamayoz.com/wp-content/uploads/2025/12/%D8%B3%D8%A7%D8%A8%D9%82%D8%A9-%D8%A7%D8%B9%D9%85%D8%A7%D9%84-%D8%A7%D9%84%D9%82%D8%B1%D9%85%D9%8A%D8%AF-%D8%A7%D9%84%D8%A8%D9%84%D8%A7%D8%B3%D8%AA%D9%8A%D9%83.webp',
      'https://dr3-altamayoz.com/wp-content/uploads/2025/12/%D8%B3%D8%A7%D8%A8%D9%82%D8%A9-%D8%A7%D8%B9%D9%85%D8%A7%D9%84-%D8%A8%D8%AF%D9%8A%D9%84-%D8%A7%D9%84%D8%B5%D8%A7%D8%AC.webp'
    ],
    /* real testimonials from the current homepage (verbatim). Four more exist there but were read truncated — add them verbatim. */
    testimonials: [
      { text: 'ألواح بديل الصاج أفضل بكتير من الصاج العادي، مفيش حرارة ولا صوت، والتنفيذ كان احترافي.', name: 'م. كريم السيد', gov: 'العاشر من رمضان', projectType: 'ألواح بديل الصاج' },
      { text: 'لاحظنا فرق كبير في درجة الحرارة جوه المخزن، خامة ممتازة ومش بتتأثر بالشمس.', name: 'أ/ علاء منصور', gov: null, projectType: 'مخزن مواد غذائية' },
      { text: 'الألواح ساعدتنا نحافظ على درجة حرارة ثابتة، وجودتها ممتازة وشغل الشركة منظم.', name: 'أ/ حسين عبد التواب', gov: null, projectType: 'مزرعة دواجن' },
      { text: 'التزام في المواعيد، خامات قوية، وتنفيذ على أعلى مستوى، تجربة ناجحة بكل المقاييس.', name: 'م. شريف عادل', gov: null, projectType: 'جمالون صناعي' }
    ],
    certificateImg: null,
    sheetsCategoryImg: 'https://dr3-altamayoz.com/wp-content/uploads/2025/12/%D9%85%D9%86%D8%AA%D8%AC%D8%A7%D8%AA-%D8%A7%D9%84%D9%88%D8%A7%D8%AD-%D8%A8%D8%AF%D9%8A%D9%84-%D8%A7%D9%84%D8%B5%D8%A7%D8%AC-UPVC%D8%A8%D8%AC%D9%85%D9%8A%D8%B9-%D8%A7%D9%84%D9%88%D8%A7%D9%86%D8%A9-430x491.webp',
    tilesCategoryImg: 'https://dr3-altamayoz.com/wp-content/uploads/2025/12/%D8%A7%D9%84%D9%88%D8%A7%D9%86-%D9%85%D9%86%D8%AA%D8%AC%D8%A7%D8%AA-%D8%A7%D9%84%D9%88%D8%A7%D8%AD-%D8%A7%D9%84%D9%82%D8%B1%D9%85%D9%8A%D8%AF-%D8%A7%D9%84%D8%A8%D9%84%D8%A7%D8%B3%D8%AA%D9%8A%D9%83-430x491.webp'
  },


  /* temporary internet images (Pexels) — every one is captioned "من الإنترنت" in the UI. Replace with real project photos. */
  stock: {
    hero:    { src: 'https://images.pexels.com/photos/17113695/pexels-photo-17113695.jpeg?auto=compress&cs=tinysrgb&w=1600', page: 'https://www.pexels.com/photo/17113695/', alt: 'أسطح مخازن ومباني صناعية مغطاة بألواح معرجة وسط الأشجار' },
    sheets:  { src: 'https://images.pexels.com/photos/19408308/pexels-photo-19408308.jpeg?auto=compress&cs=tinysrgb&w=1600', page: 'https://www.pexels.com/photo/19408308/', alt: 'سقف جمالون صناعي مقوّس من ألواح معرجة' },
    tiles:   { src: 'https://images.pexels.com/photos/925684/pexels-photo-925684.jpeg?auto=compress&cs=tinysrgb&w=1600', page: 'https://www.pexels.com/photo/925684/', alt: 'أسطح قرميد بلون طوبي تحت سما زرقا' },
    rain:    { src: 'https://images.pexels.com/photos/9586506/pexels-photo-9586506.jpeg?auto=compress&cs=tinysrgb&w=1600', page: 'https://www.pexels.com/photo/9586506/', alt: 'مية المطر نازلة من على سقف معرج' },
    install: { src: 'https://images.pexels.com/photos/37704240/pexels-photo-37704240.jpeg?auto=compress&cs=tinysrgb&w=1600', page: 'https://www.pexels.com/photo/37704240/', alt: 'فنيين بيركبوا ألواح سقف' },
    cmpSheet: { src: 'https://images.pexels.com/photos/18289258/pexels-photo-18289258.jpeg?auto=compress&cs=tinysrgb&w=1200', page: 'https://www.pexels.com/photo/18289258/', alt: 'مخزن بسقف ألواح معرجة تحت سما زرقا' },
    cmpTile: { src: 'https://images.pexels.com/photos/19603110/pexels-photo-19603110.jpeg?auto=compress&cs=tinysrgb&w=1200', page: 'https://www.pexels.com/photo/19603110/', alt: 'سقف قرميد بلون طوبي في الشمس' },
    export:  { src: 'https://images.pexels.com/photos/4483610/pexels-photo-4483610.jpeg?auto=compress&cs=tinysrgb&w=1600', page: 'https://www.pexels.com/photo/4483610/', alt: 'مخزن فيه بضاعة متغلفة على بالتات وجاهزة للشحن' },
    cta:     { src: 'https://images.pexels.com/photos/12319412/pexels-photo-12319412.jpeg?auto=compress&cs=tinysrgb&w=1600', page: 'https://www.pexels.com/photo/12319412/', alt: 'سقف ألواح معرجة في يوم ممطر' }
  },

  /* latest posts from the current site (titles verbatim, dates from post meta). WordPress: replace with WP_Query (3 latest). */
  /* posts: the 17 posts on the current site (title verbatim, date, WP category). In WordPress this is the posts query. */
  posts: [
    { title: 'كيفية حساب كمية بديل الصاج وعدد ألواح UPVC للسقف', date: '2026-08-10', cat: 'ألواح بديل الصاج', img: 'https://dr3-altamayoz.com/wp-content/uploads/2026/08/%D9%85%D9%86-%D9%81%D9%88%D9%82.webp', url: 'https://dr3-altamayoz.com/%D8%AD%D8%B3%D8%A7%D8%A8-%D9%83%D9%85%D9%8A%D8%A9-%D8%A8%D8%AF%D9%8A%D9%84-%D8%A7%D9%84%D8%B5%D8%A7%D8%AC/' },
    { title: 'بديل الصاج للهناجر والمصانع UPVC: الأنواع والمقاسات وكيف تختار المناسب', date: '2026-08-08', cat: 'ألواح بديل الصاج', img: 'https://dr3-altamayoz.com/wp-content/uploads/2026/08/12.webp', url: 'https://dr3-altamayoz.com/%D8%A8%D8%AF%D9%8A%D9%84-%D8%A7%D9%84%D8%B5%D8%A7%D8%AC-%D9%84%D9%84%D9%87%D9%86%D8%A7%D8%AC%D8%B1-%D9%88%D8%A7%D9%84%D9%85%D8%B5%D8%A7%D9%86%D8%B9/' },
    { title: 'ألواح فايبر بديل الصاج للأسقف: الأنواع والأسعار والمقاسات وكيف تختار الأنسب', date: '2026-08-01', cat: 'تصدير ألواح بديل الصاج', img: 'https://dr3-altamayoz.com/wp-content/uploads/2026/08/24.webp', url: 'https://dr3-altamayoz.com/%D8%A3%D9%84%D9%88%D8%A7%D8%AD-%D9%81%D8%A7%D9%8A%D8%A8%D8%B1-%D8%A8%D8%AF%D9%8A%D9%84-%D8%A7%D9%84%D8%B5%D8%A7%D8%AC/' },
    { title: 'مقاس لوح القرميد البلاستيك | دليلك لاختيار المقاس المناسب للأسقف والجراجات', date: '2026-05-15', cat: 'القرميد البلاستيك', img: 'https://dr3-altamayoz.com/wp-content/uploads/2026/05/93.webp', url: 'https://dr3-altamayoz.com/%D9%85%D9%82%D8%A7%D8%B3-%D9%84%D9%88%D8%AD-%D8%A7%D9%84%D9%82%D8%B1%D9%85%D9%8A%D8%AF-%D8%A7%D9%84%D8%A8%D9%84%D8%A7%D8%B3%D8%AA%D9%8A%D9%83/' },
    { title: 'قرميد السقف البلاستيك بي في سي PVC | أفضل حلول تغطية الأسقف الحديثة | شركة درع التميز للمقاولات والتوريدات | 01002020182', date: '2026-05-15', cat: 'القرميد البلاستيك', img: 'https://dr3-altamayoz.com/wp-content/uploads/2026/05/%D9%85%D8%A7%D8%B1%D8%B3%D9%8A%D9%84%D9%8A%D8%A7.png-3.webp', url: 'https://dr3-altamayoz.com/%D9%82%D8%B1%D9%85%D9%8A%D8%AF-%D8%A7%D9%84%D8%B3%D9%82%D9%81-%D8%A7%D9%84%D8%A8%D9%84%D8%A7%D8%B3%D8%AA%D9%8A%D9%83-%D8%A8%D9%8A-%D9%81%D9%8A-%D8%B3%D9%8A-pvc/' },
    { title: 'طرق تركيب القرميد – اختار الطريقة المناسبة لمشروعك | شركة درع التميز للمقاولات والتوريدات | 01002020182', date: '2026-05-15', cat: 'القرميد البلاستيك', img: 'https://dr3-altamayoz.com/wp-content/uploads/2026/05/91.webp', url: 'https://dr3-altamayoz.com/%D8%B7%D8%B1%D9%82-%D8%AA%D8%B1%D9%83%D9%8A%D8%A8-%D8%A7%D9%84%D9%82%D8%B1%D9%85%D9%8A%D8%AF/' },
    { title: 'ابرز مميزات و عيوب القرميد البلاستيك | شركة درع التميز للمقاولات والتوريدات', date: '2026-05-15', cat: 'القرميد البلاستيك', img: null, url: 'https://dr3-altamayoz.com/%D9%85%D9%85%D9%8A%D8%B2%D8%A7%D8%AA-%D9%88-%D8%B9%D9%8A%D9%88%D8%A8-%D8%A7%D9%84%D9%82%D8%B1%D9%85%D9%8A%D8%AF-%D8%A7%D9%84%D8%A8%D9%84%D8%A7%D8%B3%D8%AA%D9%8A%D9%83/' },
    { title: 'أسعار توريد وتركيب القرميد في مصر 2026 | الدليل الشامل لاختيار أفضل أنواع القرميد للمنازل والفيلات والهناجر', date: '2026-05-13', cat: 'القرميد البلاستيك', img: 'https://dr3-altamayoz.com/wp-content/uploads/2025/12/%D9%85%D9%86%D8%AA%D8%AC%D8%A7%D8%AA-%D8%A7%D9%84%D9%88%D8%A7%D8%AD-%D9%82%D8%B1%D9%85%D9%8A%D8%AF-%D8%A8%D9%84%D8%A7%D8%B3%D8%AA%D9%8A%D9%83-%D8%A7%D9%84%D9%84%D9%88%D9%86-%D8%A7%D9%84%D8%B7%D9%88%D8%A8%D9%8A.webp', url: 'https://dr3-altamayoz.com/%D8%A3%D8%B3%D8%B9%D8%A7%D8%B1-%D8%AA%D9%88%D8%B1%D9%8A%D8%AF-%D9%88%D8%AA%D8%B1%D9%83%D9%8A%D8%A8-%D8%A7%D9%84%D9%82%D8%B1%D9%85%D9%8A%D8%AF/' },
    { title: 'الواح بديل صاج ايكون شفاف: الحل العصري لأقوى تغطية شفافة بديلة للصاج التقليدي', date: '2026-04-27', cat: 'ألواح بديل الصاج', img: 'https://dr3-altamayoz.com/wp-content/uploads/2026/04/48.webp', url: 'https://dr3-altamayoz.com/%D8%A7%D9%84%D9%88%D8%A7%D8%AD-%D8%A8%D8%AF%D9%8A%D9%84-%D8%B5%D8%A7%D8%AC/' },
    { title: 'اسعار الواح الصاج الشفاف: الدليل الكامل لأحدث الأسعار وتكلفة ألواح البلاستيك الشفاف في السوق', date: '2026-04-27', cat: 'ألواح بديل الصاج', img: 'https://dr3-altamayoz.com/wp-content/uploads/2026/01/%D9%85%D9%86%D8%AA%D8%AC%D8%A7%D8%AA-%D8%A3%D9%84%D9%88%D8%A7%D8%AD-%D8%A3%D9%8A%D9%83%D9%88%D9%86-%D8%B4%D9%81%D8%A7%D9%81-%D8%B5%D9%8A%D9%86%D9%8A.webp', url: 'https://dr3-altamayoz.com/%D8%A7%D8%B3%D8%B9%D8%A7%D8%B1-%D8%A7%D9%84%D9%88%D8%A7%D8%AD-%D8%A7%D9%84%D8%B5%D8%A7%D8%AC-%D8%A7%D9%84%D8%B4%D9%81%D8%A7%D9%81/' },
    { title: 'الواح صاج شفاف: الحل الذكي لأفضل تغطية وإضاءة طبيعية للمنازل والمشروعات', date: '2026-04-27', cat: 'ألواح بديل الصاج', img: 'https://dr3-altamayoz.com/wp-content/uploads/2026/01/%D9%85%D9%86%D8%AA%D8%AC%D8%A7%D8%AA-%D8%A3%D9%84%D9%88%D8%A7%D8%AD-%D8%A3%D9%8A%D9%83%D9%88%D9%86-%D8%B4%D9%81%D8%A7%D9%81-%D8%A7%D9%8A%D8%B7%D8%A7%D9%84%D9%8A.webp', url: 'https://dr3-altamayoz.com/%D8%A7%D9%84%D9%88%D8%A7%D8%AD-%D8%B5%D8%A7%D8%AC-%D8%B4%D9%81%D8%A7%D9%81/' },
    { title: 'الواح بديل صاج ايكون شفاف: الحل العصري لأقوى تغطية شفافة بديلة للصاج التقليدي', date: '2026-04-27', cat: 'ألواح بديل الصاج', img: 'https://dr3-altamayoz.com/wp-content/uploads/2026/01/%D9%85%D9%86%D8%AA%D8%AC%D8%A7%D8%AA-%D8%A3%D9%84%D9%88%D8%A7%D8%AD-%D8%A3%D9%8A%D9%83%D9%88%D9%86-%D8%B4%D9%81%D8%A7%D9%81-%D9%85%D8%B5%D8%B1%D9%8A.webp', url: 'https://dr3-altamayoz.com/%D8%A7%D9%84%D9%88%D8%A7%D8%AD-%D8%A8%D8%AF%D9%8A%D9%84-%D8%B5%D8%A7%D8%AC-%D8%A7%D9%8A%D9%83%D9%88%D9%86-%D8%B4%D9%81%D8%A7%D9%81/' },
    { title: 'الواح شفاف بديل صاج ايكون نضارات: الدليل الشامل لاستخدام نضارات الإضاءة في الأسقف المعرجة والهناجر', date: '2026-04-27', cat: 'ألواح بديل الصاج', img: 'https://dr3-altamayoz.com/wp-content/uploads/2026/01/%D8%A7%D8%B3%D8%AA%D8%AE%D8%AF%D8%A7%D9%85%D8%A7%D8%AA-%D8%A3%D9%84%D9%88%D8%A7%D8%AD-%D8%A7%D9%8A%D9%83%D9%88%D9%86-%D8%A7%D9%84%D8%B4%D9%81%D8%A7%D9%81.webp', url: 'https://dr3-altamayoz.com/%D8%A7%D9%84%D9%88%D8%A7%D8%AD-%D8%B4%D9%81%D8%A7%D9%81-%D8%A8%D8%AF%D9%8A%D9%84-%D8%B5%D8%A7%D8%AC-%D8%A7%D9%8A%D9%83%D9%88%D9%86-%D9%86%D8%B6%D8%A7%D8%B1%D8%A7%D8%AA/' },
    { title: 'قرميد بلاستيك في مصر | دليل شامل لكل ما تحتاج معرفته قبل الشراء', date: '2026-04-15', cat: 'القرميد البلاستيك', img: null, url: 'https://dr3-altamayoz.com/%D9%82%D8%B1%D9%85%D9%8A%D8%AF-%D8%A8%D9%84%D8%A7%D8%B3%D8%AA%D9%8A%D9%83-%D9%81%D9%8A-%D9%85%D8%B5%D8%B1/' },
    { title: 'ألواح ايكون الشفاف بديل الصاج الحل الذكي لمشاريعك', date: '2026-01-23', cat: 'تصدير ألواح بديل الصاج', img: 'https://dr3-altamayoz.com/wp-content/uploads/2026/01/%D8%A3%D9%84%D9%88%D8%A7%D8%AD-%D8%A7%D9%8A%D9%83%D9%88%D9%86-%D8%A7%D9%84%D8%B4%D9%81%D8%A7%D9%81-%D8%A8%D8%AF%D9%8A%D9%84-%D8%A7%D9%84%D8%B5%D8%A7%D8%AC.webp', url: 'https://dr3-altamayoz.com/%D8%A3%D9%84%D9%88%D8%A7%D8%AD-%D8%A7%D9%8A%D9%83%D9%88%D9%86-%D8%A7%D9%84%D8%B4%D9%81%D8%A7%D9%81-%D8%A8%D8%AF%D9%8A%D9%84-%D8%A7%D9%84%D8%B5%D8%A7%D8%AC/' },
    { title: 'كل ما تحتاج معرفته عن ألواح أيكون شفاف في مصر', date: '2026-01-23', cat: 'ألواح بديل الصاج', img: 'https://dr3-altamayoz.com/wp-content/uploads/2026/01/%D8%A7%D9%84%D9%88%D8%A7%D8%AD-%D8%A7%D9%8A%D9%83%D9%88%D9%86-%D8%B4%D9%81%D8%A7%D9%81-%D9%81%D9%8A-%D9%85%D8%B5%D8%B1.webp', url: 'https://dr3-altamayoz.com/%D8%A3%D9%84%D9%88%D8%A7%D8%AD-%D8%A3%D9%8A%D9%83%D9%88%D9%86-%D8%B4%D9%81%D8%A7%D9%81-%D9%81%D9%8A-%D9%85%D8%B5%D8%B1/' },
    { title: 'تركيب ألواح بديل الصاج UPVC العازلة للحرارة على جمالون معدني في السعودية', date: '2025-12-31', cat: 'ألواح بديل الصاج', img: 'https://dr3-altamayoz.com/wp-content/uploads/2025/12/%D8%A3%D8%AD%D8%AF%D8%AB-%D8%A3%D8%B9%D9%85%D8%A7%D9%84%D9%86%D8%A7-%D9%81%D9%8A-%D8%A7%D9%84%D8%B3%D8%B9%D9%88%D8%AF%D9%8A%D8%A9-%D9%84%D8%AA%D8%B1%D9%83%D9%8A%D8%A8-%D8%A3%D9%84%D9%88%D8%A7%D8%AD-%D8%A8%D8%AF%D9%8A%D9%84-%D8%A7%D9%84%D8%B5%D8%A7%D8%AC-UPVC.webp', url: 'https://dr3-altamayoz.com/%D8%A3%D9%84%D9%88%D8%A7%D8%AD-%D8%A8%D8%AF%D9%8A%D9%84-%D8%A7%D9%84%D8%B5%D8%A7%D8%AC-upvc/' }
  ],

  /* switch: true = render [HIDE-IF-EMPTY] sections with demo items (prototype). false = hide anything not real. */
  showDemoMedia: true,

  logo: 'https://dr3-altamayoz.com/wp-content/uploads/2025/12/%D9%84%D9%88%D8%AC%D9%88-%D9%85%D9%88%D9%82%D8%B9-%D8%B4%D8%B1%D9%83%D8%A9-%D8%AF%D8%B1%D8%B9-%D8%A7%D9%84%D8%AA%D9%85%D9%8A%D8%B2-%D9%84%D9%84%D9%85%D9%82%D8%A7%D9%88%D9%84%D8%A7%D8%AA.webp'
};
