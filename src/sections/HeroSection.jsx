import { ArrowRight } from "lucide-react";
import BilingualText from "../components/BilingualText.jsx";

function HeroSection() {
  return (
    <section className="hero" id="home">
      <div className="hero-media" aria-hidden="true" />
      <div className="hero-overlay" aria-hidden="true" />
      <div className="hero-content">
        <p className="eyebrow hero-eyebrow">
          <span>Farm-to-table | Chemical-free | Traditional</span>
          <span lang="hi">खेत से मेज़ तक | रसायन-मुक्त | पारंपरिक</span>
        </p>
        <h1>Pure Jaggery, Crafted with Integrity.</h1>
        <p className="hero-title-hi font-hindi-heading" lang="hi">
          शुद्ध गुड़, ईमानदारी से बनाया गया।
        </p>
        <p className="hero-copy">
          Chemical-free gud made from carefully sourced sugarcane, slow-boiled through a
          traditional process, and packed for modern homes and serious buyers.
        </p>
        <p className="hero-hindi" lang="hi">
          सावधानी से चुने गए गन्ने से बना रसायन-मुक्त गुड़, पारंपरिक तरीके से धीमी आँच पर पकाया गया और आधुनिक घरों व गंभीर खरीदारों के लिए पैक किया गया।
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#products">
            <BilingualText en="Explore Products" hi="उत्पाद देखें" />
            <ArrowRight size={18} />
          </a>
          <a className="btn btn-secondary light" href="#quality">
            <BilingualText en="View Trust Proof" hi="भरोसे का प्रमाण देखें" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
