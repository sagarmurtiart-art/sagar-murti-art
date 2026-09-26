import { MapPin, Phone, Mail, Clock, Navigation } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { site, whatsappLink, callLink, emailLink } from "../data/site";

export default function Contact() {
  return (
    <section id="contact" className="py-20 lg:py-28 bg-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Contact Us"
          title="Get in Touch with Sagar Murti Art"
          description="Looking for a specific murti, a custom size, or simply want to know more about our collection? Reach out to us directly."
        />

        <div className="grid lg:grid-cols-2 gap-12">
          {/* LEFT — Contact info */}
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <MapPin className="text-gold mt-1" size={20} />
              <div>
                <p className="font-semibold text-charcoal">Visit Our Workshop</p>
                <p className="text-charcoal/70 text-sm">
                  {site.address.line1}, {site.address.city}
                  <br />
                  {site.address.state} {site.address.pincode},{" "}
                  {site.address.country}
                </p>
                <p className="text-charcoal/50 text-xs mt-1">
                  {site.address.plusCode}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone className="text-gold mt-1" size={20} />
              <div>
                <p className="font-semibold text-charcoal">Call Us</p>
                <a
                  href={callLink}
                  className="text-charcoal/70 text-sm hover:text-gold"
                >
                  {site.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Mail className="text-gold mt-1" size={20} />
              <div>
                <p className="font-semibold text-charcoal">Email Us</p>
                <a
                  href={emailLink}
                  className="text-charcoal/70 text-sm hover:text-gold"
                >
                  {site.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Clock className="text-gold mt-1" size={20} />
              <div>
                <p className="font-semibold text-charcoal">Business Hours</p>
                <p className="text-charcoal/70 text-sm">
                  {site.businessHours.weekdays}
                  <br />
                  {site.businessHours.sunday}
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT — Map + CTA buttons */}
          <div className="bg-white rounded-2xl border border-charcoal/5 overflow-hidden flex flex-col">
  {/* Map with fallback */}
  <div
    className="relative overflow-hidden"
    style={{ height: "320px", backgroundColor: "#F5F2ED" }}
  >
    {/* Fallback static map image */}
    <img
      src="https://staticmap.openstreetmap.de/staticmap.php?center=27.669036,77.071791&zoom=16&size=800x400"
      alt="Sagar Murti Art location map"
      className="absolute inset-0 w-full h-full object-cover"
      onError={(e) => {
        (e.target as HTMLImageElement).style.display = "none";
      }}
    />

    {/* Interactive map */}
    <iframe
      title="Sagar Murti Art location"
      src={site.address.mapEmbed}
      className="absolute inset-0 w-full h-full border-0"
      loading="lazy"
      style={{ zIndex: 1 }}
    />

    {/* Get Directions button — bottom-right, small */}
    <a
      href={site.address.mapUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 bg-white text-charcoal text-xs sm:text-sm font-medium px-3 py-2 rounded-full shadow-lg hover:bg-gold hover:text-white transition-colors"
    >
      <Navigation size={14} />
      Get Directions
    </a>
  </div>

  {/* Buttons below map */}
  <div className="p-6 sm:p-8">
    <h3 className="font-serif text-2xl font-semibold text-charcoal mb-1">
      {site.owner}
    </h3>
    <p className="text-charcoal/60 text-sm mb-6">{site.name}</p>

    <div className="space-y-3">
      <a
        href={whatsappLink("Hi, I am interested in your marble sculptures.")}
        target="_blank"
        rel="noopener noreferrer"
        className="block text-center bg-gold text-white py-3 rounded-full font-medium hover:bg-gold-light transition-colors"
      >
        WhatsApp Us
      </a>
      <a
        href={callLink}
        className="block text-center bg-charcoal text-white py-3 rounded-full font-medium hover:bg-charcoal/90 transition-colors"
      >
        Call Now
      </a>
      <a
        href={emailLink}
        className="block text-center border border-charcoal/20 text-charcoal py-3 rounded-full font-medium hover:bg-charcoal/5 transition-colors"
      >
        Send Email
      </a>
    </div>
  </div>
</div>
        </div>
      </div>
    </section>
  );
}