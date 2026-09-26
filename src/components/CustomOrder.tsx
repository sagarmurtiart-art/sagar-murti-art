import { Phone, Mail, MessageCircle } from "lucide-react";
import { whatsappLink, callLink, emailLink } from "../data/site";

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

        {/* 3 CTAs — Call | WhatsApp | Email */}
        <div className="grid grid-cols-3 gap-2 sm:gap-3 max-w-2xl mx-auto">
          {/* Call */}
          <a
            href={callLink}
            className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 bg-charcoal text-white py-3 sm:py-3.5 px-2 rounded-full text-xs sm:text-sm font-medium hover:bg-charcoal/90 transition-colors"
            aria-label="Call Us"
          >
            <Phone size={16} />
            <span>Call</span>
          </a>

          {/* WhatsApp — primary */}
          <a
            href={whatsappLink(
              "Hello, I am interested in a custom murti. I would like to know about size, design and pricing."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 bg-gold text-white py-3 sm:py-3.5 px-2 rounded-full text-xs sm:text-sm font-medium hover:bg-gold-light transition-colors"
            aria-label="WhatsApp Us"
          >
            <MessageCircle size={16} />
            <span>WhatsApp</span>
          </a>

          {/* Email */}
          <a
            href={emailLink}
            className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 bg-charcoal text-white py-3 sm:py-3.5 px-2 rounded-full text-xs sm:text-sm font-medium hover:bg-charcoal/90 transition-colors"
            aria-label="Email Us"
          >
            <Mail size={16} />
            <span>Email</span>
          </a>
        </div>
      </div>
    </section>
  );
}