import SectionHeading from "./SectionHeading";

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
  return (
    <section id="about" className="py-20 lg:py-28 bg-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Intro line */}
        <SectionHeading
          label="About Us"
          title="Handcrafted Marble Murtis, Made with Devotion"
          description="Since 2002, Sagar Murti Art has been creating timeless marble murtis and statues — combining traditional craftsmanship with premium marble from across India."
        />

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left — Image */}
          <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-marble-gray">
            <img
              src="/images/placeholder.png"
              alt="Sagar Murti Art workshop"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>

          {/* Right — Full story */}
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

            {/* Marble types + product categories */}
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

            {/* Small stats/highlights row */}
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