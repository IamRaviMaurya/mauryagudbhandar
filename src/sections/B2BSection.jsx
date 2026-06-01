import { b2bProofPoints } from "../data/siteContent.js";

function B2BSection() {
  return (
    <section className="b2b-section">
      <div className="b2b-content" data-reveal>
        <p className="eyebrow">
          <span>For Retailers, Wholesalers, and Food Brands</span>
          <span lang="hi">रिटेलर्स, होलसेलर्स और फूड ब्रांड्स के लिए</span>
        </p>
        <h2>Consistent batches. Premium presentation. Serious supply.</h2>
        <p className="title-hi" lang="hi">
          स्थिर बैच, प्रीमियम प्रस्तुति और भरोसेमंद आपूर्ति।
        </p>
        <p>
          Build a healthier shelf, private-label range, or ingredient supply chain with gud that
          looks premium and communicates purity from the first glance.
        </p>
        <p className="copy-hi" lang="hi">
          ऐसे गुड़ के साथ स्वस्थ शेल्फ, प्राइवेट-लेबल रेंज या सामग्री आपूर्ति श्रृंखला बनाएं जो पहली नज़र में शुद्धता दिखाए।
        </p>
      </div>
      <div className="b2b-panel" data-reveal>
        {b2bProofPoints.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label}>
              <Icon size={28} />
              <span>
                {item.label}
                <small lang="hi">{item.labelHi}</small>
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default B2BSection;
