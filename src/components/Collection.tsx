import { useState } from "react";
import SectionHeading from "./SectionHeading";
import ProductCard from "./ProductCard";
import ProductModal from "./ProductModal";
import ProductInfoModal from "./ProductInfoModal";
import { products, categories } from "../data/products";
import type { Product } from "../types";

export default function Collection() {
  const [active, setActive] = useState("All");
  const [selected, setSelected] = useState<Product | null>(null);
  const [infoProduct, setInfoProduct] = useState<Product | null>(null);

  const filtered =
    active === "All"
      ? products
      : products.filter((p) => p.category === active);

  return (
    <section id="collection" className="py-20 lg:py-28 bg-marble-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Our Collection"
          title="Handcrafted Murtis for Every Sacred Space"
          description="Explore our collection of beautifully handcrafted marble statues, created with traditional artistry and attention to every detail."
        />

        {/* Category filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-8 sm:mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-4 sm:px-5 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                active === cat
                  ? "bg-charcoal text-white"
                  : "bg-white text-charcoal/70 hover:bg-charcoal/5"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid — 2 on mobile, 3 on desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onOpen={setSelected}
              onInfo={setInfoProduct}
            />
          ))}
        </div>
      </div>

      {/* Photo gallery modal */}
      <ProductModal product={selected} onClose={() => setSelected(null)} />

      {/* About/Info modal */}
      <ProductInfoModal
        product={infoProduct}
        onClose={() => setInfoProduct(null)}
      />
    </section>
  );
}