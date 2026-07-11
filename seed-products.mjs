import mysql from 'mysql2/promise';

const connection = await mysql.createConnection(process.env.DATABASE_URL);

const products = [
  {
    name: 'Aura Blend',
    description: 'Our signature blend combining smooth Brazilian and balanced Colombian beans. A harmonious fusion that delivers rich chocolate notes with subtle citrus undertones.',
    price: 1599, // $15.99
    category: 'blend',
    roastLevel: 'medium',
    tastingNotes: 'Chocolate, Caramel, Citrus',
    grindOptions: JSON.stringify(['whole-bean', 'medium-grind', 'fine-grind']),
    imageUrl: '/manus-storage/aura_coffee_bag_blend_3cf07f5b.png',
  },
  {
    name: 'Ethiopian Single Origin',
    description: 'A vibrant single-origin from the highlands of Ethiopia. Floral and fruity with a bright, crisp finish that captures the essence of its terroir.',
    price: 1799, // $17.99
    category: 'single-origin',
    roastLevel: 'light',
    tastingNotes: 'Floral, Blueberry, Jasmine',
    grindOptions: JSON.stringify(['whole-bean', 'medium-grind', 'fine-grind']),
    imageUrl: '/manus-storage/aura_coffee_bag_single_origin_8e7e17ce.png',
  },
  {
    name: 'Dark Roast Espresso',
    description: 'Bold and intense, our dark roast espresso blend is crafted for those who love deep, complex flavors. Perfect for espresso shots or as a strong drip coffee.',
    price: 1699, // $16.99
    category: 'blend',
    roastLevel: 'dark',
    tastingNotes: 'Dark Chocolate, Espresso, Smoky',
    grindOptions: JSON.stringify(['whole-bean', 'espresso-grind']),
    imageUrl: '/manus-storage/aura_coffee_bag_dark_roast_9c2cccf7.png',
  },
  {
    name: 'Kenyan AA',
    description: 'Premium Kenyan AA grade beans with bright acidity and complex flavor profile. Notes of black currant and wine-like complexity make this a favorite among coffee enthusiasts.',
    price: 1899, // $18.99
    category: 'single-origin',
    roastLevel: 'medium',
    tastingNotes: 'Black Currant, Wine, Floral',
    grindOptions: JSON.stringify(['whole-bean', 'medium-grind', 'fine-grind']),
    imageUrl: '/manus-storage/aura_coffee_bag_blend_3cf07f5b.png',
  },
  {
    name: 'Colombian Geisha',
    description: 'A rare and exceptional single-origin from Colombia. Smooth, sweet, and complex with notes of tropical fruit and jasmine. A true coffee experience.',
    price: 2499, // $24.99
    category: 'single-origin',
    roastLevel: 'light',
    tastingNotes: 'Tropical Fruit, Jasmine, Honey',
    grindOptions: JSON.stringify(['whole-bean', 'medium-grind', 'fine-grind']),
    imageUrl: '/manus-storage/aura_coffee_bag_single_origin_8e7e17ce.png',
  },
  {
    name: 'Decaf Aura Blend',
    description: 'All the flavor of our signature Aura Blend, but without the caffeine. Water-processed decaffeination preserves the rich, smooth taste you love.',
    price: 1599, // $15.99
    category: 'blend',
    roastLevel: 'medium',
    tastingNotes: 'Chocolate, Caramel, Smooth',
    grindOptions: JSON.stringify(['whole-bean', 'medium-grind', 'fine-grind']),
    imageUrl: '/manus-storage/aura_coffee_bag_blend_3cf07f5b.png',
  },
  {
    name: 'Ceramic Pour Over',
    description: 'Beautiful handcrafted ceramic pour-over dripper in cream with geometric patterns. Perfect for brewing a single cup of coffee with precision and style.',
    price: 2999, // $29.99
    category: 'accessory',
    roastLevel: null,
    tastingNotes: null,
    grindOptions: null,
    imageUrl: '/manus-storage/aura_coffee_brewing_e46c05ca.png',
  },
  {
    name: 'Stainless Steel Grinder',
    description: 'Premium burr grinder with 15 grind settings. Durable stainless steel construction with a retro-futurist design that complements any kitchen.',
    price: 7999, // $79.99
    category: 'accessory',
    roastLevel: null,
    tastingNotes: null,
    grindOptions: null,
    imageUrl: '/manus-storage/aura_coffee_brewing_e46c05ca.png',
  },
];

try {
  for (const product of products) {
    await connection.execute(
      'INSERT INTO products (name, description, price, category, roastLevel, tastingNotes, grindOptions, imageUrl) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [product.name, product.description, product.price, product.category, product.roastLevel, product.tastingNotes, product.grindOptions, product.imageUrl]
    );
  }
  console.log('✓ Successfully seeded products');
} catch (error) {
  console.error('Error seeding products:', error);
} finally {
  await connection.end();
}
