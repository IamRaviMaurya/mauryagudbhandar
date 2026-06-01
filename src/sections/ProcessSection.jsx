import { processSteps } from "../data/siteContent.js";

function ProcessSection() {
  return (
    <section className="section process-section" id="process">
      <div className="process-heading" data-reveal>
        <p className="eyebrow">
          <span>Process Gallery</span>
          <span lang="hi">प्रक्रिया गैलरी</span>
        </p>
        <h2>Cinematic proof of how pure jaggery is made.</h2>
        <p className="title-hi" lang="hi">
          शुद्ध गुड़ कैसे बनता है, इसका सिनेमैटिक प्रमाण।
        </p>
      </div>

      <div className="process-gallery">
        {processSteps.map((item) => (
          <article className="process-card" data-reveal key={item.title}>
            <img src={item.image} alt={`${item.title} for jaggery making`} />
            <div>
              <span>{item.step}</span>
              <h3>{item.title}</h3>
              <p className="card-title-hi" lang="hi">
                {item.titleHi}
              </p>
              <p>{item.copy}</p>
              <p className="copy-hi" lang="hi">
                {item.copyHi}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ProcessSection;
