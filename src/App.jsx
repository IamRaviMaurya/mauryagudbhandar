import Header from "./components/Header.jsx";
import { useScrollReveal } from "./hooks/useScrollReveal.js";
import B2BSection from "./sections/B2BSection.jsx";
import ContactSection from "./sections/ContactSection.jsx";
import HeroSection from "./sections/HeroSection.jsx";
import IntroSection from "./sections/IntroSection.jsx";
import ProcessSection from "./sections/ProcessSection.jsx";
import ProductsSection from "./sections/ProductsSection.jsx";
import QualitySection from "./sections/QualitySection.jsx";
import StorySection from "./sections/StorySection.jsx";
import TestimonialSection from "./sections/TestimonialSection.jsx";
import TrustStrip from "./sections/TrustStrip.jsx";

function App() {
  useScrollReveal();

  return (
    <div className="site-shell">
      <Header />
      <main>
        <HeroSection />
        <TrustStrip />
        <IntroSection />
        <ProductsSection />
        <ProcessSection />
        <StorySection />
        <QualitySection />
        <B2BSection />
        <TestimonialSection />
        <ContactSection />
      </main>
    </div>
  );
}

export default App;
