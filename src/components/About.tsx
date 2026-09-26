import { useEffect, useRef, useState } from "react";
import SectionHeading from "./SectionHeading";
import { gallery } from "../data/gallery";

const marbleTypes = [
  "Makrana Marble Statue",
  "Vietnam Marble Statue",
  "Indian Marble Statue",
  "Human Statue",
  "Idol",
  "Temple",
  "Old Statue",
  "Rajgir Marble Statue",
  "Rajnagar Marble Statue",
];

export default function About() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const total = gallery.length;
  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  useEffect(() => {
    if (paused || total <= 1) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % total);
    }, 1700);
    return () => clearInterval(timer);
  }, [paused, total]);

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

  // Reusable slider (used in both mobile float and desktop grid layouts)
  const slider = (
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
          loading="lazy"
          draggable={false}
        />
      ))}

      {/* Dots at the bottom */}
      {total > 1 && (
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 flex gap-1">
          {gallery.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Go to photo ${i + 1}`}
              className={`h-1.5 sm:h-2 rounded-full transition-all ${
                i === index
                  ? "w-4 sm:w-6 bg-white"
                  : "w-1.5 sm:w-2 bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );

  return (
    <section id="about" className="py-20 lg:py-28 bg-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Intro */}
        <SectionHeading
          label="About Us"
          title="Handcrafted Marble Murtis, Made with Devotion"
          description="Since 2002, Sagar Murti Art has been creating timeless marble murtis and statues — combining traditional craftsmanship with premium marble from across India."
        />

        {/* ============= MOBILE LAYOUT (side-by-side with float) ============= */}
        <div className="lg:hidden">
          {/* Image floats left so text wraps beside then continues below */}
          <div className="float-left w-[45%] mr-3 mb-3">{slider}</div>

          {/* Text — flows to the right of the image, then wraps below */}
          <p className="text-charcoal/70 text-xs leading-snug mb-3">
            <span className="font-semibold text-charcoal">
              Sagar Murti Art,
            </span>{" "}
            working since 2002, is a manufacturer and supplier of unique styles
            and beautifully designed murtis and statues. We provide various
            types of statues including Marble Ganesh, Durga, Hanuman, Sai Baba,
            Ram Darbar, God, Laxmi Narayan, Radha Krishna, Buddha, Dattatreya,
            Saraswati, Goddess, Kali Maa, Temple, and Shiv Parvati statues.
          </p>

          <p className="text-charcoal/70 text-xs leading-snug mb-3 clear-none">
            Our workshop is located in{" "}
            <span className="font-semibold text-charcoal">
              Gopalgarh, Pahari (321204), Rajasthan
            </span>{" "}
            and is one of the leading sellers of listed products. Buy marble
            murti statues and marble idols in bulk from us for the best quality
            products and service.
          </p>

          {/* Clear the float so this section sits below everything */}
          <div className="clear-both" />

          {/* Marble types */}
          <div className="pt-4">
            <p className="font-serif text-base font-semibold text-charcoal mb-3">
              We specialize in:
            </p>
            <ul className="grid grid-cols-2 gap-x-3 gap-y-2">
              {marbleTypes.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-1.5 text-[11px] text-charcoal/70"
                >
                  <span className="text-gold mt-0.5 shrink-0">✓</span>
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-4 pt-5 mt-5 border-t border-charcoal/10">
            <div>
              <p className="font-serif text-xl font-bold text-gold">2002</p>
              <p className="text-charcoal/60 text-[10px] mt-0.5">Working since</p>
            </div>
            <div>
              <p className="font-serif text-xl font-bold text-gold">100%</p>
              <p className="text-charcoal/60 text-[10px] mt-0.5">Handcrafted</p>
            </div>
            <div>
              <p className="font-serif text-xl font-bold text-gold">
                Rajasthan
              </p>
              <p className="text-charcoal/60 text-[10px] mt-0.5">Made in</p>
            </div>
          </div>
        </div>

        {/* ============= DESKTOP LAYOUT (unchanged) ============= */}
        <div className="hidden lg:grid lg:grid-cols-2 gap-12 items-start">
          {/* Left — slider */}
          <div>{slider}</div>

          {/* Right — text */}
          <div className="space-y-6">
            <p className="text-charcoal/70 leading-relaxed">
              <span className="font-semibold text-charcoal">
                Sagar Murti Art, working since 2002,
              </span>{" "}
              is a manufacturer and supplier of unique styles and beautifully
              designed murtis and statues. We provide various types of statues
              including{" "}
              <span className="text-charcoal">
                Marble Ganesh Statue, Marble Durga Statue, Marble Hanuman
                Statue, Marble Sai Baba Statue, Marble Ram Darbar Statue,
                Marble God Statue, Marble Laxmi Narayan Statue, Marble Radha
                Krishna Statue, Marble Buddha Statue, Marble Dattatreya Statue,
                Marble Saraswati Statue, Marble Goddess Statue, Marble Kali Maa
                Statue, Marble Temple, and Marble Shiv Parvati Statue
              </span>{" "}
              among others.
            </p>

            <p className="text-charcoal/70 leading-relaxed">
              Our workshop is located in{" "}
              <span className="font-semibold text-charcoal">
                Gopalgarh, Pahari (321204), Rajasthan
              </span>{" "}
              and is one of the leading sellers of listed products. Buy marble
              murti statues and marble idols in bulk from us for the best
              quality products and service.
            </p>

            <div className="pt-4">
              <p className="font-serif text-lg font-semibold text-charcoal mb-4">
                We specialize in:
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                {marbleTypes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-charcoal/70"
                  >
                    <span className="text-gold mt-0.5 shrink-0">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-charcoal/10">
              <div>
                <p className="font-serif text-2xl font-bold text-gold">2002</p>
                <p className="text-charcoal/60 text-xs mt-1">Working since</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-bold text-gold">100%</p>
                <p className="text-charcoal/60 text-xs mt-1">Handcrafted</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-bold text-gold">
                  Rajasthan
                </p>
                <p className="text-charcoal/60 text-xs mt-1">Made in</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}