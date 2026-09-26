import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import TrustStrip from "../components/TrustStrip";
import About from "../components/About";
import Collection from "../components/Collection";
import CustomOrder from "../components/CustomOrder";
import Craftsmanship from "../components/Craftsmanship";
import WhyChooseUs from "../components/WhyChooseUs";
import Gallery from "../components/Gallery";
import Contact from "../components/Contact";
import CTA from "../components/CTA";
import Footer from "../components/Footer";
import FloatingWhatsApp from "../components/FloatingWhatsApp";
import FloatingMap from "../components/FloatingMap";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <About />
        <Collection />
        <CustomOrder />
        <Craftsmanship />
        <WhyChooseUs />
        <Gallery />
        <Contact />
        <CTA />
      </main>
      <Footer />
      <FloatingMap />
      <FloatingWhatsApp />
    </>
  );
}