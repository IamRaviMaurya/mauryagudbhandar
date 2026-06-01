import { useState } from "react";
import { ArrowRight, Phone } from "lucide-react";
import BilingualText from "../components/BilingualText.jsx";

function ContactSection() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-copy" data-reveal>
        <p className="eyebrow">
          <span>Bring Pure Jaggery to Your Customers</span>
          <span lang="hi">अपने ग्राहकों तक शुद्ध गुड़ पहुंचाएं</span>
        </p>
        <h2>Request a bulk quote or product catalogue.</h2>
        <p className="title-hi" lang="hi">
          थोक कोट या उत्पाद कैटलॉग के लिए पूछताछ करें।
        </p>
        <p>
          Share your requirement and the team can follow up with product formats, packaging
          options, lab-report details, and supply timelines.
        </p>
        <p className="copy-hi" lang="hi">
          अपनी ज़रूरत बताएं और टीम उत्पाद फॉर्मेट, पैकिंग विकल्प, लैब रिपोर्ट और आपूर्ति समय के साथ संपर्क करेगी।
        </p>
        <a className="phone-link" href="tel:+910000000000">
          <Phone size={18} />
          +91 00000 00000
        </a>
      </div>

      <form className="contact-form" onSubmit={handleSubmit} data-reveal>
        <label>
          <BilingualText en="Name" hi="नाम" />
          <input type="text" name="name" placeholder="Your name / आपका नाम" required />
        </label>
        <label>
          <BilingualText en="Business Type" hi="व्यवसाय प्रकार" />
          <select name="business" defaultValue="Retailer">
            <option>Retailer / रिटेलर</option>
            <option>Wholesaler / होलसेलर</option>
            <option>Food Brand / फूड ब्रांड</option>
            <option>Home Buyer / घरेलू खरीदार</option>
          </select>
        </label>
        <label>
          <BilingualText en="Requirement" hi="आवश्यकता" />
          <textarea
            name="message"
            rows="4"
            placeholder="Tell us product and quantity / उत्पाद और मात्रा बताएं"
          />
        </label>
        <button className="btn btn-primary" type="submit">
          <BilingualText en="Request Bulk Quote" hi="थोक कोट मांगें" />
          <ArrowRight size={18} />
        </button>
        {sent && (
          <p className="form-note">
            Thank you. Your enquiry has been captured.
            <span lang="hi"> धन्यवाद। आपकी पूछताछ दर्ज कर ली गई है।</span>
          </p>
        )}
      </form>
    </section>
  );
}

export default ContactSection;
