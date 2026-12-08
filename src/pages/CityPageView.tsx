import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CityIntro from "@/components/CityIntro";
import Services from "@/components/Services";
import Benefits from "@/components/Benefits";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import type { CityPage } from "@/data/cities";

const CityPageView = ({ city }: { city: CityPage }) => (
  <div className="min-h-screen bg-dark">
    <Header />
    <main>
      <Hero h1={city.h1} eyebrow={city.eyebrow} subtitle={city.heroSubtitle} />
      <CityIntro city={city} />
      {!city.hideServices && <Services />}
      <Benefits />
      <Faq items={city.faq} title={<>{city.label} : <span className="text-gradient-gold">vos questions</span></>} />
      <Contact />
    </main>
    <Footer />
  </div>
);

export default CityPageView;
