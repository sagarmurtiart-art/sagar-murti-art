import type { Product } from "../types";
import { whatsappLink } from "../data/site";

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
      {/* Image (clickable to open modal) */}
      <button
        onClick={() => onOpen?.(product)}
        className="relative aspect-square overflow-hidden bg-marble-gray text-left"
        aria-label={`View ${product.name}`}
      >
        <img
          src={product.image}
          alt={product.alt}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm text-charcoal text-xs font-medium px-3 py-1 rounded-full">
          {product.category}
        </span>

        {product.available === false && (
          <span className="absolute top-3 right-3 bg-charcoal/90 text-white text-xs font-medium px-3 py-1 rounded-full">
            Sold Out
          </span>
        )}

        {/* Photo count badge — helps you verify gallery works */}
        {product.gallery.length > 1 && (
          <span className="absolute bottom-3 right-3 bg-charcoal/80 text-white text-xs font-medium px-2.5 py-1 rounded-full">
            {product.gallery.length} photos
          </span>
        )}
      </button>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-serif text-lg font-semibold text-charcoal mb-2 line-clamp-2">
          {product.name}
        </h3>

        <p className="text-gold font-semibold text-xl mb-3">
          {product.priceDisplay}
        </p>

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

        <p className="text-charcoal/70 text-sm leading-relaxed mb-4 line-clamp-3">
          {product.description}
        </p>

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

        <div className="mt-auto flex flex-col gap-2">
          <button
            onClick={() => onOpen?.(product)}
            className="block text-center w-full border border-charcoal/20 text-charcoal py-2.5 rounded-full text-sm font-medium hover:bg-charcoal/5 transition-colors"
          >
            View Photos
          </button>
          <a
            href={whatsappLink(message)}
            target="_blank"
            rel="noopener noreferrer"
            className="block text-center w-full bg-charcoal text-white py-2.5 rounded-full text-sm font-medium hover:bg-gold transition-colors"
          >
            Enquire on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}