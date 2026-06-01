import { storyPillars } from "../data/siteContent.js";

function StorySection() {
  return (
    <section className="story-section">
      <div className="story-image" data-reveal>
        <img src="/assets/sugarcane-farm.png" alt="Sugarcane farm sourcing for jaggery" />
      </div>
      <div className="story-content" data-reveal>
        <p className="eyebrow">
          <span>Farm-to-Table Sourcing</span>
          <span lang="hi">खेत से मेज़ तक सोर्सिंग</span>
        </p>
        <h2>From fresh sugarcane to honest sweetness.</h2>
        <p className="title-hi" lang="hi">
          ताज़ा गन्ने से ईमानदार मिठास तक।
        </p>
        <p>
          Every strong jaggery brand starts before production begins. Our sourcing-first story
          helps buyers understand what they are choosing: farm relationships, careful selection,
          slow preparation, and a product that feels naturally trustworthy.
        </p>
        <p className="copy-hi" lang="hi">
          हर मजबूत गुड़ ब्रांड उत्पादन से पहले शुरू होता है: किसान संबंध, सावधानीपूर्वक चयन, धीमी तैयारी और स्वाभाविक भरोसा।
        </p>
        <div className="story-points">
          {storyPillars.map((item) => {
            const Icon = item.icon;
            return (
              <span key={item.label}>
                <Icon size={18} />
                <span>
                  {item.label}
                  <small lang="hi">{item.labelHi}</small>
                </span>
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default StorySection;
