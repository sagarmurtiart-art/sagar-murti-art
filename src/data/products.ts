import type { Product } from "../types";

export const products: Product[] = [
  {
    id: "durga",
    name: "Goddess Durga Murti",
    category: "Durga",
    price: 50000,
    priceDisplay: "₹50,000",
    size: "2 Feet",
    material: "Premium White Marble",
    description:
      "A beautifully handcrafted Goddess Durga murti featuring traditional detailing, graceful proportions, and carefully finished ornamentation.",
    features: [
      "100% Handcrafted",
      "Premium White Marble",
      "Traditional detailing",
      "Custom sizes available",
    ],
    image: "/images/products/placeholder.png",
    gallery: [
      "/images/products/placeholder.png",
      "/images/products/placeholder.png",
      "/images/products/placeholder.png",
    ],
    alt: "Handcrafted Goddess Durga white marble murti",
    customizable: true,
    available: true,
  },
  {
    id: "ganesha",
    name: "Lord Ganesha Murti",
    category: "Ganesha",
    price: 40000,
    priceDisplay: "₹40,000",
    size: "2 Feet",
    material: "Premium White Marble",
    description:
      "A finely detailed Lord Ganesha murti handcrafted in premium white marble, designed to bring elegance and devotional beauty to your space.",
    features: [
      "100% Handcrafted",
      "Premium White Marble",
      "Traditional seated design",
      "Multiple sizes available",
    ],
    image: "/images/products/placeholder.png",
    gallery: [
      "/images/products/placeholder.png",
      "/images/products/placeholder.png",
    ],
    alt: "Handcrafted white marble Lord Ganesha murti",
    customizable: true,
    available: true,
  },
  {
    id: "hanuman",
    name: "Hanuman Ji Murti",
    category: "Hanuman",
    price: 28000,
    priceDisplay: "₹28,000",
    size: "2 Feet",
    material: "Premium White Marble",
    description:
      "A handcrafted Hanuman Ji murti representing devotion, strength, and dedication, carefully carved in pristine white marble.",
    features: [
      "Handcrafted carving",
      "Premium White Marble",
      "Traditional design",
      "Custom sizes available",
    ],
    image: "/images/products/placeholder.png",
    gallery: [
      "/images/products/placeholder.png",
      "/images/products/placeholder.png",
    ],
    alt: "Handcrafted white marble Hanuman Ji murti",
    customizable: true,
    available: true,
  },
  {
    id: "mahadev",
    name: "Mahadev Shiv Murti",
    category: "Shiva",
    price: 45000,
    priceDisplay: "₹45,000",
    size: "2 Feet",
    material: "Premium White Marble",
    description:
      "A graceful Mahadev murti crafted in premium white marble with traditional detailing and a timeless devotional presence.",
    features: [
      "Handcrafted",
      "Premium White Marble",
      "Detailed finishing",
      "Custom sizes available",
    ],
    image: "/images/products/placeholder.png",
    gallery: [
      "/images/products/placeholder.png",
    ],
    alt: "Handcrafted white marble Mahadev Shiv murti",
    customizable: true,
    available: true,
  },
];

export const categories = ["All", "Ganesha", "Durga", "Hanuman", "Shiva"];