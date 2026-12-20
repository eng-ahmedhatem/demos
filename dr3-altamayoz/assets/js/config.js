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
    audioLocation: 'المكان'
  },

  company: {
    yearsExperience: null,                 /* OPEN: الموقع الحالي بيقول أكثر من 15 */
    crNumber: null,
    phoneDisplay: '0100 202 0182', phoneTel: '+201002020182',
    whatsapp: { retail: '201002020182', b2b: '201002020182', export: '201002020182' },
    hours: null,
    branches: [
      { key: 'oct', name: 'فرع 6 أكتوبر', role: 'الإدارة والمخزن', address: null, map: null },
      { key: 'basatin', name: 'فرع البساتين', role: 'المعرض التجاري', address: null, map: null }
    ],
    social: [],                            /* [{name:'Facebook', url:''}] */
    replyTime: null, callbackTime: null, b2bQuoteTime: null, deliveryDays: null,
    catalogPdf: 'https://dr3-altamayoz.com/wp-content/uploads/2026/01/%D9%83%D8%AA%D8%A7%D9%84%D9%88%D8%AC-%D8%B4%D8%B1%D9%83%D8%A9-%D8%AF%D8%B1%D8%B9-%D8%A7%D9%84%D8%AA%D9%85%D9%8A%D8%B2-%D9%84%D9%84%D9%85%D9%82%D8%A7%D9%88%D9%84%D8%A7%D8%AA-%D9%88%D8%A7%D9%84%D8%AA%D9%88%D8%B1%D9%8A%D8%AF%D8%A7%D8%AA.pdf'
  },

  warranty: { years: null },
  claims: { colorClaim: null },            /* OPEN: لو مفيش ASA → null وخانة "ألوان ثابتة" تختفي (set hideColorTile: true) */
  hideColorTile: false,
  faq: { inspection: null, warranty: null },
  layers: { asa: null, core: null, reinf: null, inner: null },

  pricing: {
    updated: '2026-12-19', freeShipMin: 100000, rangePct: 7, wastePct: 5, hipExtraPct: 10, quoteValidDays: 7,
    addons: { installPerM2: null, framePerM2: null, clearPerSheet: null }
  },

  /* products: only the fields the homepage needs are filled here; calculator constants come in calculator build */
  products: [
    { slug: 'upvc-eg', type: 'sheet', origin: 'eg', name: 'بديل صاج مصري', layers: 2, warrantyYears: null, priceUnit: 'متر طولي', priceFrom: null, priceFromSample: 220, thicknesses: [2, 2.5, 3], availableLengths: [6], bestFor: 'الميزانية المحدودة والمخازن' },
    { slug: 'upvc-tr', type: 'sheet', origin: 'tr', name: 'بديل صاج تركي', layers: 4, warrantyYears: null, priceUnit: 'متر طولي', priceFrom: null, priceFromSample: 260, thicknesses: [2, 2.5, 3], availableLengths: [6], bestFor: 'البيوت والفلل' },
    { slug: 'upvc-kr', type: 'sheet', origin: 'kr', name: 'بديل صاج كوري', layers: 4, warrantyYears: null, priceUnit: 'متر طولي', priceFrom: null, priceFromSample: 245, thicknesses: [2, 2.5, 3], availableLengths: [6], bestFor: 'المصانع والأماكن اللي عليها شمس قوية' },
    { slug: 'tile-eg', type: 'tile', origin: 'eg', name: 'قرميد مصري', layers: 2, warrantyYears: null, priceUnit: 'لوح', priceFrom: null, priceFromSample: 1150, thicknesses: [2, 2.5, 3], availableLengths: [5.5, 5.93], bestFor: 'الميزانية المحدودة والمخازن' },
    { slug: 'tile-tr', type: 'tile', origin: 'tr', name: 'قرميد تركي', layers: 3, warrantyYears: null, priceUnit: 'لوح', priceFrom: null, priceFromSample: 1350, thicknesses: [2, 2.5, 3], availableLengths: [5.5, 5.93], bestFor: 'البيوت والفلل' },
    { slug: 'clear', type: 'clear', origin: null, name: 'صاج أيكون شفاف', layers: null, warrantyYears: null, priceUnit: 'لوح', priceFrom: null, priceFromSample: null, thicknesses: [], availableLengths: [], bestFor: '', tab: 'sheet' },
    { slug: 'tile-kr', type: 'tile', origin: 'kr', name: 'قرميد كوري', layers: 4, warrantyYears: null, priceUnit: 'لوح', priceFrom: null, priceFromSample: 1300, thicknesses: [2, 2.5, 3], availableLengths: [5.5, 5.93], bestFor: 'المصانع والأماكن اللي عليها شمس قوية' },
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
    projects: [
      { cat: 'homes', img: 'https://dr3-altamayoz.com/wp-content/uploads/2025/12/%D8%B3%D8%A7%D8%A8%D9%82%D8%A9-%D8%A7%D8%B9%D9%85%D8%A7%D9%84-%D8%A7%D9%84%D9%82%D8%B1%D9%85%D9%8A%D8%AF-%D8%A7%D9%84%D8%A8%D9%84%D8%A7%D8%B3%D8%AA%D9%8A%D9%83.webp', gov: null, area: null, product: 'قرميد بلاستيك', demo: true },
      { cat: 'factories', img: 'https://dr3-altamayoz.com/wp-content/uploads/2025/12/%D8%B3%D8%A7%D8%A8%D9%82%D8%A9-%D8%A7%D8%B9%D9%85%D8%A7%D9%84-%D8%A8%D8%AF%D9%8A%D9%84-%D8%A7%D9%84%D8%B5%D8%A7%D8%AC.webp', gov: null, area: null, product: 'بديل صاج UPVC', demo: true },
      { cat: 'pergolas', img: 'https://images.pexels.com/photos/28720913/pexels-photo-28720913.jpeg?auto=compress&cs=tinysrgb&w=1200', stock: true, gov: null, area: null, product: 'قرميد بلاستيك', demo: true },
      { cat: 'factories', img: 'https://images.pexels.com/photos/18275847/pexels-photo-18275847.jpeg?auto=compress&cs=tinysrgb&w=1200', stock: true, gov: null, area: null, product: 'بديل صاج UPVC', demo: true },
      { cat: 'homes', img: 'https://images.pexels.com/photos/31763541/pexels-photo-31763541.jpeg?auto=compress&cs=tinysrgb&w=1200', stock: true, gov: null, area: null, product: 'قرميد بلاستيك', demo: true },
      { cat: 'factories', img: 'https://images.pexels.com/photos/38340835/pexels-photo-38340835.jpeg?auto=compress&cs=tinysrgb&w=1200', stock: true, gov: null, area: null, product: 'بديل صاج UPVC', demo: true }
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
    cta:     { src: 'https://images.pexels.com/photos/12319412/pexels-photo-12319412.jpeg?auto=compress&cs=tinysrgb&w=1600', page: 'https://www.pexels.com/photo/12319412/', alt: 'سقف ألواح معرجة في يوم ممطر' }
  },

  /* latest posts from the current site (titles verbatim, dates from post meta). WordPress: replace with WP_Query (3 latest). */
  posts: [
    { title: 'كيفية حساب كمية بديل الصاج وعدد ألواح UPVC للسقف', date: '2026-08-10', img: 'https://dr3-altamayoz.com/wp-content/uploads/2026/08/%D9%85%D9%86-%D9%81%D9%88%D9%82.webp', url: 'https://dr3-altamayoz.com/%d8%ad%d8%b3%d8%a7%d8%a8-%d9%83%d9%85%d9%8a%d8%a9-%d8%a8%d8%af%d9%8a%d9%84-%d8%a7%d9%84%d8%b5%d8%a7%d8%ac/', cat: 'بديل الصاج' },
    { title: 'بديل الصاج للهناجر والمصانع UPVC: الأنواع والمقاسات وكيف تختار المناسب', date: '2026-08-08', img: 'https://dr3-altamayoz.com/wp-content/uploads/2026/08/12.webp', url: 'https://dr3-altamayoz.com/%d8%a8%d8%af%d9%8a%d9%84-%d8%a7%d9%84%d8%b5%d8%a7%d8%ac-%d9%84%d9%84%d9%87%d9%86%d8%a7%d8%ac%d8%b1-%d9%88%d8%a7%d9%84%d9%85%d8%b5%d8%a7%d9%86%d8%b9/', cat: 'بديل الصاج' },
    { title: 'مقاس لوح القرميد البلاستيك | دليلك لاختيار المقاس المناسب للأسقف والجراجات', date: '2026-05-15', img: 'https://dr3-altamayoz.com/wp-content/uploads/2026/05/93.webp', url: 'https://dr3-altamayoz.com/%d9%85%d9%82%d8%a7%d8%b3-%d9%84%d9%88%d8%ad-%d8%a7%d9%84%d9%82%d8%b1%d9%85%d9%8a%d8%af-%d8%a7%d9%84%d8%a8%d9%84%d8%a7%d8%b3%d8%aa%d9%8a%d9%83/', cat: 'القرميد البلاستيك' }
  ],

  /* switch: true = render [HIDE-IF-EMPTY] sections with demo items (prototype). false = hide anything not real. */
  showDemoMedia: true,

  logo: 'https://dr3-altamayoz.com/wp-content/uploads/2025/12/%D9%84%D9%88%D8%AC%D9%88-%D9%85%D9%88%D9%82%D8%B9-%D8%B4%D8%B1%D9%83%D8%A9-%D8%AF%D8%B1%D8%B9-%D8%A7%D9%84%D8%AA%D9%85%D9%8A%D8%B2-%D9%84%D9%84%D9%85%D9%82%D8%A7%D9%88%D9%84%D8%A7%D8%AA.webp'
};
