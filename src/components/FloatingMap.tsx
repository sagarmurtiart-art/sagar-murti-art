import { MapPin } from "lucide-react";
import { site } from "../data/site";

export default function FloatingMap() {
  return (
    <a
      href={site.address.mapUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Get Directions"
      className="fixed bottom-24 right-4 sm:bottom-24 sm:right-6 z-40 bg-gold text-white p-3 sm:p-4 rounded-full shadow-lg hover:scale-110 hover:bg-gold-light transition-all"
    >
      <MapPin size={20} className="sm:hidden" />
      <MapPin size={24} className="hidden sm:block" />
    </a>
  );
}