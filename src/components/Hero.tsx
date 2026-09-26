import { useEffect, useRef, useState } from "react";
import { BadgeCheck } from "lucide-react";
import { whatsappLink } from "../data/site";
import { gallery } from "../data/gallery";

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const total = gallery.length;
  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  // Auto-advance every 1 second unless paused
  useEffect(() => {
    if (paused || total <= 1) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % total);
    }, 1700);
    return () => clearInterval(timer);
  }, [paused, total]);

  // Swipe handlers (mobile)
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchEndX.current = null;
    setPaused(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) {
      setPaused(false);
      return;
    }
    const distance = touchStartX.current - touchEndX.current;
    const minSwipe = 50;

    if (distance > minSwipe) next();
    else if (distance < -minSwipe) prev();

    touchStartX.current = null;
    touchEndX.current = null;
    setPaused(false);
  };

  // Reusable slider JSX
  const slider = (
    <div className="relative w-full max-w-sm lg:max-w-md">
      <div
        className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-marble-gray shadow-lg"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {gallery.map((item, i) => (
          <img
            key={item.id}
            src={item.image}
            alt={item.alt}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
            loading={i === 0 ? "eager" : "lazy"}
            draggable={false}
          />
        ))}

        {/* Trustified badge — bottom center */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-sm text-charcoal text-xs font-semibold px-3 py-1.5 rounded-full shadow">
          <BadgeCheck size={14} className="text-green-600" />
          Trustified
        </div>

        {/* Dots */}
        {total > 1 && (
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex gap-1.5">
            {gallery.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Go to photo ${i + 1}`}
                className={`h-2 rounded-full transition-all ${
                  i === index
                    ? "w-6 bg-white"
                    : "w-2 bg-white/50 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Experience badge — bottom-left overlay */}
      {/* Experience badge — bottom-left overlay */}
<div className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 bg-gold text-white rounded-xl sm:rounded-2xl px-3 py-2.5 sm:px-5 sm:py-4 shadow-xl z-10">
  <p className="font-serif text-xl sm:text-4xl font-bold leading-none">
    20+
  </p>
  <p className="text-[10px] sm:text-sm mt-0.5 sm:mt-1 font-medium tracking-wide">
    Years of Craft
  </p>
</div>

      {/* Working since badge — top-right overlay */}
      <div className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 bg-white border border-charcoal/10 rounded-xl px-4 py-2 shadow-md z-10">
        <p className="text-xs font-semibold text-charcoal">Working Since</p>
        <p className="font-serif text-lg font-bold text-gold leading-none">
          2002
        </p>
      </div>
    </div>
  );

  // Reusable CTAs
  const ctas = (
    <div className="flex flex-wrap gap-3 sm:gap-4">
      <a
        href="#collection"
        className="inline-flex items-center justify-center px-5 sm:px-6 py-3 bg-charcoal text-white rounded-full font-medium text-sm hover:bg-charcoal/90 transition-colors flex-1 sm:flex-none"
      >
        Explore Collection
      </a>
      <a
        href={whatsappLink("Hi, I am interested in your marble sculptures.")}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center px-5 sm:px-6 py-3 bg-gold text-white rounded-full font-medium text-sm hover:bg-gold-light transition-colors flex-1 sm:flex-none"
      >
        Order on WhatsApp
      </a>
    </div>
  );

  return (
    <section id="home" className="pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 lg:pt-12 pb-16 lg:pb-24">
        {/* ========== MOBILE LAYOUT (stacked in the order you asked) ========== */}
        <div className="lg:hidden space-y-6">
          {/* 1. Eyebrow + Heading */}
          <div className="text-center">
            <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-3">
              Sagar Murti Art
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal leading-tight">
              Premium Handcrafted
              <br />
              Marble Statues
            </h1>
          </div>

          {/* 2. Image slider */}
          <div className="flex justify-center">{slider}</div>

          {/* 3. Buttons side by side */}
          {ctas}

          {/* 4. Tagline + highlights below */}
          <div className="text-center pt-2">
            <p className="text-charcoal/70 text-base mb-4">
              Bring timeless craftsmanship and divine beauty into your home,
              temple, or sacred space.
            </p>
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs text-charcoal/70">
              <span>✓ 100% Handcrafted</span>
              <span>✓ Premium White Marble</span>
              <span>✓ Pan India Delivery</span>
            </div>
          </div>
        </div>

        {/* ========== DESKTOP LAYOUT (unchanged) ========== */}
        <div className="hidden lg:grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          {/* Left — Text */}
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

            {ctas}
          </div>

          {/* Right — Slider */}
          <div className="relative flex justify-center lg:justify-end">
            {slider}
          </div>
        </div>
      </div>
    </section>
  );
}