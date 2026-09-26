import { whatsappLink } from "../data/site";

export default function Hero() {
  return (
    <section id="home" className="pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 lg:pt-12 pb-16 lg:pb-24">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          {/* Text side */}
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

            <div className="flex flex-wrap gap-x-6 gap-y-2 mb-8 text-sm text-charcoal/70">
              <span>✓ 100% Handcrafted</span>
              <span>✓ Premium White Marble</span>
              <span>✓ Pan India Delivery</span>
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href="#collection"
                className="inline-flex items-center px-6 py-3 bg-charcoal text-white rounded-full font-medium hover:bg-charcoal/90 transition-colors"
              >
                Explore Collection
              </a>
              <a
                href={whatsappLink(
                  "Hi, I am interested in your marble sculptures."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 bg-gold text-white rounded-full font-medium hover:bg-gold-light transition-colors"
              >
                Order on WhatsApp
              </a>
            </div>
          </div>

          {/* Image side — smaller, with experience badge */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-sm lg:max-w-md">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-marble-gray shadow-lg">
                <img
                  src="/images/placeholder.png"
                  alt="Handcrafted marble sculpture"
                  className="w-full h-full object-cover"
                  loading="eager"
                />
              </div>

              {/* Experience badge — bottom-left overlay */}
              <div className="absolute -bottom-5 -left-5 sm:-bottom-6 sm:-left-6 bg-gold text-white rounded-2xl px-5 py-4 shadow-xl">
                <p className="font-serif text-3xl sm:text-4xl font-bold leading-none">
                  20+
                </p>
                <p className="text-xs sm:text-sm mt-1 font-medium tracking-wide">
                  Years of Craft
                </p>
              </div>

              {/* Optional second badge — top-right */}
              <div className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 bg-white border border-charcoal/10 rounded-xl px-4 py-2 shadow-md">
                <p className="text-xs font-semibold text-charcoal">
                  Working Since
                </p>
                <p className="font-serif text-lg font-bold text-gold leading-none">
                  2002
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}