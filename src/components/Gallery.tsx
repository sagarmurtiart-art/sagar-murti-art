import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { gallery } from "../data/gallery";

export default function Gallery() {
  const [selected, setSelected] = useState<number | null>(null);

  const close = () => setSelected(null);
  const prev = () =>
    setSelected((s) => (s === null ? null : (s - 1 + gallery.length) % gallery.length));
  const next = () =>
    setSelected((s) => (s === null ? null : (s + 1) % gallery.length));

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-marble-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Gallery"
          title="Our Murti Showcase"
          description="Take a glimpse into our collection of handcrafted marble statues and the artistry behind each piece."
        />

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {gallery.map((item, i) => (
            <button
              key={item.id}
              onClick={() => setSelected(i)}
              className={`overflow-hidden rounded-xl bg-marble-white group ${
                i % 5 === 0 ? "md:row-span-2 md:col-span-1" : ""
              }`}
            >
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                className="w-full h-full object-cover aspect-square group-hover:scale-105 transition-transform duration-500"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selected !== null && (
        <div
          className="fixed inset-0 z-[100] bg-charcoal/95 flex items-center justify-center p-4"
          onClick={close}
        >
          <button
            onClick={close}
            className="absolute top-4 right-4 text-white/80 hover:text-white"
            aria-label="Close"
          >
            <X size={32} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            className="absolute left-4 text-white/80 hover:text-white"
            aria-label="Previous"
          >
            <ChevronLeft size={40} />
          </button>
          <img
            src={gallery[selected].image}
            alt={gallery[selected].alt}
            className="max-h-[85vh] max-w-full rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            className="absolute right-4 text-white/80 hover:text-white"
            aria-label="Next"
          >
            <ChevronRight size={40} />
          </button>
        </div>
      )}
    </section>
  );
}