import SectionHeading from "../components/SectionHeading.jsx";
import { trustItems } from "../data/siteContent.js";

function QualitySection() {
  return (
    <section className="section quality-section" id="quality">
      <SectionHeading
        eyebrow="Trust Indicators"
        eyebrowHi="भरोसे के संकेत"
        title="Designed to answer buyer doubts before they ask."
        titleHi="खरीदार के सवाल पूछने से पहले ही भरोसा बनाने के लिए डिज़ाइन।"
        className="compact"
      />

      <div className="trust-grid">
        {trustItems.map((item) => {
          const Icon = item.icon;
          return (
            <article className="trust-card" data-reveal key={item.title}>
              <Icon size={26} strokeWidth={1.7} />
              <h3>{item.title}</h3>
              <p className="card-title-hi" lang="hi">
                {item.titleHi}
              </p>
              <p>{item.copy}</p>
              <p className="copy-hi" lang="hi">
                {item.copyHi}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default QualitySection;
