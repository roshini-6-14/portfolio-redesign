
import { MessageSquareQuote, ShieldCheck } from "lucide-react";
import "./Testimonials.css";

function Testimonials() {
  return (
    <section className="testimonials-section" id="testimonials">
      <div className="testimonials-container">

        <div className="section-heading">
          <span className="section-eyebrow">
            PROFESSIONAL PERSPECTIVES
          </span>

          <h2>
            Testimonials & <span>Recommendations</span>
          </h2>

          <p>
            Professional perspectives and recommendations
            from academic and institutional communities.
          </p>
        </div>

        <div className="testimonial-placeholder">
          <div className="testimonial-icon">
            <MessageSquareQuote size={30} />
          </div>

          <span className="testimonial-label">
            PROFESSIONAL FEEDBACK
          </span>

          <h3>Voices from the Academic Community</h3>

          <p>
            This space is dedicated to authentic testimonials,
            professional recommendations and feedback from
            colleagues and academic communities.
          </p>

          <div className="testimonial-note">
            <ShieldCheck size={18} />
            <span>Only verified recommendations will be featured.</span>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Testimonials;
