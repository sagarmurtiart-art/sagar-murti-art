import { whatsappLink } from "../data/site";

export default function CTA() {
  return (
    <section className="py-20 lg:py-28 bg-charcoal text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
          Bring Timeless Craftsmanship Home
        </h2>
        <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">
          Whether you're looking for a traditional murti, a custom sculpture, or
          a special piece for your temple or home, we'd love to hear from you.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="#collection"
            className="inline-flex items-center px-7 py-3.5 bg-white text-charcoal rounded-full font-medium hover:bg-white/90 transition-colors"
          >
            Explore Collection
          </a>
          <a
            href={whatsappLink(
              "Hi, I am interested in your marble sculptures."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-7 py-3.5 bg-gold text-white rounded-full font-medium hover:bg-gold-light transition-colors"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}