const categories = [
  {
    name: 'Essential & Cold-Pressed Oils (روغنیات)',
    slug: 'essential-oils',
    description: '100% pure cold-pressed and natural oils for immunity, skin & hair | خالص ٹھنڈے طریقے سے نکالے گئے تیل',
    image: '/uploads/cat-essential-oils.jpg',
  },
  {
    name: 'Herbal Powders & Jari Booti (جڑی بوٹیاں اور سفوف)',
    slug: 'herbal-powders',
    description: 'Pure organic herbal powders & traditional remedies | خالص دیسی جڑی بوٹیاں اور سفوف',
    image: '/uploads/product-ashwagandha.jpg',
  },
  {
    name: 'Seeds, Husks & Spices (بیج اور مصالحے)',
    slug: 'seeds-spices',
    description: 'Fresh raw seeds, psyllium husk & whole spices | تازہ بیج، اسپغول اور مصالحہ جات',
    image: '/uploads/product-ispaghol.jpg',
  },
  {
    name: 'Organic Honey & Sunnah Foods (شہد اور سنت غذائیں)',
    slug: 'organic-honey',
    description: 'Raw honey, Ajwa dates & wholesome Sunnah foods | خالص شہد، عجوہ کھجور اور تلبینہ',
    image: '/uploads/product-honey.jpg',
  },
  {
    name: 'Dry Fruits & Nuts (خشک میوہ جات)',
    slug: 'dry-fruits',
    description: 'Fresh premium dry fruits, nuts & seeds | تازہ اور معیاری خشک میوہ جات',
    image: '/uploads/product-ajwa-dates.jpg',
  },
  {
    name: 'Herbal Teas & Kahwa (ہربل چائے اور قہوہ)',
    slug: 'herbal-teas',
    description: 'Soothing floral teas & traditional Pakistani kahwas | قدرتی پھولوں کی چائے اور قہوہ',
    image: '/uploads/product-olive-oil.jpg',
  },
  {
    name: 'Natural Resins & Remedies (قدرتی رال اور علاج)',
    slug: 'natural-remedies',
    description: 'Shilajit, natural gums, vinegar & pink salt | سلاجیت، گوند، سرکہ اور گلابی نمک',
    image: '/uploads/product-castor-oil.jpg',
  },
  {
    name: 'Skincare, Hair & Wellness (جلد اور بالوں کی دیکھ بھال)',
    slug: 'skin-hair-care',
    description: 'Rose water, Multani Mitti, henna & pure saffron | عرقِ گلاب، ملتانی مٹی، مہندی اور زعفران',
    image: '/uploads/product-almond-oil.jpg',
  },
];

