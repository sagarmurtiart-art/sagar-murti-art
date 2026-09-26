import { useEffect } from "react";
import { X, Phone, Mail, MessageCircle, Ruler } from "lucide-react";
import type { Product } from "../types";
import { whatsappLink, callLink, emailLink } from "../data/site";

interface Props {
  product: Product | null;
  onClose: () => void;
}

export default function ProductInfoModal({ product, onClose }: Props) {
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

  useEffect(() => {
    if (!product) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [product, onClose]);

  if (!product) return null;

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

  return (
    <div
      className="fixed inset-0 z-[100] bg-charcoal/95 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-white w-full sm:max-w-lg sm:rounded-2xl rounded-t-3xl max-h-[90vh] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between p-5 sm:p-6 border-b border-charcoal/10">
          <div>
            <span className="text-xs uppercase tracking-widest text-gold font-semibold">
              {product.category}
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-charcoal mt-1">
              {product.name}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-charcoal/50 hover:text-charcoal p-1 -mr-1"
            aria-label="Close"
          >
            <X size={22} />
          </button>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
          {/* Price + Size */}
          <div className="flex items-center justify-between gap-4 bg-ivory rounded-xl p-4">
            <div>
              <p className="text-xs uppercase tracking-widest text-charcoal/50 font-semibold mb-1">
                Price
              </p>
              <p className="text-gold font-serif text-2xl font-bold">
                {product.priceDisplay}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs uppercase tracking-widest text-charcoal/50 font-semibold mb-1">
                Size
              </p>
              <p className="text-charcoal font-semibold">{product.size}</p>
            </div>
          </div>

          {/* Custom Size Available */}
          {product.customizable && (
            <div className="flex items-center gap-2 bg-green-50 border border-green-200 text-green-800 text-sm font-semibold px-3 py-2.5 rounded-lg">
              <Ruler size={16} className="shrink-0" />
              Custom Size Available
            </div>
          )}

          {/* Description */}
          <div>
            <h4 className="text-xs uppercase tracking-widest text-charcoal/50 font-semibold mb-2">
              Description
            </h4>
            <p className="text-charcoal/80 text-sm leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Material */}
          <div>
            <h4 className="text-xs uppercase tracking-widest text-charcoal/50 font-semibold mb-1">
              Material
            </h4>
            <p className="text-charcoal text-sm">{product.material}</p>
          </div>

          {/* Features */}
          {product.features?.length > 0 && (
            <div>
              <h4 className="text-xs uppercase tracking-widest text-charcoal/50 font-semibold mb-3">
                Highlights
              </h4>
              <ul className="space-y-2">
                {product.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-sm text-charcoal/80"
                  >
                    <span className="text-gold mt-0.5 shrink-0">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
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
  );
}