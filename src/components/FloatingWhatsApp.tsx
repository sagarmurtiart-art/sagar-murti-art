import { MessageCircle } from "lucide-react";
import { whatsappLink } from "../data/site";

export default function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink("Hi, I am interested in your marble sculptures.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-4 sm:bottom-6 sm:right-6 z-40 bg-[#25D366] text-white p-3 sm:p-4 rounded-full shadow-lg hover:scale-110 transition-transform"
    >
      <MessageCircle size={20} className="sm:hidden" />
      <MessageCircle size={24} className="hidden sm:block" />
    </a>
  );
}