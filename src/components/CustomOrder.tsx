import { whatsappLink } from "../data/site";

const points = [
  "Custom sizes",
  "Custom designs",
  "Specific deity requirements",
  "Bulk and institutional orders",
];

export default function CustomOrder() {
  return (
    <section className="py-20 lg:py-28 bg-ivory">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-gold text-sm font-semibold tracking-[0.2em] uppercase mb-3">
          Custom Orders
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal mb-4">
          Looking for Something Special?
        </h2>
        <p className="text-charcoal/70 text-lg mb-8 max-w-2xl mx-auto">
          Have a specific deity, size, pose, or design in mind? We also create
          custom marble statues according to your requirements. Share your ideas,
          reference images, preferred size, and requirements with us.
        </p>

        <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 mb-10 text-sm text-charcoal/70">
          {points.map((point) => (
            <span key={point}>✓ {point}</span>
          ))}
        </div>

        <a
          href={whatsappLink(
            "Hello, I am interested in a custom murti. I would like to know about size, design and pricing."
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center px-8 py-3.5 bg-gold text-white rounded-full font-medium hover:bg-gold-light transition-colors"
        >
          Discuss Your Requirement
        </a>
      </div>
    </section>
  );
}