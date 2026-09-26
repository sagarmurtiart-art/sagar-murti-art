import { useEffect, useRef, useState } from "react";
import { X, ChevronLeft, ChevronRight, Phone, Mail, MessageCircle } from "lucide-react";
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

  // Reset index when a new product opens
  useEffect(() => {
    setIndex(0);
  }, [product]);

  // Escape key + arrow keys (desktop)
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

  // Lock body scroll when modal is open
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
    `Price: ${product.priceDisplay}\n\n` +
    `Please share more details.`;

  // ---- Swipe handlers ----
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

    if (distance > minSwipe) {
      next();
    } else if (distance < -minSwipe) {
      prev();
    }

    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <div
      className="fixed inset-0 z-[100] bg-charcoal/95 backdrop-blur-sm flex items-end sm:items-center justify-center"
      onClick={onClose}
    >
      {/* Modal card — bottom sheet on mobile, centered card on desktop */}
      <div
        className="bg-white w-full sm:max-w-4xl sm:rounded-2xl rounded-t-3xl max-h-[92vh] sm:max-h-[90vh] overflow-hidden flex flex-col sm:grid sm:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        {/* ========== IMAGE SECTION ========== */}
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

          {/* Close button (mobile) */}
          <button
            onClick={onClose}
            className="sm:hidden absolute top-3 right-3 bg-white/90 hover:bg-white rounded-full p-2 shadow z-20"
            aria-label="Close"
          >
            <X size={20} />
          </button>

          {/* Arrows (desktop only) */}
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

              {/* Dots */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
                {product.gallery.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setIndex(i)}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      i === index
                        ? "bg-charcoal"
                        : "bg-charcoal/30 hover:bg-charcoal/60"
                    }`}
                    aria-label={`Go to photo ${i + 1}`}
                  />
                ))}
              </div>

              {/* Counter */}
              <span className="absolute top-3 left-3 bg-charcoal/80 text-white text-xs px-2.5 py-1 rounded-full z-20">
                {index + 1} / {total}
              </span>
            </>
          )}
        </div>

        {/* ========== DETAILS SECTION ========== */}
        <div className="flex flex-col flex-1 overflow-hidden">
          {/* Close button (desktop) */}
          <button
            onClick={onClose}
            className="hidden sm:block self-end text-charcoal/50 hover:text-charcoal p-4 pb-0"
            aria-label="Close"
          >
            <X size={22} />
          </button>

          {/* Scrollable content */}
          <div className="flex-1 overflow-y-auto px-5 py-4 sm:px-8 sm:py-6">
            {/* Category (desktop only) */}
            <span className="hidden sm:block text-xs uppercase tracking-widest text-gold font-semibold mb-2">
              {product.category}
            </span>

            {/* Name */}
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-charcoal mb-2 sm:mb-3">
              {product.name}
            </h3>

            {/* Price */}
            <p className="text-gold text-2xl sm:text-3xl font-semibold mb-4 sm:mb-5">
              {product.priceDisplay}
            </p>

            {/* Size + Material (desktop full rows) */}
            <div className="hidden sm:block space-y-2 mb-5 text-sm">
              <div className="flex justify-between border-b border-charcoal/5 pb-2">
                <span className="text-charcoal/50">Size</span>
                <span className="text-charcoal">{product.size}</span>
              </div>
              <div className="flex justify-between border-b border-charcoal/5 pb-2">
                <span className="text-charcoal/50">Material</span>
                <span className="text-charcoal">{product.material}</span>
              </div>
            </div>

            {/* Description (desktop only) */}
            <p className="hidden sm:block text-charcoal/70 text-sm leading-relaxed mb-5">
              {product.description}
            </p>

            {/* Features (desktop only) */}
            {product.features?.length > 0 && (
              <ul className="hidden sm:block space-y-1.5 mb-6 text-sm text-charcoal/70">
                {product.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <span className="text-gold mt-0.5">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            )}

            {/* Size · Material (mobile only, one line) */}
            <p className="sm:hidden text-charcoal/60 text-sm">
              {product.size} · {product.material}
            </p>
          </div>

          {/* ========== STICKY CTA FOOTER ========== */}
          <div className="border-t border-charcoal/10 p-4 sm:p-6 bg-white">
            <div className="grid grid-cols-2 gap-2">
              {/* Mobile: Call Now | Desktop: Email Us */}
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

              {/* WhatsApp — always visible */}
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