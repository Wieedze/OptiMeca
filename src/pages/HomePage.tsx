import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Benefits from "@/components/Benefits";
import Expertise from "@/components/Expertise";
import GooglePhotos from "@/components/GooglePhotos";
import Zones from "@/components/Zones";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { generalFaq } from "@/data/faq";

const HomePage = () => (
  <div className="min-h-screen bg-dark">
    <Header />
    <main>
      <Hero />
      <Services />
      <Benefits />
      <GooglePhotos />
      <Expertise />
      <Zones />
      <Faq items={generalFaq} />
      <Contact />
    </main>
    <Footer />
  </div>
);

export default HomePage;
