import { site, whatsappLink, callLink, emailLink } from "../data/site";
import { products } from "../data/products";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Collection", href: "#collection" },
  { label: "Craftsmanship", href: "#craftsmanship" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <img
              src="/images/branding/logo-white.svg"
              alt={site.name}
              className="h-10 w-auto mb-4"
            />
            <p className="font-serif text-xl font-semibold mb-1">{site.name}</p>
            <p className="text-white/60 text-sm">{site.tagline}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/60 text-sm hover:text-gold transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Collection */}
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider">
              Collection
            </h4>
            <ul className="space-y-2">
              {products.map((p) => (
                <li key={p.id}>
                  <a
                    href="#collection"
                    className="text-white/60 text-sm hover:text-gold transition-colors"
                  >
                    {p.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider">
              Contact
            </h4>
            <ul className="space-y-3 text-sm text-white/60">
              <li>
                <a href={callLink} className="hover:text-gold">
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={emailLink} className="hover:text-gold">
                  {site.email}
                </a>
              </li>
              <li>
                {site.address.city}, {site.address.state}
                <br />
                {site.address.country}
              </li>
            </ul>

            {/* Social */}
            <div className="flex gap-4 mt-5">
              {site.social.instagram && (
                <a
                  href={site.social.instagram}
                  className="text-white/60 hover:text-gold text-sm"
                >
                  Instagram
                </a>
              )}
              {site.social.facebook && (
                <a
                  href={site.social.facebook}
                  className="text-white/60 hover:text-gold text-sm"
                >
                  Facebook
                </a>
              )}
              <a
                href={whatsappLink("Hi, I am interested in your marble sculptures.")}
                className="text-white/60 hover:text-gold text-sm"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm text-white/40">
          <p>
            © {new Date().getFullYear()} {site.name}. All Rights Reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gold">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-gold">
              Terms & Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}