import SectionHeading from "./SectionHeading";
import { craftsmanship } from "../data/craftsmanship";

export default function Craftsmanship() {
  return (
    <section id="craftsmanship" className="py-20 lg:py-28 bg-marble-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Our Craft"
          title="From Our Hands to Your Home"
          description="Every sculpture passes through a careful process where traditional craftsmanship meets attention to detail."
        />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {craftsmanship.map((step) => (
            <div key={step.number}>
              <p className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-gold/30 mb-2 sm:mb-4">
                {step.number}
              </p>
              <h3 className="font-serif text-sm sm:text-lg lg:text-xl font-semibold text-charcoal mb-1 sm:mb-2">
                {step.title}
              </h3>
              <p className="text-charcoal/70 text-[11px] sm:text-sm leading-snug sm:leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}