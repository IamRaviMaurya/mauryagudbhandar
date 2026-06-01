import { ArrowRight } from "lucide-react";
import BilingualText from "../components/BilingualText.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { products } from "../data/siteContent.js";

function ProductsSection() {
  return (
    <section className="section products-section" id="products">
      <SectionHeading
        eyebrow="Product Highlights"
        eyebrowHi="उत्पाद विशेषताएं"
        title="Premium formats for homes, retailers, and food brands."
        titleHi="घरों, रिटेलर्स और फूड ब्रांड्स के लिए प्रीमियम गुड़ फॉर्मेट।"
      />

      <div className="product-grid">
        {products.map((product, index) => (
          <article className="product-card" data-reveal key={product.name}>
            <div className={`product-image product-image-${index + 1}`} aria-hidden="true" />
            <div className="product-body">
              <span>{product.accent}</span>
              <h3>{product.name}</h3>
              <p className="card-title-hi" lang="hi">
                {product.nameHi}
              </p>
              <p>{product.note}</p>
              <p className="copy-hi" lang="hi">
                {product.noteHi}
              </p>
              <a href="#contact">
                <BilingualText en="View Details" hi="विवरण देखें" />
                <ArrowRight size={16} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ProductsSection;
