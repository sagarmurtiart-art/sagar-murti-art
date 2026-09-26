import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { site, whatsappLink } from "../data/site";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Collection", href: "#collection" },
  { label: "Craftsmanship", href: "#craftsmanship" },
  { label: "Gallery", href: "#gallery" },
  { label: "Find Us", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [showExplore, setShowExplore] = useState(false);

  // Show the Explore Collection button once the user scrolls past the hero button
  useEffect(() => {
    const handleScroll = () => {
      // The hero "Explore Collection" button is roughly at ~500px on mobile.
      // Adjust this value if your hero is taller/shorter.
      const threshold = 500;
      setShowExplore(window.scrollY > threshold);
    };

    handleScroll(); // run once on mount
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-ivory/95 backdrop-blur-sm border-b border-charcoal/10">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3">
          <img
            src="/images/branding/logo.svg"
            alt={site.name}
            className="h-10 w-auto"
          />
          <span className="font-serif text-lg font-semibold text-charcoal hidden sm:block">
            {site.name}
          </span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-charcoal/80 hover:text-gold transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <a
          href={whatsappLink("Hi, I am interested in your marble sculptures.")}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden lg:inline-flex items-center gap-2 bg-gold text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-gold-light transition-colors"
        >
          WhatsApp Us
        </a>

        {/* Mobile: Explore Collection + menu button */}
        <div className="flex lg:hidden items-center gap-2">
          {/* Explore Collection button — appears on scroll */}
          <a
            href="#collection"
            className={`inline-flex items-center bg-gold text-white text-xs font-medium px-3 py-2 rounded-full hover:bg-gold-light transition-all duration-300 ${
              showExplore
                ? "opacity-100 translate-y-0 pointer-events-auto"
                : "opacity-0 -translate-y-2 pointer-events-none"
            }`}
            aria-label="Explore Collection"
          >
            Explore Collection
          </a>

          {/* Menu button */}
          <button
            onClick={() => setOpen(!open)}
            className="text-charcoal p-1"
            aria-label="Toggle menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-ivory border-t border-charcoal/10">
          <ul className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block text-charcoal/80 hover:text-gold py-2"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={whatsappLink(
                  "Hi, I am interested in your marble sculptures."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-gold text-white text-center px-5 py-3 rounded-full font-medium"
              >
                WhatsApp Us
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}