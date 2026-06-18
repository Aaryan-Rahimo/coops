import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import SocialProofBar from "@/components/sections/SocialProofBar";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import ServiceAreaMap from "@/components/sections/ServiceAreaMap";
import Process from "@/components/sections/Process";
import Gallery from "@/components/sections/Gallery";
import Reviews from "@/components/sections/Reviews";
import Pricing from "@/components/sections/Pricing";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <SocialProofBar />
        <About />
        <Services />
        <ServiceAreaMap />
        <Process />
        <Gallery />
        <Reviews />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