// Each product references a categorySlug and uses verified live images from backend/uploads
const products = [
  // ===================== 1. ESSENTIAL & COLD-PRESSED OILS (10) =====================
  {
    categorySlug: 'essential-oils',
    name: 'Pure Kalonji Oil (کلونجی کا خالص تیل) - 100ml',
    description:
      'English: Cold-pressed black seed oil (Nigella Sativa), traditionally called the "Blessed Seed". Supports daily immunity, digestion, respiratory comfort, and healthy hair.\n\nاردو: خالص ٹھنڈے طریقے سے نکالا گیا کلونجی کا تیل۔ قوتِ مدافعت، ہاضمے، سانس کی بہتری اور بالوں کی مضبوطی کے لیے بہترین روایتی انتخاب۔',
    price: 450, stock: 50, badge: 'Best Seller', weight: '100ml', isFeatured: true, rating: 4.9, numReviews: 48,
    images: ['/uploads/product-kalonji-oil.jpg'],
    benefits: [
      'Supports strong immunity | قوتِ مدافعت بڑھانے میں معاون',
      'Helps soothe inflammation & joints | جوڑوں اور جسم کے کھنچاؤ میں سکون',
      'Supports breathing & seasonal wellness | سانس اور موسمی کمزوری میں مفید',
      'Nourishes scalp and reduces hair fall | بالوں کو مضبوط اور گھنا بناتا ہے',
    ],
    usage:
      'English: Take 1 teaspoon daily with honey or warm water in the morning. For hair, massage gently into the scalp 2 times a week.\nاردو: روزانہ صبح آدھا سے ایک چمچ شہد یا نیم گرم پانی کے ساتھ لیں۔ بالوں کے لیے ہفتے میں دو بار سر میں ہلکی مالش کریں۔',
    ingredients:
      'English: 100% Pure Cold-Pressed Black Seed Oil (Nigella Sativa). No additives.\nاردو: 100 فیصد خالص کلونجی کا تیل، بغیر کسی کیمیکل یا ملاوٹ کے۔',
  },
  {
    categorySlug: 'essential-oils',
    name: 'Pure Kalonji Oil Family Pack (کلونجی آئل فیملی پیک) - 250ml',
    description:
      'English: Large economy bottle of fresh cold-pressed Nigella Sativa oil, ideal for families who use Kalonji oil daily for immunity and hair care.\n\nاردو: کلونجی کے خالص تیل کا بڑا فیملی پیک۔ روزانہ استعمال کرنے والے گھروں کے لیے معیاری اور بچت والا انتخاب۔',
    price: 980, stock: 24, badge: 'Sale', weight: '250ml', isFeatured: false, rating: 4.9, numReviews: 19,
    images: ['/uploads/product-kalonji-oil.jpg'],
    benefits: [
      'Best value family pack | فیملی کے لیے بہترین بچت پیک',
      'Rich in natural antioxidants | قدرتی اینٹی آکسیڈنٹس سے بھرپور',
      'Supports hair strength & shine | بالوں کی چمک اور مضبوطی کے لیے مفید',
    ],
    usage:
      'English: Take 1 teaspoon daily with warm water or honey, or apply externally to scalp and skin.\nاردو: روزانہ ایک چمچ نیم گرم پانی یا شہد کے ساتھ لیں، یا سر/جلد پر بیرونی استعمال کریں۔',
    ingredients: 'English: 100% Cold-Pressed Kalonji Oil.\nاردو: 100 فیصد خالص کلونجی کا تیل۔',
  },
  {
    categorySlug: 'essential-oils',
    name: 'Sweet Almond Oil / Roghan-e-Badam (روغنِ بادام) - 100ml',
    description:
      'English: Pure cold-pressed sweet almond oil rich in Vitamin E. Great for brain nourishment, glowing skin, baby massage, and soft healthy hair.\n\nاردو: خالص دیسی بادام کا تیل جو وٹامن ای سے بھرپور ہے۔ دماغی طاقت، چہرے کی چمک، بچوں کی مالش اور نرم بالوں کے لیے بہترین۔',
    price: 680, stock: 35, badge: 'Best Seller', weight: '100ml', isFeatured: true, rating: 4.8, numReviews: 32,
    images: ['/uploads/product-almond-oil.jpg'],
    benefits: [
      'Supports memory & vitality | حافظے اور جسمانی توانائی میں معاون',
      'Deeply moisturizes dry skin | خشک جلد کو نرم اور چمکدار بناتا ہے',
      'Gentle for baby & scalp massage | بچوں کی مالش اور بالوں کے لیے بہترین',
    ],
    usage:
      'English: Add 1 teaspoon to warm milk at night, or massage a few drops onto face, body, or scalp.\nاردو: رات کو نیم گرم دودھ میں ایک چمچ ملا کر پئیں، یا چہرے، جلد اور سر پر ہلکی مالش کریں۔',
    ingredients: 'English: 100% Pure Cold-Pressed Sweet Almond Oil.\nاردو: 100 فیصد خالص میٹھے بادام کا تیل۔',
  },
  {
    categorySlug: 'essential-oils',
    name: 'Pure Castor Oil / Arandi Ka Tel (ارنڈی کا خالص تیل) - 100ml',
    description:
      'English: Thick cold-pressed castor oil widely used for stronger hair roots, thicker eyebrows and eyelashes, and soothing dry skin or tired joints.\n\nاردو: خالص ارنڈی کا تیل جو بالوں کی جڑوں، بھنوؤں، پلکوں اور خشک جلد کی دیکھ بھال کے لیے نہایت مفید ہے۔',
    price: 390, stock: 45, badge: '', weight: '100ml', isFeatured: false, rating: 4.7, numReviews: 21,
    images: ['/uploads/product-castor-oil.jpg'],
    benefits: [
      'Helps thicken hair, brows & lashes | بالوں، بھنوؤں اور پلکوں کو گھنا کرنے میں مددگار',
      'Locks moisture into dry skin | خشک جلد اور ایڑھیوں کو نرم رکھتا ہے',
      'Useful for soothing joint massage | جوڑوں کی مالش کے لیے بہترین',
    ],
    usage:
      'English: Mix with almond or coconut oil before applying to scalp; leave for 1–2 hours and wash.\nاردو: بالوں میں لگانے سے پہلے بادام یا ناریل کے تیل میں ملا کر 1 سے 2 گھنٹے بعد دھو لیں۔',
    ingredients: 'English: 100% Pure Cold-Pressed Castor Oil (Ricinus Communis).\nاردو: 100 فیصد خالص ارنڈی کا تیل۔',
  },
  {
    categorySlug: 'essential-oils',
    name: 'Extra Virgin Olive Oil / Zaitoon (زیتون کا خالص تیل) - 250ml',
    description:
      'English: First cold-pressed extra virgin olive oil for heart-friendly salads, Sunnah daily wellness, soft skin, and strong shiny hair.\n\nاردو: پہلی پریس کا خالص زیتون کا تیل۔ دل کی صحت، روزمرہ غذا، جلد کی نرمی اور بالوں کی چمک کے لیے بہترین۔',
    price: 1250, stock: 30, badge: 'New', weight: '250ml', isFeatured: true, rating: 4.9, numReviews: 28,
    images: ['/uploads/product-olive-oil.jpg'],
    benefits: [
      'Heart-friendly healthy fats | دل کی صحت کے لیے مفید قدرتی چکنائی',
      'Ideal for salads & light drizzling | سلاد اور ہلکے کھانوں کے لیے بہترین',
      'Moisturizes skin & hair naturally | جلد اور بالوں کی قدرتی نمی برقرار رکھتا ہے',
    ],
    usage:
      'English: Drizzle over salads or take 1 tablespoon daily. Can also be used for body and hair massage.\nاردو: سلاد پر ڈال کر استعمال کریں یا روزانہ ایک چمچ لیں۔ جلد اور بالوں کی مالش کے لیے بھی بہترین۔',
    ingredients: 'English: 100% Pure Extra Virgin Olive Oil.\nاردو: 100 فیصد خالص ایکسٹرا ورجن زیتون کا تیل۔',
  },
  {
    categorySlug: 'essential-oils',
    name: 'Cold-Pressed Coconut Oil / Nariyal (ناریل کا خالص تیل) - 200ml',
    description:
      'English: Pure unrefined coconut oil with a natural aroma. Perfect for deep hair conditioning, skin hydration, cooking, and oil pulling.\n\nاردو: خالص دیسی ناریل کا تیل۔ بالوں کو نرم اور مضبوط بنانے، جلد کی خشکی دور کرنے اور کھانے میں استعمال کے لیے مفید۔',
    price: 550, stock: 42, badge: '', weight: '200ml', isFeatured: false, rating: 4.8, numReviews: 25,
    images: ['/uploads/product-coconut-oil.jpg'],
    benefits: [
      'Deeply conditions dry hair | خشک اور کمزور بالوں میں جان ڈالتا ہے',
      'Natural body moisturizer | جلد کے لیے بہترین قدرتی موئسچرائزر',
      'Great for cooking & baking | کھانے اور بیکنگ کے لیے صحت مند تیل',
    ],
    usage:
      'English: Apply warmly to scalp before washing, or use daily on skin and in healthy recipes.\nاردو: نہانے سے پہلے سر میں ہلکا گرم کر کے لگائیں، یا جلد اور کھانوں میں روزانہ استعمال کریں۔',
    ingredients: 'English: 100% Pure Cold-Pressed Coconut Oil.\nاردو: 100 فیصد خالص ناریل کا تیل۔',
  },
  {
    categorySlug: 'essential-oils',
    name: 'Pure Amla Hair Oil (آملہ کا خالص تیل) - 200ml',
    description:
      'English: Traditional herbal Amla oil infused with natural gooseberry goodness to strengthen roots, add shine, and keep hair dark and healthy.\n\nاردو: روایتی خالص آملہ تیل جو بالوں کی جڑوں کو مضبوط بناتا ہے، خشکی کم کرتا ہے اور قدرتی چمک دیتا ہے۔',
    price: 420, stock: 38, badge: '', weight: '200ml', isFeatured: false, rating: 4.7, numReviews: 17,
    images: ['/uploads/product-amla-oil.jpg'],
    benefits: [
      'Strengthens weak hair roots | کمزور بالوں کی جڑوں کو مضبوط کرتا ہے',
      'Helps reduce premature greying look | بالوں کی قدرتی رنگت اور چمک برقرار رکھتا ہے',
      'Cools and nourishes the scalp | سر کو ٹھنڈک اور غذائیت دیتا ہے',
    ],
    usage:
      'English: Massage into scalp and hair lengths at night; wash with mild herbal shampoo in the morning.\nاردو: رات کو سر اور بالوں میں مالش کریں اور صبح ہلکے ہربل شیمپو سے دھو لیں۔',
    ingredients: 'English: Amla Extract infused in pure Sesame & Coconut base oil.\nاردو: خالص آملہ کا عرق تل اور ناریل کے تیل میں۔',
  },
  {
    categorySlug: 'essential-oils',
    name: 'Pure Mustard Oil / Sarson Ka Tel (سرسوں کا خالص تیل) - 500ml',
    description:
      'English: Fresh cold-pressed desi mustard oil (Kachi Ghani) with rich natural sharpness. Ideal for traditional cooking, pickles, body massage, and strong hair.\n\nاردو: خالص کچی گھانی کا دیسی سرسوں کا تیل۔ کھانوں، اچار، جسم کی مالش اور مضبوط بالوں کے لیے بہترین۔',
    price: 480, stock: 55, badge: '', weight: '500ml', isFeatured: false, rating: 4.8, numReviews: 23,
    images: ['/uploads/product-sesame-oil.jpg'],
    benefits: [
      'Fresh Kachi Ghani purity | تازہ کچی گھانی کا خالص تیل',
      'Promotes warmth in winter massage | سردیوں میں مالش کے لیے بہترین',
      'Classic oil for hair & pickles | بالوں اور دیسی اچار کے لیے مثالی',
    ],
    usage:
      'English: Use for traditional cooking, pickles, or warm scalp/body massage.\nاردو: کھانا پکانے، اچار بنانے یا سر اور جسم کی مالش کے لیے استعمال کریں۔',
    ingredients: 'English: 100% Pure Cold-Pressed Mustard Seed Oil.\nاردو: 100 فیصد خالص سرسوں کا تیل۔',
  },
  {
    categorySlug: 'essential-oils',
    name: 'Sesame Oil / Til Ka Tel (تل کا خالص تیل) - 100ml',
    description:
      'English: Pure golden sesame oil valued in traditional Tibb for warm joint massage, winter skin care, and ear/head relaxation.\n\nاردو: خالص تلوں کا تیل جو روایتی طب میں جوڑوں کی مالش، سردیوں کی خشکی اور دماغی سکون کے لیے مشہور ہے۔',
    price: 450, stock: 34, badge: '', weight: '100ml', isFeatured: false, rating: 4.6, numReviews: 14,
    images: ['/uploads/product-sesame-oil.jpg'],
    benefits: [
      'Comforting for warm joint massage | جوڑوں اور پٹھوں کی گرمائش والی مالش کے لیے مفید',
      'Deep winter skin nourishment | سردیوں میں جلد کی خشکی دور کرتا ہے',
      'Supports scalp & hair wellness | بالوں کی صحت کے لیے بہترین',
    ],
    usage:
      'English: Warm slightly before massaging joints, feet, or scalp before sleep.\nاردو: سونے سے پہلے ہلکا گرم کر کے جوڑوں، پاؤں یا سر کی مالش کریں۔',
    ingredients: 'English: 100% Pure Cold-Pressed Sesame Oil.\nاردو: 100 فیصد خالص تل کا تیل۔',
  },
  {
    categorySlug: 'essential-oils',
    name: 'Rosemary Essential Oil (روزمیری ایسینشل آئل) - 30ml',
    description:
      'English: Concentrated aromatic rosemary essential oil popular for scalp care, thicker-looking hair, focus, and refreshing aromatherapy.\n\nاردو: خالص روزمیری ایسینشل آئل جو بالوں کی نشوونما، تازگی، ذہنی توجہ اور اروما تھراپی کے لیے بہت پسند کیا جاتا ہے۔',
    price: 650, stock: 28, badge: 'New', weight: '30ml', isFeatured: false, rating: 4.8, numReviews: 26,
    images: ['/uploads/product-kalonji-oil.jpg'],
    benefits: [
      'Supports healthy scalp circulation | سر کی جلد کو تروتازہ رکھتا ہے',
      'Popular for thicker-looking hair | گھنے اور مضبوط بالوں کے لیے مشہور',
      'Refreshing herbal aroma | خوشبودار اور تازگی بخش مہک',
    ],
    usage:
      'English: Always dilute 4–5 drops in 1 tablespoon of carrier oil (almond/coconut) before applying to scalp, or add to a diffuser.\nاردو: کبھی بھی براہِ راست نہ لگائیں۔ 4 سے 5 قطرے بادام یا ناریل کے ایک چمچ تیل میں ملا کر سر پر لگائیں۔',
    ingredients: 'English: 100% Pure Rosmarinus Officinalis Essential Oil.\nاردو: 100 فیصد خالص روزمیری ایسینشل آئل۔',
  },

  // ===================== 2. HERBAL POWDERS & JARI BOOTI (10) =====================
  {
    categorySlug: 'herbal-powders',
    name: 'Ashwagandha Root Powder (اشوگندھا پاؤڈر) - 100g',
    description:
      'English: Premium finely ground Ashwagandha (Withania Somnifera) root powder. An ancient herbal tonic supporting stress balance, energy, and restful sleep.\n\nاردو: خالص اشوگندھا جڑ کا پاؤڈر۔ ذہنی سکون، جسمانی طاقت، تھکاوٹ دور کرنے اور بہتر نیند کے لیے نہایت مفید۔',
    price: 450, stock: 40, badge: 'Best Seller', weight: '100g', isFeatured: true, rating: 4.8, numReviews: 36,
    images: ['/uploads/product-ashwagandha.jpg'],
    benefits: [
      'Helps calm daily stress | روزمرہ ذہنی دباؤ میں سکون دیتا ہے',
      'Supports stamina & energy | جسمانی طاقت اور توانائی بڑھاتا ہے',
      'Promotes deeper restful sleep | پرسکون نیند میں مددگار',
    ],
    usage:
      'English: Mix 1/2 to 1 teaspoon in warm milk or water once daily, ideally before bedtime.\nاردو: روزانہ رات سونے سے پہلے آدھا سے ایک چمچ نیم گرم دودھ یا پانی کے ساتھ لیں۔',
    ingredients: 'English: 100% Organic Ashwagandha Root Powder.\nاردو: 100 فیصد خالص اشوگندھا جڑ کا سفوف۔',
  },
  {
    categorySlug: 'herbal-powders',
    name: 'Organic Haldi / Turmeric Powder (خالص دیسی ہلدی) - 200g',
    description:
      'English: Single-origin organic turmeric root powder rich in natural Curcumin. Bright aroma and color for daily cooking and golden milk.\n\nاردو: تازہ پسی ہوئی خالص دیسی ہلدی۔ کھانوں کی خوشبو، رنگت اور رات کے ہلدی والے دودھ (گولڈن ملک) کے لیے بہترین۔',
    price: 380, stock: 80, badge: 'Best Seller', weight: '200g', isFeatured: true, rating: 4.8, numReviews: 33,
    images: ['/uploads/product-ashwagandha.jpg'],
    benefits: [
      'Rich in natural Curcumin | قدرتی کرکیومین سے بھرپور',
      'Supports joint & seasonal comfort | جوڑوں اور موسمی تکالیف میں معاون',
      'Zero artificial color or starch | بغیر کسی رنگ یا ملاوٹ کے',
    ],
    usage:
      'English: Use daily in curries or mix 1/2 teaspoon in warm milk with a pinch of black pepper.\nاردو: روزمرہ کھانوں میں ڈالیں یا نیم گرم دودھ میں آدھا چمچ ہلدی اور چٹکی کالی مرچ ملا کر پئیں۔',
    ingredients: 'English: 100% Pure Organic Turmeric Root Powder.\nاردو: 100 فیصد خالص دیسی ہلدی۔',
  },
  {
    categorySlug: 'herbal-powders',
    name: 'Moringa Leaf Powder / Sohanjana (مورنگا / سہانجنہ پاؤڈر) - 150g',
    description:
      'English: Shade-dried green Moringa leaf powder naturally packed with iron, calcium, vitamins A & C, and plant protein for everyday vitality.\n\nاردو: سائے میں خشک کیے گئے مورنگا (سہانجنہ) کے پتوں کا خالص پاؤڈر۔ قدرتی آئرن، کیلشیم اور وٹامنز کا بہترین ذریعہ۔',
    price: 520, stock: 45, badge: 'New', weight: '150g', isFeatured: true, rating: 4.7, numReviews: 24,
    images: ['/uploads/product-ashwagandha.jpg'],
    benefits: [
      'Packed with natural vitamins & iron | قدرتی وٹامنز اور آئرن سے بھرپور',
      'Boosts daily energy naturally | دن بھر کی توانائی برقرار رکھتا ہے',
      'Supports balanced nutrition | متوازن قدرتی غذائیت فراہم کرتا ہے',
    ],
    usage:
      'English: Stir 1 teaspoon into warm water, smoothies, yogurt, or daal once daily.\nاردو: روزانہ ایک چمچ نیم گرم پانی، دہی، اسموتھی یا کھانے میں ملا کر لیں۔',
    ingredients: 'English: 100% Shade-Dried Moringa Oleifera Leaf Powder.\nاردو: 100 فیصد خالص سہانجنہ (مورنگا) کے پتوں کا پاؤڈر۔',
  },
  {
    categorySlug: 'herbal-powders',
    name: 'Mulethi Powder / Licorice Root (ملٹھی پاؤڈر) - 100g',
    description:
      'English: Naturally sweet dried licorice root powder traditionally used to soothe the throat, freshen voice, and support digestive comfort.\n\nاردو: خالص دیسی ملٹھی کا پاؤڈر۔ گلے کی خراش، آواز کی صفائی، کھانسی اور معدے کے سکون کے لیے روایتی جڑی بوٹی۔',
    price: 320, stock: 50, badge: '', weight: '100g', isFeatured: false, rating: 4.7, numReviews: 18,
    images: ['/uploads/product-ashwagandha.jpg'],
    benefits: [
      'Soothes throat & dry cough | گلے کی خراش اور خشک کھانسی میں آرام دہ',
      'Supports clear soothing voice | آواز کو صاف اور نرم رکھتا ہے',
      'Gentle digestive support | معدے کی تیزابیت میں ہلکا سکون',
    ],
    usage:
      'English: Take 1/2 teaspoon with honey or brew in warm water/tea. Avoid excess use if you have high blood pressure.\nاردو: آدھا چمچ شہد کے ساتھ لیں یا قہوے میں ابال کر پئیں۔ ہائی بلڈ پریشر والے زیادہ استعمال سے پرہیز کریں۔',
    ingredients: 'English: 100% Pure Licorice Root Powder (Glycyrrhiza Glabra).\nاردو: 100 فیصد خالص ملٹھی جڑ کا پاؤڈر۔',
  },
  {
    categorySlug: 'herbal-powders',
    name: 'Triphala Powder (ترپھلہ پاؤڈر) - 150g',
    description:
      'English: Classic herbal blend of Amla, Harar, and Bahera known for gentle gut cleansing, healthy digestion, and daily lightness.\n\nاردو: آملہ، ہڑ اور بہیڑہ کا روایتی مرکب۔ معدے کی صفائی، قبض میں نرمی اور بہتر ہاضمے کے لیے صدیوں سے استعمال ہوتا ہے۔',
    price: 420, stock: 36, badge: '', weight: '150g', isFeatured: false, rating: 4.7, numReviews: 20,
    images: ['/uploads/product-ashwagandha.jpg'],
    benefits: [
      'Supports healthy digestion | نظامِ ہضم کو بہتر بناتا ہے',
      'Gentle overnight cleansing | رات کو معدے کی ہلکی صفائی میں معاون',
      'Traditional three-fruit blend | تین قدرتی پھلوں کا خالص مرکب',
    ],
    usage:
      'English: Mix 1 teaspoon in warm water at bedtime.\nاردو: رات سونے سے پہلے ایک چمچ نیم گرم پانی کے ساتھ لیں۔',
    ingredients: 'English: Equal blend of Amla, Haritaki (Harar), and Bibhitaki (Bahera).\nاردو: آملہ، ہڑ اور بہیڑہ کا خالص ہم وزن سفوف۔',
  },
  {
    categorySlug: 'herbal-powders',
    name: 'Pure Amla Powder (آملہ پاؤڈر) - 150g',
    description:
      'English: Vitamin-C rich Indian gooseberry powder for immunity, strong hair masks, glowing skin, and digestive balance.\n\nاردو: وٹامن سی سے بھرپور خالص آملہ پاؤڈر۔ بالوں کے ماسک، چہرے کی تازگی، قوتِ مدافعت اور ہاضمے کے لیے مفید۔',
    price: 360, stock: 48, badge: '', weight: '150g', isFeatured: false, rating: 4.6, numReviews: 16,
    images: ['/uploads/product-ashwagandha.jpg'],
    benefits: [
      'Natural source of Vitamin C | قدرتی وٹامن سی سے بھرپور',
      'Great for hair & scalp masks | بالوں اور سر کی جلد کے ماسک کے لیے بہترین',
      'Supports immunity & skin glow | مدافعتی نظام اور جلد کی رونق میں معاون',
    ],
    usage:
      'English: Take 1/2 teaspoon with honey daily, or mix with water/yogurt to apply as a hair mask.\nاردو: روزانہ آدھا چمچ شہد کے ساتھ لیں، یا پانی/دہی میں ملا کر بالوں کا ماسک لگائیں۔',
    ingredients: 'English: 100% Pure Dried Amla Powder.\nاردو: 100 فیصد خالص خشک آملہ پاؤڈر۔',
  },
  {
    categorySlug: 'herbal-powders',
    name: 'Pure Reetha Powder / Soapnut (ریٹھا پاؤڈر) - 150g',
    description:
      'English: Natural chemical-free cleanser made from dried soapnuts. Gently cleanses hair, controls oiliness, and leaves a healthy shine.\n\nاردو: قدرتی ریٹھا پاؤڈر جو بغیر کیمیکل کے بالوں کو صاف کرتا ہے، اضافی چکنائی ختم کرتا ہے اور قدرتی چمک لاتا ہے۔',
    price: 340, stock: 40, badge: '', weight: '150g', isFeatured: false, rating: 4.6, numReviews: 15,
    images: ['/uploads/product-ashwagandha.jpg'],
    benefits: [
      'Gentle chemical-free hair wash | کیمیکل فری قدرتی بالوں کی صفائی',
      'Helps reduce dandruff & grease | خشکی اور اضافی چکنائی کم کرتا ہے',
      'Pairs well with Amla & Shikakai | آملہ اور سیکاکائی کے ساتھ بہترین',
    ],
    usage:
      'English: Mix 2 tablespoons with warm water into a paste, apply to wet hair for 10 mins, rinse well. External use only.\nاردو: دو چمچ نیم گرم پانی میں گھول کر گیلے بالوں پر لگائیں، 10 منٹ بعد دھو لیں۔ صرف بیرونی استعمال کے لیے۔',
    ingredients: 'English: 100% Pure Dried Soapnut (Reetha) Powder.\nاردو: 100 فیصد خالص ریٹھا پاؤڈر۔',
  },
  {
    categorySlug: 'herbal-powders',
    name: 'Pure Shikakai Powder (سیکاکائی پاؤڈر) - 150g',
    description:
      'English: Traditional "fruit for hair" powder that softly detangles, nourishes scalp roots, and promotes smooth, shiny hair naturally.\n\nاردو: بالوں کی قدرتی نشوونما اور نرمی کے لیے مشہور خالص سیکاکائی پاؤڈر۔ بالوں کو سلجھا اور مضبوط بناتا ہے۔',
    price: 350, stock: 40, badge: '', weight: '150g', isFeatured: false, rating: 4.7, numReviews: 19,
    images: ['/uploads/product-ashwagandha.jpg'],
    benefits: [
      'Softens & detangles hair naturally | بالوں کو قدرتی طور پر نرم اور سلجھا رکھتا ہے',
      'Gentle on sensitive scalps | حساس جلد کے لیے نرم اور محفوظ',
      'Traditional Amla-Reetha-Shikakai trio | آملہ اور ریٹھے کے ساتھ بہترین جوڑ',
    ],
    usage:
      'English: Mix with Amla and Reetha powder in warm water; apply as a natural hair wash and rinse thoroughly.\nاردو: آملہ اور ریٹھا پاؤڈر کے ساتھ نیم گرم پانی میں ملا کر قدرتی شیمپو کے طور پر لگائیں۔',
    ingredients: 'English: 100% Pure Shikakai Pod Powder.\nاردو: 100 فیصد خالص سیکاکائی پاؤڈر۔',
  },
  {
    categorySlug: 'herbal-powders',
    name: 'Sana Makki Leaves / Senna (سنا مکی کے پتے) - 100g',
    description:
      'English: Clean dried Sana Makki leaves widely used in traditional herbal teas for occasional bowel cleansing and digestive relief.\n\nاردو: صاف اور خشک سنا مکی کے پتے۔ روایتی قہوے میں کبھی کبھار قبض دور کرنے اور پیٹ کی صفائی کے لیے استعمال ہوتے ہیں۔',
    price: 260, stock: 60, badge: '', weight: '100g', isFeatured: false, rating: 4.5, numReviews: 22,
    images: ['/uploads/product-ashwagandha.jpg'],
    benefits: [
      'Traditional cleansing herbal leaf | صفائی کے لیے روایتی ہربل پتے',
      'Supports occasional constipation relief | عارضی قبض میں مددگار',
      'Clean & carefully hand-sorted | صاف اور چنے ہوئے خالص پتے',
    ],
    usage:
      'English: Steep 1/2 teaspoon in hot water for 5 mins with a pinch of fennel (saunf). Use only occasionally—not for daily long-term use.\nاردو: آدھا چمچ سنا مکی تھوڑی سونف کے ساتھ گرم پانی میں 5 منٹ دم کر کے پئیں۔ صرف کبھی کبھار استعمال کریں۔',
    ingredients: 'English: 100% Dried Senna Leaves (Cassia Angustifolia).\nاردو: 100 فیصد خشک سنا مکی کے پتے۔',
  },
  {
    categorySlug: 'herbal-powders',
    name: 'Pure Neem Leaf Powder (نیم کے پتوں کا پاؤڈر) - 100g',
    description:
      'English: Shade-dried bitter neem leaf powder popular for clear skin face packs, scalp freshness, and traditional purification.\n\nاردو: سائے میں خشک کیے گئے نیم کے پتوں کا پاؤڈر۔ چہرے کے دانوں، صاف جلد اور سر کی خشکی کے لیے قدرتی فیس اور ہیئر پیک۔',
    price: 290, stock: 45, badge: '', weight: '100g', isFeatured: false, rating: 4.6, numReviews: 14,
    images: ['/uploads/product-ashwagandha.jpg'],
    benefits: [
      'Helps clarify oily, blemish-prone skin | چکنی اور دانوں والی جلد کی صفائی میں مددگار',
      'Refreshes itchy, flaky scalp | سر کی خارش اور خشکی کم کرتا ہے',
      'Pure single-ingredient herb | صرف ایک خالص قدرتی جزو',
    ],
    usage:
      'English: Mix with rose water or Multani Mitti for a 15-minute face pack, or apply to scalp as a paste.\nاردو: عرقِ گلاب یا ملتانی مٹی میں ملا کر 15 منٹ کے لیے چہرے پر لگائیں، یا سر کی جلد پر پیسٹ لگائیں۔',
    ingredients: 'English: 100% Pure Dried Neem Leaf Powder.\nاردو: 100 فیصد خالص خشک نیم کے پتوں کا پاؤڈر۔',
  },

  // ===================== 3. SEEDS, HUSKS & WHOLE SPICES (10) =====================
  {
    categorySlug: 'seeds-spices',
    name: 'Pure Ispaghol Chilka (اسپغول چھلکا) - 100g',
    description:
      'English: High-purity white Psyllium Husk (Ispaghol Chilka), a gentle soluble fiber for smooth digestion, gut comfort, and cholesterol support.\n\nاردو: خالص اور صاف اسپغول کا چھلکا۔ قبض سے نجات، پیٹ کے سکون، کولیسٹرول کے توازن اور روزمرہ ہاضمے کے لیے بہترین۔',
    price: 450, stock: 60, badge: 'Best Seller', weight: '100g', isFeatured: true, rating: 4.8, numReviews: 44,
    images: ['/uploads/product-ispaghol.jpg'],
    benefits: [
      'Gentle relief from constipation | قبض میں نرم اور قدرتی آرام',
      'Supports cholesterol & sugar balance | کولیسٹرول اور شوگر کے توازن میں معاون',
      'High soluble natural fiber | قدرتی فائبر سے بھرپور',
    ],
    usage:
      'English: Mix 1–2 teaspoons in a full glass of water, milk, or yogurt and drink immediately. Drink plenty of water during the day.\nاردو: ایک سے دو چمچ پانی، دودھ یا دہی میں ملا کر فوراً پی لیں۔ دن میں پانی زیادہ استعمال کریں۔',
    ingredients: 'English: 100% Pure Unbleached Psyllium Husk.\nاردو: 100 فیصد خالص اسپغول کا چھلکا۔',
  },
  {
    categorySlug: 'seeds-spices',
    name: 'Ispaghol Chilka Family Pack (اسپغول فیملی پیک) - 190g',
    description:
      'English: Economy family jar of Pure Psyllium Husk (Ispaghol Chilka) offering double the value with the same clean, premium fiber quality.\n\nاردو: خالص اسپغول چھلکے کا بڑا فیملی پیک۔ وہی بہترین معیار اور روزانہ استعمال کرنے والے گھروں کے لیے زیادہ بچت۔',
    price: 750, stock: 35, badge: 'Sale', weight: '190g', isFeatured: true, rating: 4.8, numReviews: 29,
    images: ['/uploads/product-ispaghol.jpg'],
    benefits: [
      'Savings family size pack | فیملی کے لیے بڑا اور بچت والا پیک',
      'Promotes comfortable daily digestion | روزانہ ہاضمے کو آرام دہ رکھتا ہے',
      'Zero additives or sugar | بغیر کسی ملاوٹ یا چینی کے',
    ],
    usage:
      'English: Stir 1–2 teaspoons into water, warm milk, or yogurt and drink right away.\nاردو: 1 سے 2 چمچ پانی، نیم گرم دودھ یا دہی میں ملا کر فوراً استعمال کریں۔',
    ingredients: 'English: 100% Pure Unbleached Psyllium Husk.\nاردو: 100 فیصد خالص اسپغول چھلکا۔',
  },
  {
    categorySlug: 'seeds-spices',
    name: 'Desi Methi Seeds / Fenugreek (دیسی میتھی دانہ) - 250g',
    description:
      'English: Aromatic whole desi fenugreek seeds cleaned and packed fresh. Traditionally used for digestion, hair care, lactation support, and curries.\n\nاردو: صاف اور خوشبودار دیسی میتھی دانہ۔ ہاضمے، بالوں کی مضبوطی، شوگر کے توازن اور دیسی کھانوں کے لیے نہایت مفید۔',
    price: 280, stock: 70, badge: '', weight: '250g', isFeatured: false, rating: 4.7, numReviews: 21,
    images: ['/uploads/product-ispaghol.jpg'],
    benefits: [
      'Supports blood sugar & digestion | شوگر کے توازن اور ہاضمے میں معاون',
      'Rich in plant fiber & iron | قدرتی فائبر اور آئرن سے بھرپور',
      'Popular for soaked hair masks | بالوں کے ماسک کے لیے بھی بہترین',
    ],
    usage:
      'English: Soak 1 teaspoon in water overnight and drink/eat in the morning, or use in cooking.\nاردو: ایک چمچ رات بھر پانی میں بھگو کر صبح استعمال کریں، یا کھانوں میں ڈالیں۔',
    ingredients: 'English: 100% Pure Whole Fenugreek Seeds.\nاردو: 100 فیصد خالص ثابت میتھی دانہ۔',
  },
  {
    categorySlug: 'seeds-spices',
    name: 'Organic Chia Seeds (چیا سیڈز) - 200g',
    description:
      'English: Nutrient-rich black chia seeds loaded with Omega-3 fatty acids, fiber, and plant protein. Ideal for weight-conscious breakfasts and drinks.\n\nاردو: اومیگا تھری، فائبر اور پروٹین سے بھرپور خالص چیا سیڈز۔ ناشتے، دہی، لیموں پانی اور وزن کنٹرول کے لیے بہترین۔',
    price: 490, stock: 55, badge: 'Best Seller', weight: '200g', isFeatured: true, rating: 4.9, numReviews: 38,
    images: ['/uploads/product-ispaghol.jpg'],
    benefits: [
      'High in Omega-3 & fiber | اومیگا تھری اور فائبر کا بہترین ذریعہ',
      'Keeps you fuller for longer | دیر تک پیٹ بھرا محسوس ہوتا ہے',
      'Easy to add to any drink | کسی بھی مشروب یا دہی میں آسانی سے شامل کریں',
    ],
    usage:
      'English: Soak 1 tablespoon in a glass of water for 20 minutes before drinking, or add to lemon water/pudding.\nاردو: ایک چمچ پانی میں 20 منٹ بھگو کر پئیں، یا لیموں پانی/دہی میں شامل کریں۔',
    ingredients: 'English: 100% Pure Black Chia Seeds.\nاردو: 100 فیصد خالص چیا سیڈز۔',
  },
  {
    categorySlug: 'seeds-spices',
    name: 'Tukh Malanga / Sweet Basil Seeds (تخمِ ملنگا) - 200g',
    description:
      'English: Cooling traditional basil seeds loved in Pakistani summers for Rooh Afza, falooda, lemon water, and soothing stomach warmth.\n\nاردو: گرمیوں کی جان، خالص تخمِ ملنگا۔ شربت، فالودے، لیموں پانی اور معدے کی گرمی کم کرنے کے لیے نہایت مفید۔',
    price: 380, stock: 65, badge: '', weight: '200g', isFeatured: false, rating: 4.8, numReviews: 27,
    images: ['/uploads/product-ispaghol.jpg'],
    benefits: [
      'Naturally cools the body | جسم اور معدے کو قدرتی ٹھنڈک دیتا ہے',
      'Rich in fiber for digestion | فائبر کی بدولت ہاضمے کے لیے مفید',
      'Classic summer drink topping | گرمیوں کے شربت اور فالودے کی زینت',
    ],
    usage:
      'English: Soak 1 teaspoon in water for 10–15 minutes until gel-like, then add to chilled water, milk, or drinks.\nاردو: ایک چمچ 10 سے 15 منٹ پانی میں بھگو کر ٹھنڈے پانی، دودھ یا شربت میں ملا کر پئیں۔',
    ingredients: 'English: 100% Pure Sweet Basil Seeds (Sabja).\nاردو: 100 فیصد خالص تخمِ ملنگا۔',
  },
  {
    categorySlug: 'seeds-spices',
    name: 'Desi Flax Seeds / Alsi Ke Beej (السی کے بیج) - 250g',
    description:
      'English: Whole golden-brown desi flax seeds packed with Omega-3 and fiber. Enjoy roasted, ground in smoothies, or in traditional winter pinni.\n\nاردو: خالص دیسی السی کے بیج جو اومیگا تھری اور فائبر سے بھرپور ہیں۔ ہلکے بھون کر، دہی میں ڈال کر یا سردیوں کی پنیوں میں بہترین۔',
    price: 300, stock: 60, badge: '', weight: '250g', isFeatured: false, rating: 4.7, numReviews: 18,
    images: ['/uploads/product-ispaghol.jpg'],
    benefits: [
      'Heart-healthy Omega-3 source | دل کی صحت کے لیے اومیگا تھری کا ذریعہ',
      'Supports digestion & fullness | ہاضمے اور وزن کے توازن میں معاون',
      'Great for winter recipes & pinni | سردیوں کی پنیوں اور روٹی میں مفید',
    ],
    usage:
      'English: Lightly dry-roast and grind 1 tablespoon daily to add to yogurt, oats, or warm water.\nاردو: ہلکے بھون کر پیس لیں اور روزانہ ایک چمچ دہی، دلیے یا پانی کے ساتھ استعمال کریں۔',
    ingredients: 'English: 100% Pure Whole Flax Seeds.\nاردو: 100 فیصد خالص السی کے بیج۔',
  },
  {
    categorySlug: 'seeds-spices',
    name: 'Whole Kalonji Seeds / Black Seed (ثابت کلونجی) - 250g',
    description:
      'English: Clean aromatic whole Nigella Sativa seeds for daily morning wellness, pickles, naan, and traditional home remedies.\n\nاردو: صاف اور خوشبودار ثابت کلونجی کے بیج۔ صبح نہار منہ استعمال، اچار، نان اور روایتی گھریلو نسخوں کے لیے خالص انتخاب۔',
    price: 360, stock: 75, badge: '', weight: '250g', isFeatured: false, rating: 4.9, numReviews: 30,
    images: ['/uploads/product-ispaghol.jpg'],
    benefits: [
      'Pure Sunnah wellness seed | روزمرہ صحت کے لیے مبارک بیج',
      'Supports digestion & immunity | ہاضمے اور قوتِ مدافعت میں مددگار',
      'Essential for pickles & naan | اچار، نان اور سالن کی خوشبو کے لیے ضروری',
    ],
    usage:
      'English: Chew 7–10 seeds with warm water in the morning, or sprinkle over bread and pickles.\nاردو: صبح نہار منہ 7 سے 10 دانے پانی کے ساتھ لیں یا روٹی اور اچار میں شامل کریں۔',
    ingredients: 'English: 100% Pure Whole Black Seeds (Nigella Sativa).\nاردو: 100 فیصد خالص ثابت کلونجی۔',
  },
  {
    categorySlug: 'seeds-spices',
    name: 'Desi Fennel Seeds / Saunf (دیسی سونف) - 250g',
    description:
      'English: Fragrant sweet green desi fennel seeds perfect after meals for fresh breath, lighter digestion, soothing tea, and cooling drinks.\n\nاردو: تازہ اور میٹھی خوشبو والی دیسی سونف۔ کھانے کے بعد ہاضمے، منہ کی تازگی اور قہوے کے لیے ہر گھر کی ضرورت۔',
    price: 350, stock: 70, badge: '', weight: '250g', isFeatured: false, rating: 4.8, numReviews: 24,
    images: ['/uploads/product-ispaghol.jpg'],
    benefits: [
      'Freshens breath naturally | سانس میں قدرتی تازگی پیدا کرتی ہے',
      'Helps relieve gas & heaviness | گیس اور بھاری پن کم کرنے میں مددگار',
      'Lovely aromatic herbal tea | خوشبودار قہوے کے لیے بہترین',
    ],
    usage:
      'English: Chew 1/2 teaspoon after meals or boil 1 teaspoon in water for refreshing saunf tea.\nاردو: کھانے کے بعد آدھا چمچ چبائیں یا ایک چمچ پانی میں ابال کر قہوہ بنائیں۔',
    ingredients: 'English: 100% Pure Whole Fennel Seeds.\nاردو: 100 فیصد خالص دیسی سونف۔',
  },
  {
    categorySlug: 'seeds-spices',
    name: 'Desi Ajwain / Carom Seeds (دیسی اجوائن) - 200g',
    description:
      'English: Strong aromatic carom seeds traditionally kept in every Pakistani kitchen for instant digestive comfort, parathas, and herbal kahwa.\n\nاردو: تیز خوشبو والی خالص دیسی اجوائن۔ بدہضمی، پیٹ درد، گیس، پراٹھوں اور ہربل قہوے کے لیے بہترین۔',
    price: 290, stock: 65, badge: '', weight: '200g', isFeatured: false, rating: 4.7, numReviews: 20,
    images: ['/uploads/product-ispaghol.jpg'],
    benefits: [
      'Quick comfort for gas & bloating | گیس اور بدہضمی میں فوری آرام دہ',
      'Adds rich aroma to cooking | پکوڑوں، پراٹھوں اور کھانوں میں ذائقہ بڑھاتی ہے',
      'Great with black salt & warm water | نیم گرم پانی اور کالے نمک کے ساتھ مفید',
    ],
    usage:
      'English: Take 1/2 teaspoon with a pinch of black salt and warm water after heavy meals.\nاردو: بھاری کھانے کے بعد آدھا چمچ اجوائن چٹکی کالے نمک اور نیم گرم پانی کے ساتھ لیں۔',
    ingredients: 'English: 100% Pure Whole Carom Seeds (Ajwain).\nاردو: 100 فیصد خالص دیسی اجوائن۔',
  },
  {
    categorySlug: 'seeds-spices',
    name: 'Pumpkin & Sunflower Seeds Mix (کدو اور سورج مکھی کے بیج) - 250g',
    description:
      'English: Crunchy raw protein-rich seed blend packed with zinc, magnesium, and healthy fats for daily snacking, salads, and energy bowls.\n\nاردو: زنک، میگنیشیم اور قدرتی پروٹین سے بھرپور کدو اور سورج مکھی کے بیجوں کا مکس۔ سلاد اور صحت مند اسنیک کے لیے بہترین۔',
    price: 620, stock: 40, badge: 'New', weight: '250g', isFeatured: false, rating: 4.8, numReviews: 16,
    images: ['/uploads/product-ispaghol.jpg'],
    benefits: [
      'Rich in zinc & magnesium | زنک اور میگنیشیم سے بھرپور',
      'Healthy crunchy everyday snack | روزانہ کا صحت مند کرنچی اسنیک',
      'Supports energy & heart health | توانائی اور دل کی صحت میں معاون',
    ],
    usage:
      'English: Enjoy 1–2 tablespoons raw or lightly roasted, or sprinkle over salads, yogurt, and oatmeal.\nاردو: ایک سے دو چمچ کچے یا ہلکے بھون کر کھائیں، یا سلاد اور دہی پر چھڑک کر استعمال کریں۔',
    ingredients: 'English: Raw Pumpkin Seeds (Pepitas) & Sunflower Seeds.\nاردو: خالص کدو کے بیج اور سورج مکھی کے بیج۔',
  },

  // ===================== 4. ORGANIC HONEY & SUNNAH FOODS (5) =====================
  {
    categorySlug: 'organic-honey',
    name: 'Pure Wildflower Organic Honey (جنگلی پھولوں کا شہد) - 500g',
    description:
      'English: Raw, unfiltered wildflower honey collected from natural valleys. Unheated and packed with natural enzymes, flavor, and antioxidants.\n\nاردو: قدرتی وادیوں کے جنگلی پھولوں سے جمع کیا گیا خالص اور کچا شہد۔ بغیر کسی چینی یا گرم کیے محفوظ قدرتی غذائیت۔',
    price: 950, stock: 25, badge: 'New', weight: '500g', isFeatured: true, rating: 4.9, numReviews: 54,
    images: ['/uploads/product-honey.jpg'],
    benefits: [
      'Natural energy booster | قدرتی توانائی کا بہترین ذریعہ',
      'Soothes sore throat & cough | گلے کی خراش اور کھانسی میں آرام دہ',
      '100% raw & unfiltered | 100 فیصد خالص اور بغیر فلٹر کے',
    ],
    usage:
      'English: Take 1–2 tablespoons daily in lukewarm water with lemon, tea, or over breakfast.\nاردو: روزانہ 1 سے 2 چمچ نیم گرم پانی اور لیموں کے ساتھ، یا ناشتے میں استعمال کریں۔',
    ingredients: 'English: 100% Pure Raw Wildflower Honey.\nاردو: 100 فیصد خالص جنگلی پھولوں کا شہد۔',
  },
  {
    categorySlug: 'organic-honey',
    name: 'Premium Sidr (Beri) Honey (خالص بیری / سدر شہد) - 500g',
    description:
      'English: Authentic monofloral Sidr (Beri) honey prized for its thick golden texture, rich aroma, and traditional restorative value.\n\nاردو: اعلیٰ معیار کا گاڑھا، خوشبودار اور خالص بیری (سدر) شہد۔ قوتِ مدافعت، کمزوری اور روزمرہ توانائی کے لیے بہترین۔',
    price: 2200, stock: 18, badge: 'Best Seller', weight: '500g', isFeatured: true, rating: 5.0, numReviews: 41,
    images: ['/uploads/product-honey.jpg'],
    benefits: [
      'Rich traditional superfood | قدیم اور قیمتی قدرتی غذا',
      'Supports strong immunity | قوتِ مدافعت بڑھانے میں معاون',
      'Thick texture & zero added sugar | گاڑھا خالص شہد، بغیر چینی کے',
    ],
    usage:
      'English: Take 1 teaspoon on an empty stomach every morning for best traditional benefits.\nاردو: بہترین فائدے کے لیے روزانہ صبح نہار منہ ایک چمچ کھائیں۔',
    ingredients: 'English: 100% Pure Raw Sidr (Beri) Honey.\nاردو: 100 فیصد خالص بیری (سدر) کا شہد۔',
  },
  {
    categorySlug: 'organic-honey',
    name: 'Authentic Ajwa Dates (عجوہ کھجور مدینہ منورہ) - 500g',
    description:
      'English: Soft, naturally sweet Ajwa dates sourced from Madinah. Packed with fiber, potassium, and minerals—ideal for Sunnah mornings and Ramzan.\n\nاردو: مدینہ منورہ کی نرم، میٹھی اور خالص عجوہ کھجور۔ فائبر اور منرلز سے بھرپور، صبح کی سنت اور رمضان کے لیے بہترین۔',
    price: 1850, stock: 25, badge: 'Best Seller', weight: '500g', isFeatured: true, rating: 5.0, numReviews: 39,
    images: ['/uploads/product-ajwa-dates.jpg'],
    benefits: [
      'Authentic Madinah quality | مدینہ منورہ کا معیاری انتخاب',
      'Natural energy & mineral boost | فوری قدرتی توانائی اور منرلز',
      'No glaze or added syrup | بغیر کسی شربت یا چینی کے',
    ],
    usage:
      'English: Enjoy 3, 5, or 7 dates in the morning with water or milk.\nاردو: صبح ناشتے سے پہلے 3، 5 یا 7 کھجوریں پانی یا دودھ کے ساتھ کھائیں۔',
    ingredients: 'English: 100% Natural Ajwa Dates.\nاردو: 100 فیصد خالص عجوہ کھجور۔',
  },
  {
    categorySlug: 'organic-honey',
    name: 'Raw Honey & Kalonji Wellness Combo (شہد اور کلونجی کمبو)',
    description:
      'English: Signature Sunnah immunity combo pairing 500g raw wildflower honey with 100ml cold-pressed Kalonji oil at a special bundle price.\n\nاردو: 500 گرام خالص جنگلی شہد اور 100 ملی لیٹر کلونجی تیل کا خصوصی کمبو پیک۔ روزمرہ صحت اور تحفے کے لیے بہترین۔',
    price: 1290, stock: 22, badge: 'Sale', weight: '500g + 100ml', isFeatured: false, rating: 4.9, numReviews: 27,
    images: ['/uploads/product-honey.jpg'],
    benefits: [
      'Special combo savings | کمبو پیک میں خاص بچت',
      'Daily immunity & energy duo | روزانہ قوتِ مدافعت کا بہترین جوڑ',
      'Thoughtful family wellness gift | گھر والوں کے لیے خوبصورت تحفہ',
    ],
    usage:
      'English: Mix 1 teaspoon honey with 1/2 teaspoon Kalonji oil in lukewarm water every morning.\nاردو: روزانہ صبح ایک چمچ شہد اور آدھا چمچ کلونجی تیل نیم گرم پانی میں ملا کر لیں۔',
    ingredients: 'English: Raw Wildflower Honey + Cold-Pressed Kalonji Oil.\nاردو: خالص جنگلی شہد اور کلونجی کا خالص تیل۔',
  },
  {
    categorySlug: 'organic-honey',
    name: 'Organic Talbina / Barley Mix (تلبینہ جو کا دلیہ) - 400g',
    description:
      'English: Wholesome traditional Sunnah porridge made from roasted whole barley blended with crushed almonds and natural dates.\n\nاردو: خالص بھنے ہوئے جو، پسے بادام اور کھجور سے تیار کردہ روایتی تلبینہ۔ دل کے سکون، کمزوری اور بچوں کے ناشتے کے لیے بہترین۔',
    price: 580, stock: 38, badge: 'New', weight: '400g', isFeatured: false, rating: 4.8, numReviews: 21,
    images: ['/uploads/product-ashwagandha.jpg'],
    benefits: [
      'Comforting & easy to digest | معدے پر ہلکا اور آسانی سے ہضم ہونے والا',
      'Nutritious for kids & elders | بچوں اور بزرگوں دونوں کے لیے طاقتور',
      'Traditional barley wellness meal | سنتِ نبویؐ کی غذائیت سے بھرپور ناشتہ',
    ],
    usage:
      'English: Cook 3 tablespoons in 1 cup of milk for 5–7 minutes on low heat; sweeten with honey if desired.\nاردو: 3 چمچ ایک کپ دودھ میں 5 سے 7 منٹ ہلکی آنچ پر پکائیں، حسبِ ذائقہ شہد ملا کر کھائیں۔',
    ingredients: 'English: Whole Barley Flour, Crushed Almonds, Date Powder, Green Cardamom.\nاردو: خالص جو کا آٹا، بادام، کھجور پاؤڈر اور سبز الائچی۔',
  },

  // ===================== 5. DRY FRUITS & NUTS (5) =====================
  {
    categorySlug: 'dry-fruits',
    name: 'Kashmiri Walnut Kernels / Akhrot Giri (کشمیری اخروٹ گری) - 250g',
    description:
      'English: Fresh light-colored Kashmiri walnut halves rich in Omega-3 brain-healthy fats. Crisp, natural taste with zero preservatives.\n\nاردو: تازہ اور سفید کشمیری اخروٹ کی گری۔ اومیگا تھری سے بھرپور، دماغی طاقت اور سردیوں کی سوغات کے لیے بہترین۔',
    price: 920, stock: 30, badge: 'Best Seller', weight: '250g', isFeatured: false, rating: 4.9, numReviews: 25,
    images: ['/uploads/product-ispaghol.jpg'],
    benefits: [
      'Rich in brain-healthy Omega-3 | دماغی صحت کے لیے اومیگا تھری سے بھرپور',
      'Fresh crunchy light halves | تازہ، کرکری اور معیاری گری',
      'Zero salt or oil added | بغیر نمک یا تیل کے خالص',
    ],
    usage:
      'English: Enjoy 2–3 walnut halves daily as a snack, soaked overnight, or in desserts.\nاردو: روزانہ 2 سے 3 گریاں صبح کھائیں، رات کو بھگو کر یا میٹھوں میں استعمال کریں۔',
    ingredients: 'English: 100% Pure Kashmiri Walnut Kernels.\nاردو: 100 فیصد خالص کشمیری اخروٹ گری۔',
  },
  {
    categorySlug: 'dry-fruits',
    name: 'Sweet Desi Almonds / Badam Giri (دیسی بادام گری) - 250g',
    description:
      'English: Naturally sweet whole almond kernels packed with Vitamin E, healthy protein, and energy for students, families, and daily fitness.\n\nاردو: خالص میٹھے بادام کی گری جو وٹامن ای، پروٹین اور توانائی سے بھرپور ہے۔ طلباء، بچوں اور روزمرہ صحت کے لیے بہترین۔',
    price: 890, stock: 36, badge: 'Best Seller', weight: '250g', isFeatured: false, rating: 4.8, numReviews: 31,
    images: ['/uploads/product-ispaghol.jpg'],
    benefits: [
      'Supports memory & daily focus | حافظے اور توجہ کے لیے مفید',
      'Rich in Vitamin E & protein | وٹامن ای اور پروٹین کا اچھا ذریعہ',
      'Naturally sweet, no roasting oil | قدرتی میٹھے اور خالص',
    ],
    usage:
      'English: Soak 5–7 almonds overnight, peel in the morning, and eat for breakfast or blend in milk.\nاردو: 5 سے 7 بادام رات کو بھگو کر صبح چھیل کر کھائیں یا دودھ میں گرائنڈ کر کے پئیں۔',
    ingredients: 'English: 100% Pure Sweet Almond Kernels.\nاردو: 100 فیصد خالص دیسی بادام گری۔',
  },
  {
    categorySlug: 'dry-fruits',
    name: 'Organic Dried Figs / Anjeer (قدرتی انجیر) - 250g',
    description:
      'English: Soft sun-dried organic figs naturally rich in fiber, calcium, and iron. Great for digestion, winter energy, and soaked milk drinks.\n\nاردو: نرم اور دھوپ میں خشک کی گئی خالص انجیر۔ فائبر، کیلشیم اور آئرن سے بھرپور، قبض، کمزوری اور ہاضمے کے لیے مفید۔',
    price: 1150, stock: 24, badge: 'New', weight: '250g', isFeatured: false, rating: 4.8, numReviews: 18,
    images: ['/uploads/product-ajwa-dates.jpg'],
    benefits: [
      'High fiber for gut comfort | فائبر کی بدولت ہاضمے اور قبض میں مفید',
      'Naturally rich in iron & calcium | قدرتی آئرن اور کیلشیم کا ذریعہ',
      'Soft & naturally sweet | نرم اور قدرتی مٹھاس والی',
    ],
    usage:
      'English: Soak 2 figs in water or warm milk overnight and eat in the morning.\nاردو: 2 انجیر رات کو پانی یا دودھ میں بھگو کر صبح کھائیں۔',
    ingredients: 'English: 100% Sun-Dried Organic Figs.\nاردو: 100 فیصد خالص خشک انجیر۔',
  },
  {
    categorySlug: 'dry-fruits',
    name: 'Green Raisins / Kishmish (سبز کشمش) - 250g',
    description:
      'English: Plump naturally sweet green raisins perfect for quick energy, iron intake, soaked morning drinks, kheer, and pulao.\n\nاردو: تازہ اور میٹھی سبز کشمش۔ فوری توانائی، خون کی کمی میں غذائی معاونت، کھیر اور پلاؤ کے لیے بہترین۔',
    price: 420, stock: 45, badge: '', weight: '250g', isFeatured: false, rating: 4.7, numReviews: 16,
    images: ['/uploads/product-ajwa-dates.jpg'],
    benefits: [
      'Quick natural energy snack | فوری قدرتی توانائی کا ذریعہ',
      'Source of natural iron & fiber | قدرتی آئرن اور فائبر سے بھرپور',
      'Ideal for soaked raisin water | بھگوئی ہوئی کشمش کے پانی کے لیے بہترین',
    ],
    usage:
      'English: Enjoy a small handful daily, soak overnight, or add to desserts and rice dishes.\nاردو: روزانہ تھوڑی مقدار میں کھائیں، رات کو بھگو کر استعمال کریں یا کھیر/پلاؤ میں ڈالیں۔',
    ingredients: 'English: 100% Pure Dried Green Raisins.\nاردو: 100 فیصد خالص سبز کشمش۔',
  },
  {
    categorySlug: 'dry-fruits',
    name: 'Char Maghaz / Four Melon Seeds (چار مغز) - 200g',
    description:
      'English: Traditional Pakistani blend of four cooling melon and gourd seeds. Popular for summer sardai, brain tonics, milkshakes, and desserts.\n\nاردو: چار قدرتی بیجوں کا روایتی مکس۔ گرمیوں کی سردائی، بادام شربت، دماغی طاقت اور میٹھوں کے لیے ہر گھر کی پسند۔',
    price: 680, stock: 34, badge: '', weight: '200g', isFeatured: false, rating: 4.8, numReviews: 22,
    images: ['/uploads/product-ispaghol.jpg'],
    benefits: [
      'Traditional cooling brain blend | روایتی ٹھنڈک بخش دماغی مکس',
      'Ideal for summer sardai & shakes | گرمیوں کی سردائی اور ملک شیک کے لیے بہترین',
      'Rich in healthy plant fats | صحت مند قدرتی چکنائی سے بھرپور',
    ],
    usage:
      'English: Soak 1 tablespoon with almonds overnight and blend into chilled milk or warm winter halwas.\nاردو: ایک چمچ بادام کے ساتھ رات بھر بھگو کر دودھ میں شیک بنائیں یا حلوے میں استعمال کریں۔',
    ingredients: 'English: Watermelon, Cantaloupe, Cucumber & Pumpkin Seed Kernels.\nاردو: تربوز، خربوزہ، کھیرا اور کدو کے خالص مغز۔',
  },

  // ===================== 6. HERBAL TEAS & KAHWA (4) =====================
  {
    categorySlug: 'herbal-teas',
    name: 'Peshawari Green Tea / Sabz Kahwa (پشاوری سبز قہوہ) - 150g',
    description:
      'English: Authentic fragrant Peshawari green tea blended with green cardamom for post-meal digestion, warmth, and refreshing lightness.\n\nاردو: خوشبودار پشاوری سبز قہوہ اور سبز الائچی۔ کھانے کے بعد ہاضمے، بھاری پن اور تازگی کے لیے بہترین روایتی قہوہ۔',
    price: 420, stock: 50, badge: 'Best Seller', weight: '150g', isFeatured: false, rating: 4.9, numReviews: 34,
    images: ['/uploads/product-ashwagandha.jpg'],
    benefits: [
      'Aids post-meal digestion | کھانے کے بعد ہاضمے میں بہترین معاون',
      'Light refreshing aroma | ہلکی اور خوشبودار تازگی',
      'Rich in natural tea antioxidants | قدرتی اینٹی آکسیڈنٹس سے بھرپور',
    ],
    usage:
      'English: Steep 1 teaspoon in boiling water for 3 minutes, add lemon or honey if desired.\nاردو: ایک چمچ ابلتے پانی میں 3 منٹ دم کریں، چاہیں تو لیموں یا شہد شامل کریں۔',
    ingredients: 'English: Whole Green Tea Leaves & Green Cardamom.\nاردو: خالص سبز چائے کے پتے اور سبز الائچی۔',
  },
  {
    categorySlug: 'herbal-teas',
    name: 'Dried Hibiscus Flowers / Gurhal Tea (گڑھل پھول کی چائے) - 100g',
    description:
      'English: Vibrant caffeine-free dried hibiscus petals with a tangy berry-like taste. Enjoy hot or iced for antioxidant refreshment.\n\nاردو: کیفین سے پاک خوش رنگ گڑھل کے پھولوں کی چائے۔ ہلکے کھٹے میٹھے ذائقے کے ساتھ ٹھنڈی یا گرم دونوں طرح مزیدار۔',
    price: 480, stock: 30, badge: 'New', weight: '100g', isFeatured: false, rating: 4.7, numReviews: 15,
    images: ['/uploads/product-ashwagandha.jpg'],
    benefits: [
      '100% caffeine-free herbal tea | کیفین سے مکمل پاک ہربل چائے',
      'Rich in Vitamin C & antioxidants | وٹامن سی اور اینٹی آکسیڈنٹس سے بھرپور',
      'Delicious hot or iced | گرم اور ٹھنڈے دونوں انداز میں لاجواب',
    ],
    usage:
      'English: Steep 1 tablespoon of petals in hot water for 5–7 minutes; strain and add honey.\nاردو: ایک چمچ پھول گرم پانی میں 5 سے 7 منٹ دم کر کے چھان لیں اور حسبِ ذائقہ شہد ملائیں۔',
    ingredients: 'English: 100% Dried Hibiscus Sabdariffa Petals.\nاردو: 100 فیصد خشک گڑھل کے پھول۔',
  },
  {
    categorySlug: 'herbal-teas',
    name: 'Chamomile Flowers / Baboona Tea (بابونہ پھول کی چائے) - 50g',
    description:
      'English: Gentle whole dried chamomile flowers with a calming apple-like aroma. Beloved bedtime tea for relaxing mind and body.\n\nاردو: خالص خشک بابونہ کے پھول۔ رات سونے سے پہلے ذہنی سکون، تھکاوٹ اتارنے اور پرسکون نیند کے لیے بہترین چائے۔',
    price: 550, stock: 28, badge: '', weight: '50g', isFeatured: false, rating: 4.8, numReviews: 19,
    images: ['/uploads/product-ashwagandha.jpg'],
    benefits: [
      'Calming caffeine-free bedtime tea | رات کو پرسکون نیند کے لیے آرام دہ چائے',
      'Gentle on the stomach | معدے کے لیے ہلکی اور سکون بخش',
      'Whole fragrant blossoms | ثابت خوشبودار پھول',
    ],
    usage:
      'English: Steep 1 teaspoon of flowers in hot water for 5 minutes before bedtime; strain and sip warm.\nاردو: رات سونے سے پہلے ایک چمچ گرم پانی میں 5 منٹ دم کر کے چھان کر پئیں۔',
    ingredients: 'English: 100% Pure Dried Chamomile Flowers.\nاردو: 100 فیصد خالص خشک بابونہ پھول۔',
  },
  {
    categorySlug: 'herbal-teas',
    name: 'Ginger, Lemongrass & Cinnamon Kahwa (ادرک، لیمن گراس قہوہ) - 100g',
    description:
      'English: Warming aromatic herbal blend made from sun-dried ginger, lemongrass, and true cinnamon for cozy winter evenings and seasonal comfort.\n\nاردو: خشک ادرک، لیمن گراس اور دار چینی کا خوشبودار قہوہ۔ سردیوں کی شاموں، گلے کی تازگی اور جسم کی گرمائش کے لیے بہترین۔',
    price: 460, stock: 35, badge: '', weight: '100g', isFeatured: false, rating: 4.8, numReviews: 17,
    images: ['/uploads/product-ashwagandha.jpg'],
    benefits: [
      'Warming seasonal comfort blend | موسمی سردی اور کھانسی میں آرام دہ',
      'Supports comfortable digestion | ہاضمے کو بہتر بناتا ہے',
      'Zero artificial flavors | بغیر کسی مصنوعی خوشبو کے',
    ],
    usage:
      'English: Simmer 1 teaspoon in 1.5 cups of water for 5 minutes, strain, and sweeten with raw honey.\nاردو: ایک چمچ ڈیڑھ کپ پانی میں 5 منٹ ابال کر چھان لیں اور خالص شہد ملا کر پئیں۔',
    ingredients: 'English: Dried Ginger, Lemongrass, Cinnamon Bark.\nاردو: خشک ادرک (سونٹھ)، لیمن گراس اور دار چینی۔',
  },

  // ===================== 7. NATURAL RESINS, GUMS & REMEDIES (5) =====================
  {
    categorySlug: 'natural-remedies',
    name: 'Pure Himalayan Shilajit / Salajeet (خالص ہمالیائی سلاجیت) - 20g',
    description:
      'English: Purified resinous Shilajit sourced from high Himalayan mountains. Naturally rich in Fulvic Acid and trace minerals for vitality and stamina.\n\nاردو: ہمالیائی پہاڑوں سے حاصل کردہ خالص اور صاف سلاجیت ریزن۔ جسمانی توانائی، تھکاوٹ اور سردیوں کی طاقت کے لیے مشہور۔',
    price: 1650, stock: 20, badge: 'Best Seller', weight: '20g', isFeatured: true, rating: 4.9, numReviews: 45,
    images: ['/uploads/product-kalonji-oil.jpg'],
    benefits: [
      'Rich in Fulvic Acid & minerals | فلوک ایسڈ اور قدرتی منرلز سے بھرپور',
      'Supports stamina & daily vigor | جسمانی طاقت اور چستی میں معاون',
      'Purified & lab-screened resin | صاف اور خالص ریزن',
    ],
    usage:
      'English: Dissolve a pea-sized amount (about 250–300mg) in warm milk or water once daily.\nاردو: روزانہ چنے کے برابر مقدار نیم گرم دودھ یا پانی میں گھول کر پئیں۔',
    ingredients: 'English: 100% Purified Himalayan Shilajit Resin.\nاردو: 100 فیصد خالص ہمالیائی سلاجیت۔',
  },
  {
    categorySlug: 'natural-remedies',
    name: 'Pure Gond Katira / Tragacanth Gum (خالص گوند کتیرا) - 150g',
    description:
      'English: Cooling crystalline natural gum that swells into a soft jelly when soaked. Classic Pakistani summer coolant for shakes and sharbats.\n\nاردو: خالص گوند کتیرا جو پانی میں بھگونے پر نرم جیلی بن جاتا ہے۔ گرمیوں میں جسم کو ٹھنڈک دینے کے لیے شربت اور دودھ میں بے مثال۔',
    price: 490, stock: 42, badge: '', weight: '150g', isFeatured: false, rating: 4.8, numReviews: 26,
    images: ['/uploads/product-ispaghol.jpg'],
    benefits: [
      'Natural summer body coolant | گرمیوں میں جسم کو ٹھنڈک پہنچاتا ہے',
      'Swells softly in water & milk | پانی یا دودھ میں بہترین جیلی بناتا ہے',
      'Great with Rooh Afza & basil seeds | تخمِ ملنگا اور شربت کے ساتھ لاجواب',
    ],
    usage:
      'English: Soak 1/2 teaspoon overnight in a glass of water; mix the jelly into chilled milk, lemonade, or sharbat.\nاردو: آدھا چمچ رات بھر پانی میں بھگوئیں، صبح ٹھنڈے دودھ، لیموں پانی یا شربت میں ملا کر پئیں۔',
    ingredients: 'English: 100% Pure Tragacanth Gum (Gond Katira).\nاردو: 100 فیصد خالص گوند کتیرا۔',
  },
  {
    categorySlug: 'natural-remedies',
    name: 'Desi Kikar Gond / Babool Gum (دیسی کیکر گوند) - 200g',
    description:
      'English: Pure golden acacia gum traditionally roasted in desi ghee for winter panjiri, laddoos, back comfort, and postpartum nutrition.\n\nاردو: خالص دیسی کیکر (ببول) کی گوند۔ سردیوں کی پنجیری، گوند کے لڈو، کمر کی مضبوطی اور طاقتور خوراک کے لیے بہترین۔',
    price: 540, stock: 36, badge: '', weight: '200g', isFeatured: false, rating: 4.8, numReviews: 21,
    images: ['/uploads/product-ispaghol.jpg'],
    benefits: [
      'Classic ingredient for winter panjiri | سردیوں کی پنجیری اور لڈوؤں کی جان',
      'Traditionally supports bone & back strength | ہڈیوں اور کمر کی مضبوطی کے لیے روایتی غذا',
      'Clean golden edible crystals | صاف اور خالص سنہری دانے',
    ],
    usage:
      'English: Fry lightly in desi ghee until puffed, crush, and mix into panjiri, halwa, or laddoos.\nاردو: دیسی گھی میں ہلکی فرائی کر کے پیس لیں اور پنجیری، حلوے یا لڈو میں ملائیں۔',
    ingredients: 'English: 100% Pure Edible Acacia Gum (Gond).\nاردو: 100 فیصد خالص دیسی کیکر کی گوند۔',
  },
  {
    categorySlug: 'natural-remedies',
    name: 'Unfiltered Apple Cider Vinegar (دیسی سیب کا سرکہ) - 500ml',
    description:
      'English: Raw unfiltered apple cider vinegar with "The Mother". Popular for morning detox drinks, digestion, salads, and scalp rinse.\n\nاردو: بغیر فلٹر کا خالص دیسی سیب کا سرکہ ("مدر" سمیت)۔ ہاضمے، وزن کے توازن، سلاد اور بالوں کی صفائی کے لیے مفید۔',
    price: 490, stock: 45, badge: 'New', weight: '500ml', isFeatured: false, rating: 4.7, numReviews: 23,
    images: ['/uploads/cat-essential-oils.jpg'],
    benefits: [
      'Raw with natural Mother cultures | قدرتی "مدر" سمیت خالص سرکہ',
      'Supports digestion & salad dressing | ہاضمے اور سلاد ڈریسنگ کے لیے بہترین',
      'No artificial vinegar essence | بغیر کسی مصنوعی ایسنس کے',
    ],
    usage:
      'English: Always dilute 1 tablespoon in a full glass of water before drinking. Never drink undiluted.\nاردو: کبھی بھی خالی نہ پئیں۔ ہمیشہ ایک چمچ سرکہ پورے گلاس پانی میں ملا کر استعمال کریں۔',
    ingredients: 'English: 100% Naturally Fermented Raw Apple Cider Vinegar.\nاردو: 100 فیصد قدرتی سیب کا خالص سرکہ۔',
  },
  {
    categorySlug: 'natural-remedies',
    name: 'Himalayan Pink Salt / Sendha Namak (ہمالیائی گلابی نمک) - 1kg',
    description:
      'English: Pure unrefined Himalayan pink rock salt rich in natural trace minerals. Clean flavor for everyday cooking, fasting, and warm gargles.\n\nاردو: پہاڑی کانوں سے نکلا ہوا خالص ہمالیائی گلابی نمک (سیندھا نمک)۔ قدرتی منرلز سے بھرپور، کھانوں اور غراروں کے لیے بہترین۔',
    price: 180, stock: 100, badge: '', weight: '1kg', isFeatured: false, rating: 4.9, numReviews: 40,
    images: ['/uploads/product-ispaghol.jpg'],
    benefits: [
      'Pure unrefined rock salt | خالص اور غیر ریفائنڈ پہاڑی نمک',
      'Contains natural trace minerals | قدرتی منرلز پر مشتمل',
      'Zero anti-caking chemicals | بغیر کسی کیمیکل یا ملاوٹ کے',
    ],
    usage:
      'English: Use daily in place of table salt for cooking, lemon water, or warm saltwater gargles.\nاردو: روزمرہ کھانوں، لیموں پانی اور گلے کے غراروں میں عام نمک کی جگہ استعمال کریں۔',
    ingredients: 'English: 100% Pure Himalayan Pink Rock Salt.\nاردو: 100 فیصد خالص ہمالیائی گلابی نمک۔',
  },

  // ===================== 8. SKINCARE, HAIR & WELLNESS (5) =====================
  {
    categorySlug: 'skin-hair-care',
    name: 'Pure Ark-e-Gulab / Rose Water (خالص عرقِ گلاب) - 200ml',
    description:
      'English: Steam-distilled fresh red rose water with zero alcohol or perfume. Perfect natural skin toner, eye refresher, and face pack mixer.\n\nاردو: تازہ گلاب کی پتیوں سے کشید کیا گیا خالص عرقِ گلاب۔ چہرے کے ٹونر، آنکھوں کی تازگی اور ابٹن/ملتانی مٹی مکس کرنے کے لیے بہترین۔',
    price: 290, stock: 60, badge: 'Best Seller', weight: '200ml', isFeatured: false, rating: 4.9, numReviews: 35,
    images: ['/uploads/cat-essential-oils.jpg'],
    benefits: [
      'Alcohol-free gentle skin toner | الکحل سے پاک قدرتی اسکن ٹونر',
      'Refreshes tired eyes & skin | تھکی ہوئی آنکھوں اور چہرے کو تازگی دیتا ہے',
      'Ideal mixer for face masks | فیس پیک اور ابٹن میں ملانے کے لیے مثالی',
    ],
    usage:
      'English: Spray lightly on face after cleansing, dab with cotton, or mix with Multani Mitti.\nاردو: منہ دھونے کے بعد چہرے پر اسپرے کریں، روئی سے لگائیں یا ملتانی مٹی میں ملا کر استعمال کریں۔',
    ingredients: 'English: 100% Pure Steam-Distilled Rose Petal Water.\nاردو: 100 فیصد خالص عرقِ گلاب۔',
  },
  {
    categorySlug: 'skin-hair-care',
    name: 'Organic Multani Mitti Powder (خالص ملتانی مٹی) - 250g',
    description:
      'English: Super-fine natural Fuller\'s Earth clay that absorbs excess oil, unclogs pores, cools skin, and leaves a fresh matte glow.\n\nاردو: باریک پسی ہوئی خالص ملتانی مٹی۔ چہرے کی اضافی چکنائی، گرمی، مساموں کی صفائی اور قدرتی نکھار کے لیے بہترین۔',
    price: 260, stock: 70, badge: '', weight: '250g', isFeatured: false, rating: 4.8, numReviews: 29,
    images: ['/uploads/product-ashwagandha.jpg'],
    benefits: [
      'Absorbs excess oil & dirt | اضافی چکنائی اور میل صاف کرتی ہے',
      'Cools and brightens dull skin | جلد کو ٹھنڈک اور تازگی دیتی ہے',
      'Super-fine silky texture | نہایت باریک اور ملائم پاؤڈر',
    ],
    usage:
      'English: Mix 2 tablespoons with rose water (oily skin) or milk (dry skin). Apply for 15 minutes and rinse.\nاردو: دو چمچ عرقِ گلاب یا دودھ میں ملا کر 15 منٹ چہرے پر لگائیں اور تازہ پانی سے دھو لیں۔',
    ingredients: 'English: 100% Pure Multani Mitti (Fuller\'s Earth).\nاردو: 100 فیصد خالص ملتانی مٹی۔',
  },
  {
    categorySlug: 'skin-hair-care',
    name: 'Herbal Mehndi / Henna Powder (خالص ہربل مہندی) - 200g',
    description:
      'English: Triple-sifted natural Sojat henna leaf powder with no PPD or chemical dye. Conditions hair, adds rich natural tint, and cools the head.\n\nاردو: بغیر کیمیکل یا مصنوعی رنگ کے خالص ہربل مہندی پاؤڈر۔ بالوں کو قدرتی رنگت، چمک، مضبوطی اور سر کو ٹھنڈک دیتی ہے۔',
    price: 340, stock: 50, badge: '', weight: '200g', isFeatured: false, rating: 4.8, numReviews: 24,
    images: ['/uploads/product-ashwagandha.jpg'],
    benefits: [
      'Zero PPD or harsh dyes | بغیر کسی نقصان دہ کیمیکل یا ڈائی کے',
      'Conditions & adds natural shine | بالوں کو نرم اور چمکدار بناتی ہے',
      'Triple-sifted smooth paste | باریک چھنی ہوئی، آسانی سے گھلنے والی',
    ],
    usage:
      'English: Mix with warm water/tea decoction, rest 2 hours, apply to hair for 1–2 hours, and rinse well.\nاردو: نیم گرم پانی یا چائے کی پتی کے پانی میں گھول کر 2 گھنٹے رکھیں، بالوں پر 1 سے 2 گھنٹے لگا کر دھو لیں۔',
    ingredients: 'English: 100% Pure Dried Henna Leaf Powder (Lawsonia Inermis).\nاردو: 100 فیصد خالص ہربل مہندی۔',
  },
  {
    categorySlug: 'skin-hair-care',
    name: 'Pure White Sandalwood Powder (صندل سفید پاؤڈر) - 50g',
    description:
      'English: Aromatic pure sandalwood powder treasured for cooling ubtans, bridal glow packs, soothing redness, and natural skincare.\n\nاردو: خوشبودار اور خالص صندل سفید پاؤڈر۔ ابٹن، چہرے کے نکھار، گرمی کے دانوں اور قدرتی ٹھنڈک بخش ماسک کے لیے بہترین۔',
    price: 780, stock: 22, badge: 'New', weight: '50g', isFeatured: false, rating: 4.9, numReviews: 14,
    images: ['/uploads/product-ashwagandha.jpg'],
    benefits: [
      'Cooling glow for summer skin | گرمیوں میں جلد کو ٹھنڈک اور نکھار دیتا ہے',
      'Classic ingredient for bridal ubtan | شادی بیاہ کے ابٹن کا خاص جزو',
      'Pleasant natural woody aroma | خالص قدرتی خوشبو',
    ],
    usage:
      'English: Mix 1 teaspoon with rose water and a pinch of turmeric; apply evenly for 15 mins and rinse.\nاردو: ایک چمچ عرقِ گلاب اور چٹکی ہلدی میں ملا کر 15 منٹ لگائیں اور دھو لیں۔',
    ingredients: 'English: 100% Pure White Sandalwood Powder.\nاردو: 100 فیصد خالص صندل سفید پاؤڈر۔',
  },
  {
    categorySlug: 'skin-hair-care',
    name: 'Pure Kashmiri Saffron / Kesar (خالص کشمیری زعفران) - 1g',
    description:
      'English: Hand-picked deep red Kashmiri saffron threads with rich golden color and aroma. Prized for warm milk, kheer, biryani, and glowing skincare.\n\nاردو: ہاتھوں سے چنے ہوئے گہرے سرخ خالص کشمیری زعفران کے ریشے۔ دودھ، کھیر، بریانی اور چہرے کی چمک کے لیے شاہی انتخاب۔',
    price: 1150, stock: 18, badge: 'Best Seller', weight: '1g', isFeatured: true, rating: 5.0, numReviews: 26,
    images: ['/uploads/product-honey.jpg'],
    benefits: [
      'Strong natural color & aroma | گہرا قدرتی رنگ اور لاجواب خوشبو',
      'Classic luxury for milk & desserts | دودھ، کھیر اور بریانی کی شان',
      '100% pure red threads | 100 فیصد خالص سرخ ریشے',
    ],
    usage:
      'English: Soak 3–5 strands in 2 tablespoons of warm milk for 15 minutes before drinking or adding to recipes.\nاردو: 3 سے 5 تاریں دو چمچ نیم گرم دودھ میں 15 منٹ بھگو کر پی لیں یا کھانوں میں شامل کریں۔',
    ingredients: 'English: 100% Pure Kashmiri Saffron Threads (Crocus Sativus).\nاردو: 100 فیصد خالص کشمیری زعفران۔',
  },
];

module.exports = { categories, products };
