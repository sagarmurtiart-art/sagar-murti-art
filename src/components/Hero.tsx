import { whatsappLink } from "../data/site";

export default function Hero() {
  return (
    <section id="home" className="pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div>
            <p className="text-gold text-sm font-semibold tracking-[0.2em] uppercase mb-4">
              Sagar Murti Art
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-charcoal leading-tight mb-6">
              Premium Handcrafted
              <br />
              Marble Statues
            </h1>
            <p className="text-charcoal/70 text-lg mb-8 max-w-lg">
              Bring timeless craftsmanship and divine beauty into your home,
              temple, or sacred space.
            </p>

            {/* Highlights */}
            <div className="flex flex-wrap gap-x-6 gap-y-2 mb-8 text-sm text-charcoal/70">
              <span>✓ 100% Handcrafted</span>
              <span>✓ Premium White Marble</span>
              <span>✓ Pan India Delivery</span>
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4">
              <a
                href="#collection"
                className="inline-flex items-center px-6 py-3 bg-charcoal text-white rounded-full font-medium hover:bg-charcoal/90 transition-colors"
              >
                Explore Collection
              </a>
              <a
                href={whatsappLink("Hi, I am interested in your marble sculptures.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 bg-gold text-white rounded-full font-medium hover:bg-gold-light transition-colors"
              >
                Order on WhatsApp
              </a>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-marble-gray">
              <img
                src="/images/placeholder.png"
                alt="Handcrafted marble sculpture"
                className="w-full h-full object-cover"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}