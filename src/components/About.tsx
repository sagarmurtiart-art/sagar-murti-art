import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-marble-gray order-2 lg:order-1">
            <img
             src="/images/placeholder.png"
              alt="Sagar Murti Art workshop"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>

          {/* Text */}
          <div className="order-1 lg:order-2">
            <SectionHeading
              label="About Us"
              title="Crafting Devotion in Every Detail"
              align="left"
            />
            <div className="space-y-4 text-charcoal/70">
              <p>
                At Sagar Murti Art, every murti is created with patience,
                precision, and devotion. Our handcrafted marble statues combine
                traditional sculpting techniques with carefully finished details
                to create timeless pieces for homes, temples, and sacred spaces.
              </p>
              <p>
                Based in Rajasthan, our workshop brings together skilled artisans
                and generations of craftsmanship. From selecting the marble to
                carving, polishing, and finishing, every stage is handled with
                care.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-6 text-sm">
              <div>
                <p className="font-semibold text-charcoal">
                  Traditional Craftsmanship
                </p>
                <p className="text-charcoal/60">Generations of skill</p>
              </div>
              <div>
                <p className="font-semibold text-charcoal">Rajasthan, India</p>
                <p className="text-charcoal/60">Our workshop</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}