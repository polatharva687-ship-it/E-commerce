import Product from "@/models/Product";

const DEMO_SELLER_ID = "demo_seed_seller";

const DEMO_PRODUCTS = [
  {
    userId: DEMO_SELLER_ID,
    name: "Wireless Studio Headphones",
    description: "Deep bass, 40h battery, comfortable over-ear fit.",
    price: 299,
    offerPrice: 249,
    image: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
    ],
    category: "Audio",
    date: Date.now(),
  },
  {
    userId: DEMO_SELLER_ID,
    name: "Pro Laptop 15\"",
    description: "Fast CPU, bright display, all-day battery for work and play.",
    price: 1899,
    offerPrice: 1649,
    image: [
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=80",
    ],
    category: "Computers",
    date: Date.now(),
  },
  {
    userId: DEMO_SELLER_ID,
    name: "Flagship Smartphone",
    description: "OLED screen, triple camera, 5G ready.",
    price: 999,
    offerPrice: 849,
    image: [
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80",
    ],
    category: "Phones",
    date: Date.now(),
  },
  {
    userId: DEMO_SELLER_ID,
    name: "Minimal Watch",
    description: "Fitness tracking, heart rate, week-long battery.",
    price: 249,
    offerPrice: 199,
    image: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80",
    ],
    category: "Wearables",
    date: Date.now(),
  },
  {
    userId: DEMO_SELLER_ID,
    name: "Mirrorless Camera Kit",
    description: "24MP sensor, 4K video, compact travel body.",
    price: 1299,
    offerPrice: 1149,
    image: [
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80",
    ],
    category: "Cameras",
    date: Date.now(),
  },
  {
    userId: DEMO_SELLER_ID,
    name: "Wireless Earbuds",
    description: "ANC, pocket case, sweat resistant.",
    price: 179,
    offerPrice: 149,
    image: [
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80",
    ],
    category: "Audio",
    date: Date.now(),
  },
];

export default async function ensureDemoProducts() {
  if (process.env.NODE_ENV !== "development") return;
  if (process.env.DISABLE_DEMO_SEED === "true") return;

  const count = await Product.countDocuments();
  if (count > 0) return;

  await Product.insertMany(DEMO_PRODUCTS);
}
