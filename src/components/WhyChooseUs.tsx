import { Hand, Diamond, Sparkles, Truck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { whyChooseUs } from "../data/whyChooseUs";

const iconMap: Record<string, LucideIcon> = {
  hand: Hand,
  diamond: Diamond,
  sparkles: Sparkles,
  truck: Truck,
};

export default function WhyChooseUs() {
  return (
    <section className="py-20 lg:py-28 bg-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Why Choose Us"
          title="The Sagar Murti Art Promise"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyChooseUs.map((item) => {
            const Icon = iconMap[item.icon] || Hand;
            return (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-6 border border-charcoal/5"
              >
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mb-4">
                  <Icon size={22} className="text-gold" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-charcoal mb-2">
                  {item.title}
                </h3>
                <p className="text-charcoal/70 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}