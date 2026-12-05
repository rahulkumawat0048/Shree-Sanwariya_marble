import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import Collections from "@/components/home/Collections";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Gallery from "@/components/home/Gallery";
import Contact from "@/components/home/Contact";
import WhatsAppButton from "@/components/common/WhatsAppButton";

export default function Home() {
  return (
    <main className="w-full overflow-x-clip">
      <Navbar />
      <Hero />
      <About />
      <Collections />
      <WhyChooseUs />
      <Gallery />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
