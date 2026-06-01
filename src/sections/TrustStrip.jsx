import { brandMetrics } from "../data/siteContent.js";

function TrustStrip() {
  return (
    <section className="trust-strip" aria-label="Brand proof points">
      {brandMetrics.map(([value, label, labelHi]) => (
        <div className="metric" key={label}>
          <strong>{value}</strong>
          <span>{label}</span>
          <small lang="hi">{labelHi}</small>
        </div>
      ))}
    </section>
  );
}

export default TrustStrip;
