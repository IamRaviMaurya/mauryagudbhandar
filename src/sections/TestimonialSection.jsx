import { testimonial } from "../data/siteContent.js";

function TestimonialSection() {
  const Icon = testimonial.icon;

  return (
    <section className="section testimonial-section">
      <div className="testimonial" data-reveal>
        <Icon size={24} fill="currentColor" />
        <p>&quot;{testimonial.quote}&quot;</p>
        <p className="testimonial-hi" lang="hi">
          &quot;{testimonial.quoteHi}&quot;
        </p>
        <span>
          {testimonial.label}
          <small lang="hi">{testimonial.labelHi}</small>
        </span>
      </div>
    </section>
  );
}

export default TestimonialSection;
