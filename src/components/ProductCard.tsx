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
    <div className="group bg-white rounded-2xl overflow-hidden border border-charcoal/5 hover:border-gold/30 hover:shadow-lg transition-all duration-300 flex flex-col">
      {/* Image + overlays */}
      <div className="relative aspect-square overflow-hidden bg-marble-gray">
        <img
          src={product.image}
          alt={product.alt}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Category badge — top left */}
        <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm text-charcoal text-xs font-medium px-3 py-1 rounded-full">
          {product.category}
        </span>

        {/* Sold out badge — top right */}
        {product.available === false && (
          <span className="absolute top-3 right-3 bg-charcoal/90 text-white text-xs font-medium px-3 py-1 rounded-full">
            Sold Out
          </span>
        )}

        {/* View All Photos button — bottom right */}
        <button
          onClick={() => onOpen?.(product)}
          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-sm text-charcoal text-xs font-medium px-3 py-1.5 rounded-full shadow hover:bg-gold hover:text-white transition-colors"
          aria-label={`View all photos of ${product.name}`}
        >
          View All Photos
        </button>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        {/* Name */}
        <h3 className="font-serif text-lg font-semibold text-charcoal mb-2 line-clamp-2">
          {product.name}
        </h3>

        {/* Price */}
        <p className="text-gold font-semibold text-xl mb-3">
          {product.priceDisplay}
        </p>

        {/* Size + Material */}
        <div className="space-y-1 mb-3 text-sm">
          <div className="flex justify-between text-charcoal/70">
            <span className="font-medium text-charcoal/50">Size</span>
            <span className="text-right">{product.size}</span>
          </div>
          <div className="flex justify-between text-charcoal/70">
            <span className="font-medium text-charcoal/50">Material</span>
            <span className="text-right">{product.material}</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-charcoal/70 text-sm leading-relaxed mb-4 line-clamp-3">
          {product.description}
        </p>

        {/* Features */}
        {product.features?.length > 0 && (
          <ul className="space-y-1.5 mb-5 text-sm text-charcoal/70">
            {product.features.slice(0, 4).map((feature) => (
              <li key={feature} className="flex items-start gap-2">
                <span className="text-gold mt-0.5">✓</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        )}

        {/* CTA buttons — 2 columns, side by side */}
        <div className="mt-auto grid grid-cols-2 gap-2">
          {/* Mobile: Call Now | Desktop: Email Us */}
          <a
            href={callLink}
            className="sm:hidden flex items-center justify-center gap-1.5 bg-charcoal text-white py-2.5 rounded-full text-xs font-medium hover:bg-charcoal/90 transition-colors"
            aria-label="Call Now"
          >
            <Phone size={14} />
            Call Now
          </a>

          <a
            href={emailLink}
            className="hidden sm:flex items-center justify-center gap-1.5 bg-charcoal text-white py-2.5 rounded-full text-xs font-medium hover:bg-charcoal/90 transition-colors"
            aria-label="Email Us"
          >
            <Mail size={14} />
            Email Us
          </a>

          {/* WhatsApp — always visible */}
          <a
            href={whatsappLink(message)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 bg-gold text-white py-2.5 rounded-full text-xs font-medium hover:bg-gold-light transition-colors"
            aria-label="Enquire on WhatsApp"
          >
            <MessageCircle size={14} />
            Enquire
          </a>
        </div>
      </div>
    </div>
  );
}