import { Phone, Mail, MessageCircle } from "lucide-react";
import type { Product } from "../types";
import { whatsappLink, callLink, emailLink } from "../data/site";

interface Props {
  product: Product;
  onOpen?: (product: Product) => void;
}

export default function ProductCard({ product, onOpen }: Props) {
  const message =
    `Hi, I am interested in the ${product.name}.\n\n` +
    `Category: ${product.category}\n` +
    `Price: ${product.priceDisplay}\n` +
    `Size: ${product.size}\n` +
    `Material: ${product.material}\n\n` +
    `Please share more details.`;

  return (
    <div className="group bg-white rounded-xl sm:rounded-2xl overflow-hidden border border-charcoal/5 hover:border-gold/30 hover:shadow-lg transition-all duration-300 flex flex-col">
      {/* Image + overlays */}
      <div className="relative aspect-square overflow-hidden bg-marble-gray">
        <img
          src={product.image}
          alt={product.alt}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Category badge — top left */}
        <span className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-white/95 backdrop-blur-sm text-charcoal text-[10px] sm:text-xs font-medium px-2 py-0.5 sm:px-3 sm:py-1 rounded-full">
          {product.category}
        </span>

        {/* Sold out badge — top right */}
        {product.available === false && (
          <span className="absolute top-2 right-2 sm:top-3 sm:right-3 bg-charcoal/90 text-white text-[10px] sm:text-xs font-medium px-2 py-0.5 sm:px-3 sm:py-1 rounded-full">
            Sold Out
          </span>
        )}

        {/* View All Photos button — bottom right */}
        <button
          onClick={() => onOpen?.(product)}
          className="absolute bottom-2 right-2 sm:bottom-3 sm:right-3 inline-flex items-center gap-1 bg-white/95 backdrop-blur-sm text-charcoal text-[10px] sm:text-xs font-medium px-2 py-1 sm:px-3 sm:py-1.5 rounded-full shadow hover:bg-gold hover:text-white transition-colors"
          aria-label={`View all photos of ${product.name}`}
        >
          View Photos
        </button>
      </div>

      {/* Content */}
      <div className="p-3 sm:p-5 flex flex-col flex-1">
        {/* Name + Price in one row */}
        <div className="flex items-start justify-between gap-2 mb-1.5 sm:mb-2">
          <h3 className="font-serif text-sm sm:text-lg font-semibold text-charcoal leading-tight line-clamp-2 flex-1">
            {product.name}
          </h3>
          <p className="text-gold font-semibold text-sm sm:text-xl whitespace-nowrap shrink-0">
            {product.priceDisplay}
          </p>
        </div>

        {/* Size + Material (compact on mobile) */}
        <div className="space-y-0.5 sm:space-y-1 mb-2 sm:mb-3 text-[11px] sm:text-sm">
          <div className="flex justify-between text-charcoal/70">
            <span className="font-medium text-charcoal/50">Size</span>
            <span className="text-right">{product.size}</span>
          </div>
          <div className="flex justify-between text-charcoal/70">
            <span className="font-medium text-charcoal/50">Material</span>
            <span className="text-right line-clamp-1">{product.material}</span>
          </div>
        </div>

        {/* Description (mobile: shorter) */}
        <p className="text-charcoal/70 text-[11px] sm:text-sm leading-snug sm:leading-relaxed mb-2 sm:mb-4 line-clamp-2 sm:line-clamp-3">
          {product.description}
        </p>

        {/* Features — 2 columns on mobile, single column on desktop */}
        {product.features?.length > 0 && (
          <ul className="grid grid-cols-2 sm:grid-cols-1 gap-x-2 gap-y-0.5 sm:gap-y-1.5 mb-3 sm:mb-5 text-[10px] sm:text-sm text-charcoal/70">
            {product.features.slice(0, 4).map((feature) => (
              <li key={feature} className="flex items-start gap-1 sm:gap-2">
                <span className="text-gold mt-0.5 shrink-0">✓</span>
                <span className="line-clamp-1">{feature}</span>
              </li>
            ))}
          </ul>
        )}

        {/* CTA buttons */}
        <div className="mt-auto grid grid-cols-2 gap-1.5 sm:gap-2">
          {/* Mobile: Call Now | Desktop: Email Us */}
          <a
            href={callLink}
            className="sm:hidden flex items-center justify-center gap-1 bg-charcoal text-white py-1.5 sm:py-2.5 rounded-full text-[10px] sm:text-xs font-medium hover:bg-charcoal/90 transition-colors"
            aria-label="Call Now"
          >
            <Phone size={12} className="sm:hidden" />
            Call
          </a>

          <a
            href={emailLink}
            className="hidden sm:flex items-center justify-center gap-1.5 bg-charcoal text-white py-1.5 sm:py-2.5 rounded-full text-[10px] sm:text-xs font-medium hover:bg-charcoal/90 transition-colors"
            aria-label="Email Us"
          >
            <Mail size={12} />
            Email
          </a>

          {/* WhatsApp — always visible */}
          <a
            href={whatsappLink(message)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1 bg-gold text-white py-1.5 sm:py-2.5 rounded-full text-[10px] sm:text-xs font-medium hover:bg-gold-light transition-colors"
            aria-label="Enquire on WhatsApp"
          >
            <MessageCircle size={12} />
            Enquire
          </a>
        </div>
      </div>
    </div>
  );
}