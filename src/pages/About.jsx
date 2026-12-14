
import {
  GraduationCap,
  Award,
  BriefcaseBusiness,
  Users,
  BookOpen,
  Lightbulb
} from "lucide-react";
import "./About.css";

function About() {
  const highlights = [
    {
      icon: BriefcaseBusiness,
      title: "30 Years of Experience",
      description:
        "Three decades of professional experience in academic and institutional environments."
    },
    {
      icon: GraduationCap,
      title: "Academic Leadership",
      description:
        "Professor and Program Head – CODE at Hindustan Institute of Technology & Science."
    },
    {
      icon: Award,
      title: "Professional Recognition",
      description:
        "Fellow of the Institution of Engineers (India) and Chartered Engineer."
    },
    {
      icon: Users,
      title: "Professional Membership",
      description:
        "IEEE Professional Member with continued involvement in the professional community."
    }
  ];

  return (
    <section className="about-section" id="about">
      <div className="about-container">

        <div className="section-heading">
          <span className="section-eyebrow">GET TO KNOW THE PROFESSOR</span>
          <h2>About <span>Me</span></h2>
          <p>
            Academic leadership, professional experience and a commitment
            to learning, research and development.
          </p>
        </div>

        <div className="about-intro-card">
          <div className="about-intro-number">01</div>
          <div>
            <span className="about-card-label">ACADEMIC PROFILE</span>
            <h3>Dr. S. Radha Rammohan</h3>
            <p>
              Professor and Program Head – CODE at Hindustan Institute
              of Technology & Science, Deemed University, Padur, Chennai.
              With 30 years of professional experience, the profile
              reflects a journey in academic service, professional
              development and institutional leadership.
            </p>
          </div>
        </div>

        <div className="about-highlights">
          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <article className="about-highlight-card" key={item.title}>
                <div className="about-icon">
                  <Icon size={23} />
                </div>
                <span className="about-card-number">
                  0{index + 1}
                </span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            );
          })}
        </div>

        <div className="about-focus">
          <div className="about-focus-heading">
            <span className="section-eyebrow">PROFESSIONAL IDENTITY</span>
            <h3>Experience with a focus on growth</h3>
          </div>

          <div className="about-focus-items">
            <div>
              <BookOpen size={21} />
              <span>Academic Development</span>
            </div>
            <div>
              <Lightbulb size={21} />
              <span>Research & Innovation</span>
            </div>
            <div>
              <Users size={21} />
              <span>Professional Leadership</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;
