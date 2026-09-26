import { Navigation, MapPin } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { site } from "../data/site";

export default function Location() {
  return (
    <section id="location" className="py-20 lg:py-28 bg-marble-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Find Us"
          title="Visit Our Workshop"
          description="Come see the sculptures in person and discuss custom orders directly with us."
        />

        <div className="rounded-2xl overflow-hidden border border-charcoal/5 bg-white">
          <div className="relative aspect-[16/9] lg:aspect-[21/9]">
            <iframe
              title="Sagar Murti Art location"
              src={site.address.mapEmbed}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />

            <a
              href={site.address.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-4 left-4 inline-flex items-center gap-2 bg-white text-charcoal font-medium px-5 py-3 rounded-full shadow-md hover:bg-gold hover:text-white transition-colors"
            >
              <Navigation size={16} />
              Get Directions
            </a>
          </div>

          <div className="p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <MapPin className="text-gold mt-1 shrink-0" size={20} />
              <div>
                <p className="font-semibold text-charcoal">{site.name}</p>
                <p className="text-charcoal/70 text-sm">
                  {site.address.line1}, {site.address.city},{" "}
                  {site.address.state} {site.address.pincode}
                </p>
                <p className="text-charcoal/50 text-xs mt-1">
                  {site.address.plusCode}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}