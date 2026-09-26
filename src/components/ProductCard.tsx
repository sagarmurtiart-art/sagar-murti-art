import { Phone, Mail, MessageCircle, Images, Info, Ruler } from "lucide-react";
import type { Product } from "../types";
import { whatsappLink, callLink, emailLink } from "../data/site";

interface Props {
  product: Product;
  onOpen?: (product: Product) => void;
  onInfo?: (product: Product) => void;
}

export default function ProductCard({ product, onOpen, onInfo }: Props) {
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

        {/* Stacked action buttons — bottom right */}
        <div className="absolute bottom-2 right-2 sm:bottom-3 sm:right-3 flex flex-col items-end gap-1.5">
          <button
            onClick={() => onInfo?.(product)}
            className="inline-flex items-center justify-center gap-1 bg-white/95 backdrop-blur-sm text-charcoal text-[10px] sm:text-xs font-medium py-1 sm:py-1.5 px-2 sm:px-3 rounded-full shadow hover:bg-gold hover:text-white transition-colors min-w-[88px] sm:min-w-[120px]"
            aria-label={`More info about ${product.name}`}
          >
            <Info size={12} />
            More Info
          </button>

          <button
            onClick={() => onOpen?.(product)}
            className="inline-flex items-center justify-center gap-1 bg-white/95 backdrop-blur-sm text-charcoal text-[10px] sm:text-xs font-medium py-1 sm:py-1.5 px-2 sm:px-3 rounded-full shadow hover:bg-gold hover:text-white transition-colors min-w-[88px] sm:min-w-[120px]"
            aria-label={`View all photos of ${product.name}`}
          >
            <Images size={12} />
            View All
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-3 sm:p-5 flex flex-col flex-1">
        {/* Name */}
        <h3 className="font-serif text-sm sm:text-lg font-semibold text-charcoal leading-tight line-clamp-2 mb-2">
          {product.name}
        </h3>

        {/* Price + Size in one row */}
        <div className="flex items-center justify-between gap-2 mb-2">
          <p className="text-gold font-semibold text-sm sm:text-xl whitespace-nowrap">
            {product.priceDisplay}
          </p>
          <p className="text-[10px] sm:text-xs text-charcoal/60 whitespace-nowrap">
            {product.size}
          </p>
        </div>

        {/* Material */}
        <p className="text-[10px] sm:text-xs text-charcoal/60 mb-3">
          {product.material}
        </p>

        {/* Custom Size Available */}
        {product.customizable && (
          <p className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-semibold text-green-700 bg-green-50 border border-green-200 px-2 py-1 rounded-full w-fit mb-3">
            <Ruler size={11} />
            <span className="hidden sm:inline">Custom Size Available</span>
            <span className="sm:hidden">Custom Size</span>
          </p>
        )}

        {/* CTAs */}
        <div className="mt-auto grid grid-cols-2 gap-1.5 sm:gap-2">
          <a
            href={callLink}
            className="sm:hidden flex items-center justify-center gap-1 bg-charcoal text-white py-2 sm:py-2.5 rounded-full text-[10px] sm:text-xs font-medium hover:bg-charcoal/90 transition-colors"
            aria-label="Call Now"
          >
            <Phone size={12} />
            Call
          </a>
          <a
            href={emailLink}
            className="hidden sm:flex items-center justify-center gap-1.5 bg-charcoal text-white py-2 sm:py-2.5 rounded-full text-[10px] sm:text-xs font-medium hover:bg-charcoal/90 transition-colors"
            aria-label="Email Us"
          >
            <Mail size={12} />
            Email
          </a>

          <a
            href={whatsappLink(message)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1 bg-gold text-white py-2 sm:py-2.5 rounded-full text-[10px] sm:text-xs font-medium hover:bg-gold-light transition-colors"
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