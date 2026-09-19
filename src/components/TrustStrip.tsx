const items = [
  { icon: "🤲", title: "100% Handcrafted", desc: "Traditional craftsmanship" },
  { icon: "◇", title: "Premium Marble", desc: "Carefully selected quality" },
  { icon: "✦", title: "Custom Orders", desc: "Made to your requirements" },
  { icon: "🚚", title: "Pan India Delivery", desc: "Secure packaging" },
];
export default function TrustStrip() {
  return (
    <section className="bg-gradient-to-b from-gold/5 to-ivory border-y border-gold/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {items.map((item) => (
            <div key={item.title} className="flex items-start gap-3">
              <span className="text-2xl shrink-0">{item.icon}</span>
              <div>
                <p className="font-semibold text-sm text-charcoal">{item.title}</p>
                <p className="text-charcoal/60 text-xs mt-0.5">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}