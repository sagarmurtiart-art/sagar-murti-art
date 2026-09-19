export interface Product {
  id: string;
  name: string;
  category: string;       // ✅ already
  price: number;          // ✅ already
  priceDisplay: string;   // ✅ already
  size: string;           // ✅ already
  material: string;       // ✅ already
  description: string;    // ✅ already
  features: string[];     // ✅ already
  image: string;          // ✅ already
  gallery: string[];      // ✅ already
  alt: string;
  customizable?: boolean;
  available?: boolean;
}

export interface GalleryItem {
  id: number;
  image: string;
  alt: string;
}

export interface CraftStep {
  number: string;
  title: string;
  description: string;
}

export interface WhyItem {
  icon: string;
  title: string;
  description: string;
}