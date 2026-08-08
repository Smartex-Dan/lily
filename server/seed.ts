// Seeds the local SQLite database with sample products so the storefront
// isn't empty on first run. Safe to re-run — it skips seeding if products
// already exist.
import "dotenv/config";
import { getDb } from "./db";
import { products } from "../drizzle/schema";

const sampleProducts = [
  {
    name: "Rose Quartz Bronzer & Blush Duo",
    description: "A dual-sided compact pairing a warm bronzer with a soft rose blush, blendable for a natural sun-kissed finish.",
    price: 3200,
    category: "cosmetics",
    finish: "satin",
    keyIngredients: "Rose quartz pigment, shea butter, vitamin E",
    variantOptions: JSON.stringify(["Standard"]),
    imageUrl: "/pexels-alena-chuyankova-280716561-13002987.jpg",
  },
  {
    name: "Velvet Lash Mascara",
    description: "Lightweight, buildable mascara that lengthens and lifts without clumping or flaking.",
    price: 1800,
    category: "cosmetics",
    finish: "matte",
    keyIngredients: "Castor oil, keratin, vitamin B5",
    variantOptions: JSON.stringify(["Black", "Brown-Black"]),
    imageUrl: "/pexels-n-voitkevich-8558514.jpg",
  },
  {
    name: "Sunset Eyeshadow Palette",
    description: "16 richly pigmented mattes and shimmers inspired by golden-hour tones, from soft champagne to deep berry.",
    price: 4200,
    category: "cosmetics",
    finish: "shimmer",
    keyIngredients: "Mica, jojoba oil, vitamin E",
    variantOptions: JSON.stringify(["Standard"]),
    imageUrl: "/pexels-cottonbro-4620874.jpg",
  },
  {
    name: "Golden Hour Bracelet Stack",
    description: "A layered set of delicate gold-tone bangles designed to be worn together or separately.",
    price: 2600,
    category: "accessory",
    finish: null,
    keyIngredients: null,
    variantOptions: JSON.stringify(["Set of 3", "Set of 5"]),
    imageUrl: "/pexels-godisable-jacob-226636-1191536.jpg",
  },
  {
    name: "Petal Pendant Necklace",
    description: "A minimalist gold-plated pendant necklace with a delicate floral cutout charm.",
    price: 3800,
    category: "accessory",
    finish: null,
    keyIngredients: null,
    variantOptions: JSON.stringify(["16\"", "18\""]),
    imageUrl: "/pexels-karola-g-4735885.jpg",
  },
  {
    name: "Wildflower Cameo Necklace Set",
    description: "A layered double-chain necklace featuring hand-embroidered floral cameo pendants.",
    price: 4400,
    category: "accessory",
    finish: null,
    keyIngredients: null,
    variantOptions: JSON.stringify(["Standard"]),
    imageUrl: "/pexels-alexandra-katl-344439658-35756968.jpg",
  },
  {
    name: "Freshwater Pearl Bracelet",
    description: "Genuine freshwater pearls on a delicate gold-filled chain, finished with a heart clasp.",
    price: 5200,
    category: "accessory",
    finish: null,
    keyIngredients: null,
    variantOptions: JSON.stringify(["Small", "Medium", "Large"]),
    imageUrl: "/pexels-sa72-32039109.jpg",
  },
  {
    name: "Chain Link Bracelet Duo",
    description: "A stackable pair of paperclip and beaded chain bracelets in mixed gold and silver tones.",
    price: 2900,
    category: "accessory",
    finish: null,
    keyIngredients: null,
    variantOptions: JSON.stringify(["Standard"]),
    imageUrl: "/pexels-anastasia-stexova-44737928-10341191.jpg",
  },
];

async function seed() {
  const db = await getDb();
  if (!db) {
    console.error("[Seed] Could not open the database. Check DATABASE_URL in .env.");
    process.exit(1);
  }

  const existing = await db.select().from(products).limit(1);
  if (existing.length > 0) {
    console.log("[Seed] Products already exist — skipping. Delete data/lily.sqlite to reseed from scratch.");
    return;
  }

  await db.insert(products).values(sampleProducts);
  console.log(`[Seed] Inserted ${sampleProducts.length} sample products.`);
}

seed()
  .then(() => process.exit(0))
  .catch(error => {
    console.error("[Seed] Failed:", error);
    process.exit(1);
  });
