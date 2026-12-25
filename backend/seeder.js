const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
dotenv.config();

const connectDB = require('./config/db');
const User = require('./models/User');
const Category = require('./models/Category');
const Product = require('./models/Product');

const categories = [
  { name: 'Essential Oils', slug: 'essential-oils', description: 'Pure cold-pressed and natural essential oils for daily wellness', image: '/uploads/cat-essential-oils.jpg' },
  { name: 'Herbal Powders', slug: 'herbal-powders', description: 'Finely ground organic herbal powders for traditional remedies', image: '/uploads/product-ashwagandha.jpg' },
  { name: 'Seeds & Spices', slug: 'seeds-spices', description: 'Premium quality raw seeds, husks, and spices for digestion & health', image: '/uploads/product-ispaghol.jpg' },
  { name: 'Organic Honey', slug: 'organic-honey', description: 'Raw unfiltered Sidr and wildflower honey from natural farms', image: '/uploads/product-honey.jpg' },
];

const seedDB = async () => {
  await connectDB();
  console.log('🌱 Seeding database...');

  // Clear existing data
  await User.deleteMany({});
  await Category.deleteMany({});
  await Product.deleteMany({});

  // Create admin
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash('admin123', salt);
  const admin = await User.create({
    name: 'Al Rasheed Admin',
    email: 'admin@alrasheedherbals.com',
    password: hashedPassword,
    role: 'admin',
    phone: '+92-300-0000000',
  });
  console.log(`✅ Admin created: ${admin.email}`);

  // Create categories
  const createdCategories = await Category.insertMany(categories);
  console.log(`✅ ${createdCategories.length} categories created`);

  // Create products
  const oilsCat = createdCategories.find(c => c.slug === 'essential-oils');
  const powdersCat = createdCategories.find(c => c.slug === 'herbal-powders');
  const seedsCat = createdCategories.find(c => c.slug === 'seeds-spices');
  const honeyCat = createdCategories.find(c => c.slug === 'organic-honey');

  const products = [
    {
      name: 'Pure Kalonji Oil - 100ml',
      description: 'Cold-pressed black seed oil (Nigella Sativa), traditionally revered as the "Blessed Seed". Rich in Thymoquinone for strong immunity, respiratory wellness, and joint support.',
      price: 450, category: oilsCat._id, stock: 50, badge: 'Best Seller', weight: '100ml', isFeatured: true,
      rating: 4.9, numReviews: 48,
      images: ['/uploads/product-kalonji-oil.jpg'],
      benefits: ['Boosts immunity', 'Anti-inflammatory', 'Supports respiratory health', 'Rich in antioxidants'],
      usage: 'Take 1 teaspoon daily with honey or warm water. Can also be applied topically for hair and skin.',
      ingredients: '100% Pure Cold-Pressed Black Seed Oil (Nigella Sativa)',
    },
    {
      name: 'Ashwagandha Powder - 100g',
      description: 'Premium organic Ashwagandha (Withania Somnifera) root powder. A time-tested adaptogenic herb supporting stress relief, stamina, restful sleep, and hormonal balance.',
      price: 450, category: powdersCat._id, stock: 40, badge: 'Best Seller', weight: '100g', isFeatured: true,
      rating: 4.8, numReviews: 36,
      images: ['/uploads/product-ashwagandha.jpg'],
      benefits: ['Reduces stress & fatigue', 'Boosts daily energy', 'Improves sleep quality', 'Supports hormonal balance'],
      usage: 'Mix 1/2 to 1 teaspoon in warm milk or water before bedtime.',
      ingredients: '100% Organic Ashwagandha Root Powder',
    },
    {
      name: 'Ispaghol Chilka - 100g',
      description: 'Pure Psyllium Husk (Ispaghol Chilka), a gentle natural dietary fiber. Trusted for smooth digestion, constipation relief, gut comfort, and cholesterol balance.',
      price: 450, category: seedsCat._id, stock: 60, badge: '', weight: '100g', isFeatured: true,
      rating: 4.7, numReviews: 29,
      images: ['/uploads/product-ispaghol.jpg'],
      benefits: ['Relieves constipation', 'Supports cholesterol balance', 'Gentle on the stomach', 'Promotes gut health'],
      usage: 'Mix 1–2 teaspoons in a glass of water, milk, or yogurt. Consume immediately.',
      ingredients: '100% Pure Unbleached Psyllium Husk',
    },
    {
      name: 'Ispaghol Chilka Family Pack - 190g',
      description: 'Economy family pack of Pure Psyllium Husk (Ispaghol Chilka). Double the value with the same premium quality natural fiber for daily digestive wellness.',
      price: 750, category: seedsCat._id, stock: 35, badge: 'Sale', weight: '190g', isFeatured: true,
      rating: 4.8, numReviews: 22,
      images: ['/uploads/product-ispaghol.jpg'],
      benefits: ['Value family pack', 'Relieves constipation', 'Helps manage blood sugar', 'Promotes gut regularity'],
      usage: 'Mix 1–2 teaspoons in a glass of water or milk daily.',
      ingredients: '100% Pure Unbleached Psyllium Husk',
    },
    {
      name: 'Pure Wildflower Organic Honey - 500g',
      description: 'Raw, unfiltered wildflower honey sourced directly from natural mountain valleys. Unheated and packed with natural enzymes, minerals, and antioxidants.',
      price: 950, category: honeyCat._id, stock: 25, badge: 'New', weight: '500g', isFeatured: true,
      rating: 4.9, numReviews: 54,
      images: ['/uploads/product-honey.jpg'],
      benefits: ['Natural energy booster', 'Soothes sore throat', 'Antibacterial properties', 'Rich in raw enzymes'],
      usage: 'Enjoy 1–2 tablespoons daily in warm water with lemon, tea, or drizzle over breakfast.',
      ingredients: '100% Pure Raw Unfiltered Wildflower Honey',
    },
    {
      name: 'Premium Sidr (Beri) Honey - 500g',
      description: 'Authentic monofloral Sidr (Beri) honey prized across South Asia for its rich caramel aroma, thick golden texture, and exceptional restorative properties.',
      price: 2200, category: honeyCat._id, stock: 18, badge: 'Best Seller', weight: '500g', isFeatured: true,
      rating: 5.0, numReviews: 41,
      images: ['/uploads/product-honey.jpg'],
      benefits: ['Supports strong immunity', 'Aids digestion & healing', 'Rich traditional superfood', 'Zero added sugar'],
      usage: 'Take 1 teaspoon on an empty stomach every morning for best benefits.',
      ingredients: '100% Pure Raw Sidr (Beri) Honey',
    },
    {
      name: 'Cold-Pressed Almond (Badam) Oil - 100ml',
      description: '100% pure sweet almond oil extracted without heat or chemicals. Ideal for brain nourishment, glowing skin, deep hair conditioning, and baby massage.',
      price: 680, category: oilsCat._id, stock: 32, badge: 'New', weight: '100ml', isFeatured: true,
      rating: 4.8, numReviews: 19,
      images: ['/uploads/cat-essential-oils.jpg'],
      benefits: ['Nourishes skin & hair', 'Rich in Vitamin E', 'Supports memory & vitality', 'Gentle for daily massage'],
      usage: 'Apply gently to scalp/skin or add 1 teaspoon to warm milk at night.',
      ingredients: '100% Pure Cold-Pressed Sweet Almond Oil',
    },
    {
      name: 'Pure Kalonji Oil Value Pack - 250ml',
      description: 'Large household bottle of fresh cold-pressed Nigella Sativa oil. Great savings for families who use Kalonji oil daily for immunity and hair care.',
      price: 980, category: oilsCat._id, stock: 20, badge: 'Sale', weight: '250ml', isFeatured: false,
      rating: 4.9, numReviews: 15,
      images: ['/uploads/product-kalonji-oil.jpg'],
      benefits: ['Family savings pack', 'Boosts natural immunity', 'Promotes thick hair', 'Cold-pressed freshness'],
      usage: 'Take 1 teaspoon daily with honey or massage gently into scalp twice weekly.',
      ingredients: '100% Pure Cold-Pressed Black Seed Oil (Nigella Sativa)',
    },
    {
      name: 'Organic Haldi (Turmeric) Powder - 200g',
      description: 'Single-origin organic turmeric root powder ground in small batches to preserve vibrant golden color and high Curcumin potency for cooking and golden milk.',
      price: 380, category: powdersCat._id, stock: 80, badge: 'Best Seller', weight: '200g', isFeatured: true,
      rating: 4.7, numReviews: 33,
      images: ['/uploads/product-ashwagandha.jpg'],
      benefits: ['High Curcumin content', 'Anti-inflammatory support', 'Supports joint comfort', 'Natural antioxidant'],
      usage: 'Use in everyday cooking or whisk 1/2 teaspoon into warm milk with a pinch of black pepper.',
      ingredients: '100% Pure Organic Turmeric Root Powder',
    },
    {
      name: 'Moringa Leaf Powder - 150g',
      description: 'Nutrient-dense shade-dried Moringa (Sohanjana) leaf powder packed with natural iron, calcium, vitamins A & C, and plant protein for everyday vitality.',
      price: 520, category: powdersCat._id, stock: 45, badge: 'New', weight: '150g', isFeatured: false,
      rating: 4.6, numReviews: 14,
      images: ['/uploads/product-ashwagandha.jpg'],
      benefits: ['Rich in natural vitamins', 'Boosts stamina naturally', 'Supports healthy blood sugar', 'Plant-based nutrition'],
      usage: 'Stir 1 teaspoon into smoothies, warm water, yogurt, or daily meals.',
      ingredients: '100% Pure Shade-Dried Moringa Oleifera Leaf Powder',
    },
    {
      name: 'Desi Methi (Fenugreek) Seeds - 250g',
      description: 'Aromatic whole desi fenugreek seeds carefully cleaned and packed. Traditionally used to support digestion, blood sugar balance, hair growth, and cooking.',
      price: 280, category: seedsCat._id, stock: 70, badge: '', weight: '250g', isFeatured: false,
      rating: 4.6, numReviews: 17,
      images: ['/uploads/product-ispaghol.jpg'],
      benefits: ['Supports blood sugar balance', 'Aids healthy digestion', 'Promotes hair strength', 'High soluble fiber'],
      usage: 'Soak 1 teaspoon overnight in water and consume in the morning, or use in cooking.',
      ingredients: '100% Pure Whole Fenugreek Seeds (Trigonella Foenum-Graecum)',
    },
    {
      name: 'Raw Honey & Kalonji Wellness Combo',
      description: 'Our signature immunity duo combining 500g raw wildflower honey with 100ml pure cold-pressed Kalonji oil—crafted for daily Sunnah-inspired wellness.',
      price: 1290, category: honeyCat._id, stock: 22, badge: 'Sale', weight: '500g + 100ml', isFeatured: false,
      rating: 4.9, numReviews: 27,
      images: ['/uploads/product-honey.jpg'],
      benefits: ['Complete daily immunity kit', 'Bundle savings', 'Cold-pressed & raw', 'Ideal family gift'],
      usage: 'Mix 1 teaspoon honey with 1/2 teaspoon Kalonji oil in warm water each morning.',
      ingredients: 'Raw Wildflower Honey & Cold-Pressed Nigella Sativa Oil',
    },
  ];

  const createdProducts = await Product.insertMany(products);
  console.log(`✅ ${createdProducts.length} products created`);

  console.log('\n🎉 Database seeded successfully!');
  console.log('📧 Admin Login: admin@alrasheedherbals.com');
  console.log('🔑 Admin Password: admin123');
  process.exit(0);
};

seedDB().catch((err) => {
  console.error('❌ Seeding error:', err);
  process.exit(1);
});
