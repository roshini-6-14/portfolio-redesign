
import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  User,
  MessageSquare
} from "lucide-react";
import "./Contact.css";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const subject = encodeURIComponent(form.subject);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );

    window.location.href =
      `mailto:info@example.com?subject=${subject}&body=${body}`;
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <div className="section-heading">
          <span className="section-eyebrow">LET'S CONNECT</span>
          <h2>Get in <span>Touch</span></h2>
          <p>
            For academic collaboration, research discussions,
            professional engagement and enquiries.
          </p>
        </div>

        <div className="contact-layout">

          <div className="contact-information">
            <h3>Contact Information</h3>
            <p className="contact-description">
              Connect regarding academic activities,
              research and professional opportunities.
            </p>

            <div className="contact-info-item">
              <div><Mail size={20} /></div>
              <section>
                <span>Email Us</span>
                <p>
                  <a href="mailto:info@example.com">
                    info@example.com
                  </a>
                </p>
              </section>
            </div>

            <div className="contact-info-item">
              <div><Phone size={20} /></div>
              <section>
                <span>Call Us</span>
                <p>
                  <a href="tel:+155895548855">
                    +1 5589 55488 55
                  </a>
                </p>
              </section>
            </div>

            <div className="contact-info-item">
              <div><MapPin size={20} /></div>
              <section>
                <span>Institution</span>
                <p>
                  Hindustan Institute of Technology & Science,
                  Padur, Chennai.
                </p>
              </section>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h3>Send a Message</h3>

            <label htmlFor="contact-name">Your Name</label>
            <div className="contact-input">
              <User size={18} />
              <input
                id="contact-name"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
              />
            </div>

            <label htmlFor="contact-email">Email Address</label>
            <div className="contact-input">
              <Mail size={18} />
              <input
                id="contact-email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
              />
            </div>

            <label htmlFor="contact-subject">Subject</label>
            <input
              className="contact-subject"
              id="contact-subject"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="Message subject"
              required
            />

            <label htmlFor="contact-message">Message</label>
            <div className="contact-input contact-textarea">
              <MessageSquare size={18} />
              <textarea
                id="contact-message"
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Write your message..."
                rows="5"
                required
              />
            </div>

            <button type="submit" className="contact-submit">
              Prepare Email <Send size={17} />
            </button>
          </form>

        </div>
      </div>
    </section>
  );
}

export default Contact;
