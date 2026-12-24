const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
dotenv.config();

const connectDB = require('./config/db');
const User = require('./models/User');
const Category = require('./models/Category');
const Product = require('./models/Product');

const categories = [
  { name: 'Essential Oils', slug: 'essential-oils', description: 'Pure and natural essential oils for health and wellness', image: '/uploads/cat-essential-oils.jpg' },
  { name: 'Herbal Powders', slug: 'herbal-powders', description: 'Organic herbal powders for traditional remedies', image: '/uploads/cat-herbal-powders.jpg' },
  { name: 'Seeds & Spices', slug: 'seeds-spices', description: 'Premium quality seeds and spices for cooking and health', image: '/uploads/cat-seeds-spices.jpg' },
  { name: 'Organic Honey', slug: 'organic-honey', description: 'Pure natural honey from organic sources', image: '/uploads/cat-honey.jpg' },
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
      name: 'Pure Kalonji Oil - 100ml', description: 'Cold-pressed black seed oil (Nigella Sativa), known as the "Blessed Seed". Rich in Thymoquinone for immunity boost, respiratory health, and anti-inflammatory benefits.', price: 450, category: oilsCat._id, stock: 50, badge: 'Best Seller', weight: '100ml', isFeatured: true, images: ['/uploads/product-kalonji-oil.jpg'], benefits: ['Boosts immunity', 'Anti-inflammatory', 'Supports respiratory health', 'Rich in antioxidants'], usage: 'Take 1 teaspoon daily with honey or warm water. Can also be applied topically.', ingredients: '100% Pure Cold-Pressed Black Seed Oil (Nigella Sativa)',
    },
    {
      name: 'Ashwagandha Powder - 100g', description: 'Premium quality Ashwagandha (Withania Somnifera) root powder. An ancient Ayurvedic herb known for stress relief, energy boost, and hormonal balance.', price: 450, category: powdersCat._id, stock: 40, badge: '', weight: '100g', isFeatured: true, images: ['/uploads/product-ashwagandha.jpg'], benefits: ['Reduces stress & anxiety', 'Boosts energy', 'Improves sleep quality', 'Hormonal balance'], usage: 'Mix 1 teaspoon in warm milk or water before bedtime.', ingredients: '100% Organic Ashwagandha Root Powder',
    },
    {
      name: 'Ispaghol Chilka - 100g', description: 'Pure Psyllium Husk (Ispaghol Chilka), a natural dietary fiber. Excellent for digestive health, constipation relief, and cholesterol management.', price: 450, category: seedsCat._id, stock: 60, badge: '', weight: '100g', isFeatured: true, images: ['/uploads/product-ispaghol.jpg'], benefits: ['Relieves constipation', 'Lowers cholesterol', 'Controls blood sugar', 'Promotes gut health'], usage: 'Mix 1-2 teaspoons in a glass of water or juice. Drink immediately.', ingredients: '100% Pure Psyllium Husk',
    },
    {
      name: 'Ispaghol Chilka - 190g', description: 'Economy pack of Pure Psyllium Husk (Ispaghol Chilka). Perfect for families. Natural dietary fiber for complete digestive wellness.', price: 750, category: seedsCat._id, stock: 35, badge: 'New', weight: '190g', isFeatured: true, images: ['/uploads/product-ispaghol-large.jpg'], benefits: ['Relieves constipation', 'Lowers cholesterol', 'Family pack value', 'Promotes gut health'], usage: 'Mix 1-2 teaspoons in a glass of water or juice.', ingredients: '100% Pure Psyllium Husk',
    },
    {
      name: 'Organic Honey - 500g', description: 'Pure raw organic honey collected from natural wildflower sources. Unprocessed, unfiltered, and rich in natural enzymes, antioxidants, and nutrients.', price: 950, category: honeyCat._id, stock: 25, badge: 'New', weight: '500g', isFeatured: true, images: ['/uploads/product-honey.jpg'], benefits: ['Natural energy booster', 'Antibacterial properties', 'Soothes sore throat', 'Rich in antioxidants'], usage: 'Take 1-2 tablespoons daily. Use with warm water and lemon for best results.', ingredients: '100% Pure Raw Organic Wildflower Honey',
    },
    {
      name: 'Lavender Essential Oil - 30ml', description: 'Pure therapeutic-grade Lavender Essential Oil. Perfect for aromatherapy, relaxation, sleep improvement, and natural skincare.', price: 650, category: oilsCat._id, stock: 30, badge: '', weight: '30ml', isFeatured: false, images: ['/uploads/product-lavender.jpg'], benefits: ['Promotes relaxation', 'Improves sleep', 'Reduces anxiety', 'Natural skincare'], usage: 'Add 5-10 drops to a diffuser or mix with carrier oil for massage.', ingredients: '100% Pure Lavandula Angustifolia Essential Oil',
    },
    {
      name: 'Turmeric Powder - 200g', description: 'Premium organic Turmeric (Haldi) powder. Rich in Curcumin, the active compound with powerful anti-inflammatory and antioxidant properties.', price: 380, category: powdersCat._id, stock: 80, badge: 'Best Seller', weight: '200g', isFeatured: false, images: ['/uploads/product-turmeric.jpg'], benefits: ['Anti-inflammatory', 'Antioxidant rich', 'Supports joint health', 'Boosts immunity'], usage: 'Add to cooking, or mix 1 tsp with warm milk (Golden Milk).', ingredients: '100% Organic Turmeric Root Powder',
    },
    {
      name: 'Methi Seeds - 250g', description: 'Pure Fenugreek (Methi) Seeds. A traditional herb used for digestive health, blood sugar control, and lactation support.', price: 280, category: seedsCat._id, stock: 70, badge: '', weight: '250g', isFeatured: false, images: ['/uploads/product-methi.jpg'], benefits: ['Controls blood sugar', 'Aids digestion', 'Supports lactation', 'Rich in fiber'], usage: 'Soak overnight and eat in the morning, or add to cooking and teas.', ingredients: '100% Pure Fenugreek Seeds (Trigonella Foenum-Graecum)',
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
