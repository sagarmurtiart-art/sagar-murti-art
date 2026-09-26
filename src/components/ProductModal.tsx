import { useEffect, useRef, useState } from "react";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Phone,
  Mail,
  MessageCircle,
  Ruler,
} from "lucide-react";
import type { Product } from "../types";
import { whatsappLink, callLink, emailLink } from "../data/site";

interface Props {
  product: Product | null;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: Props) {
  const [index, setIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  useEffect(() => {
    setIndex(0);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft")
        setIndex(
          (i) => (i - 1 + product.gallery.length) % product.gallery.length
        );
      if (e.key === "ArrowRight")
        setIndex((i) => (i + 1) % product.gallery.length);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [product, onClose]);

  useEffect(() => {
    if (product) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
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
    `Material: ${product.material}\n` +
    (product.customizable
      ? `\nI would like a custom size. Please share options.`
      : "") +
    `\n\nPlease share more details.`;

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchEndX.current = null;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const distance = touchStartX.current - touchEndX.current;
    const minSwipe = 50;
    if (distance > minSwipe) next();
    else if (distance < -minSwipe) prev();
    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <div
      className="fixed inset-0 z-[100] bg-charcoal/95 backdrop-blur-sm flex items-end sm:items-center justify-center"
      onClick={onClose}
    >
      <div
        className="bg-white w-full sm:max-w-2xl sm:rounded-2xl rounded-t-3xl max-h-[92vh] sm:max-h-[90vh] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Image */}
        <div
          className="relative bg-marble-gray flex-shrink-0"
          style={{ aspectRatio: "1 / 1" }}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <img
            src={product.gallery[index]}
            alt={`${product.name} — photo ${index + 1}`}
            className="absolute inset-0 w-full h-full object-cover select-none"
            draggable={false}
          />

          <button
            onClick={onClose}
            className="absolute top-3 right-3 bg-white/90 hover:bg-white rounded-full p-2 shadow z-20"
            aria-label="Close"
          >
            <X size={20} />
          </button>

          {total > 1 && (
            <>
              <button
                onClick={prev}
                className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-2 shadow z-20 items-center justify-center"
                aria-label="Previous photo"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                onClick={next}
                className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-2 shadow z-20 items-center justify-center"
                aria-label="Next photo"
              >
                <ChevronRight size={22} />
              </button>

              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
                {product.gallery.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setIndex(i)}
                    className={`h-2 rounded-full transition-all ${
                      i === index
                        ? "w-6 bg-white"
                        : "w-2 bg-white/50 hover:bg-white/80"
                    }`}
                    aria-label={`Go to photo ${i + 1}`}
                  />
                ))}
              </div>

              <span className="absolute top-3 left-3 bg-charcoal/80 text-white text-xs px-2.5 py-1 rounded-full z-20">
                {index + 1} / {total}
              </span>
            </>
          )}
        </div>

        {/* Details — minimal */}
        <div className="flex flex-col flex-1 overflow-hidden">
          <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-4">
            <span className="text-xs uppercase tracking-widest text-gold font-semibold">
              {product.category}
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-charcoal mt-1 mb-3">
              {product.name}
            </h3>

            {/* Price + Size in one row */}
            <div className="flex items-center justify-between gap-4 mb-3">
              <p className="text-gold text-2xl font-semibold">
                {product.priceDisplay}
              </p>
              <p className="text-sm text-charcoal/70 whitespace-nowrap">
                Size: <span className="font-semibold text-charcoal">{product.size}</span>
              </p>
            </div>

            {/* Custom Size Available */}
            {product.customizable && (
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-green-700 bg-green-50 border border-green-200 px-3 py-1.5 rounded-full">
                <Ruler size={12} />
                Custom Size Available
              </p>
            )}
          </div>

          {/* Sticky CTAs */}
          <div className="border-t border-charcoal/10 p-4 sm:p-5 bg-white">
            <div className="grid grid-cols-2 gap-2">
              <a
                href={callLink}
                className="sm:hidden flex items-center justify-center gap-1.5 bg-charcoal text-white py-3 rounded-full text-sm font-medium hover:bg-charcoal/90 transition-colors"
                aria-label="Call Now"
              >
                <Phone size={15} />
                Call Now
              </a>
              <a
                href={emailLink}
                className="hidden sm:flex items-center justify-center gap-1.5 bg-charcoal text-white py-3 rounded-full text-sm font-medium hover:bg-charcoal/90 transition-colors"
                aria-label="Email Us"
              >
                <Mail size={15} />
                Email Us
              </a>
              <a
                href={whatsappLink(message)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 bg-gold text-white py-3 rounded-full text-sm font-medium hover:bg-gold-light transition-colors"
                aria-label="Enquire on WhatsApp"
              >
                <MessageCircle size={15} />
                Enquire
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}