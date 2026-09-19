import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight, MessageCircle } from "lucide-react";
import type { Product } from "../types";
import { whatsappLink } from "../data/site";

interface Props {
  product: Product | null;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: Props) {
  const [index, setIndex] = useState(0);

  // Reset index when a new product opens
  useEffect(() => {
    setIndex(0);
  }, [product]);

  // Close on Escape, arrow keys
  useEffect(() => {
    if (!product) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft")
        setIndex((i) => (i - 1 + product.gallery.length) % product.gallery.length);
      if (e.key === "ArrowRight")
        setIndex((i) => (i + 1) % product.gallery.length);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [product, onClose]);

  // Lock body scroll when open
  useEffect(() => {
    document.body.style.overflow = product ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [product]);

  if (!product) return null;

  const total = product.gallery.length;
  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  const message =
    `Hi, I am interested in the ${product.name}.\n\n` +
    `Category: ${product.category}\n` +
    `Price: ${product.priceDisplay}\n` +
    `Size: ${product.size}\n` +
    `Material: ${product.material}\n\n` +
    `Please share more details.`;

  return (
    <div
      className="fixed inset-0 z-[100] bg-charcoal/90 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-hidden grid md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Gallery side */}
        <div className="relative bg-marble-gray aspect-square md:aspect-auto md:h-full">
          <img
            src={product.gallery[index]}
            alt={`${product.name} — photo ${index + 1}`}
            className="w-full h-full object-cover"
          />

          {total > 1 && (
            <>
              <button
                onClick={prev}
                className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-2 shadow"
                aria-label="Previous photo"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                onClick={next}
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-2 shadow"
                aria-label="Next photo"
              >
                <ChevronRight size={22} />
              </button>

              {/* Dots */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                {product.gallery.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setIndex(i)}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      i === index ? "bg-charcoal" : "bg-charcoal/30"
                    }`}
                    aria-label={`Go to photo ${i + 1}`}
                  />
                ))}
              </div>

              {/* Counter */}
              <span className="absolute top-3 right-3 bg-charcoal/80 text-white text-xs px-2.5 py-1 rounded-full">
                {index + 1} / {total}
              </span>
            </>
          )}
        </div>

        {/* Details side */}
        <div className="p-6 md:p-8 overflow-y-auto flex flex-col">
          {/* Close button */}
          <button
            onClick={onClose}
            className="self-end text-charcoal/50 hover:text-charcoal mb-2"
            aria-label="Close"
          >
            <X size={22} />
          </button>

          <span className="text-xs uppercase tracking-widest text-gold font-semibold mb-2">
            {product.category}
          </span>
          <h3 className="font-serif text-2xl font-bold text-charcoal mb-3">
            {product.name}
          </h3>
          <p className="text-gold text-2xl font-semibold mb-5">
            {product.priceDisplay}
          </p>

          <div className="space-y-2 mb-5 text-sm">
            <div className="flex justify-between border-b border-charcoal/5 pb-2">
              <span className="text-charcoal/50">Size</span>
              <span className="text-charcoal">{product.size}</span>
            </div>
            <div className="flex justify-between border-b border-charcoal/5 pb-2">
              <span className="text-charcoal/50">Material</span>
              <span className="text-charcoal">{product.material}</span>
            </div>
          </div>

          <p className="text-charcoal/70 text-sm leading-relaxed mb-5">
            {product.description}
          </p>

          {product.features?.length > 0 && (
            <ul className="space-y-1.5 mb-6 text-sm text-charcoal/70">
              {product.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <span className="text-gold mt-0.5">✓</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          )}

          <a
            href={whatsappLink(message)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto inline-flex items-center justify-center gap-2 bg-gold text-white py-3 rounded-full font-medium hover:bg-gold-light transition-colors"
          >
            <MessageCircle size={18} />
            Enquire on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}