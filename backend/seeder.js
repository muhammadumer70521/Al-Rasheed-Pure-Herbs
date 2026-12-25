const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
dotenv.config();

const connectDB = require('./config/db');
const User = require('./models/User');
const Category = require('./models/Category');
const Product = require('./models/Product');
const { categories, products } = require('./catalogData');

const seedDB = async () => {
  await connectDB();
  const isReset = process.argv.includes('--reset');

  if (isReset) {
    console.log('⚠️  Reset mode enabled: clearing Users, Categories, and Products...');
    await User.deleteMany({});
    await Category.deleteMany({});
    await Product.deleteMany({});
  } else {
    console.log('🌱 Safe upsert mode: preserving existing users, orders, and custom data...');
  }

  // Ensure default admin exists without overwriting existing password
  const existingAdmin = await User.findOne({ email: 'admin@alrasheedherbals.com' });
  if (!existingAdmin) {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('admin123', salt);
    await User.create({
      name: 'Al Rasheed Admin',
      email: 'admin@alrasheedherbals.com',
      password: hashedPassword,
      role: 'admin',
      phone: '+92-300-0000000',
    });
    console.log('✅ Admin created: admin@alrasheedherbals.com');
  } else {
    console.log('ℹ️  Admin already exists, preserved.');
  }

  // Upsert categories by slug
  const categoryMap = {};
  for (const cat of categories) {
    const doc = await Category.findOneAndUpdate(
      { slug: cat.slug },
      { $set: cat },
      { upsert: true, returnDocument: 'after', setDefaultsOnInsert: true }
    );
    categoryMap[cat.slug] = doc._id;
  }
  console.log(`✅ ${Object.keys(categoryMap).length} categories synced`);

  // Upsert products by name (clean up old non-bilingual seeded duplicates when running safe sync)
  let created = 0;
  let updated = 0;
  for (const item of products) {
    const { categorySlug, ...rest } = item;
    const categoryId = categoryMap[categorySlug];
    if (!categoryId) {
      throw new Error(`Missing category for slug: ${categorySlug}`);
    }
    const existing = await Product.findOne({ name: rest.name });
    if (existing) {
      await Product.updateOne({ _id: existing._id }, { $set: { ...rest, category: categoryId, isActive: true } });
      updated++;
    } else {
      await Product.create({ ...rest, category: categoryId, isActive: true });
      created++;
    }
  }

  // Remove old starter sample names only if they don't match our new bilingual catalog
  const legacyNames = [
    'Pure Kalonji Oil - 100ml',
    'Ashwagandha Powder - 100g',
    'Ispaghol Chilka - 100g',
    'Ispaghol Chilka Family Pack - 190g',
    'Pure Wildflower Organic Honey - 500g',
    'Premium Sidr (Beri) Honey - 500g',
    'Cold-Pressed Almond (Badam) Oil - 100ml',
    'Pure Kalonji Oil Value Pack - 250ml',
    'Organic Haldi (Turmeric) Powder - 200g',
    'Moringa Leaf Powder - 150g',
    'Desi Methi (Fenugreek) Seeds - 250g',
    'Raw Honey & Kalonji Wellness Combo',
  ];
  const removed = await Product.deleteMany({ name: { $in: legacyNames } });

  const totalCats = await Category.countDocuments();
  const totalProds = await Product.countDocuments();
  console.log(`✅ Products synced: ${created} added, ${updated} updated, ${removed.deletedCount} legacy replaced`);
  console.log(`📦 Database totals: ${totalCats} categories, ${totalProds} products`);
  console.log('\n🎉 Bilingual (Easy English + Urdu) Pansar catalog ready!');
  process.exit(0);
};

seedDB().catch((err) => {
  console.error('❌ Seeding error:', err);
  process.exit(1);
});
