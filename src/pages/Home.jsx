
import profilePhoto from "../assets/profile-photo.png";
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Mail,
  Award,
  BriefcaseBusiness,
  ExternalLink
} from "lucide-react";
import "./Home.css";

function Home() {
  return (
    <section className="home-page" id="home">
      <div className="hero-container">

        <div className="hero-left">
          <div className="hero-label">
            <span className="status-dot"></span>
            ACADEMIC LEADERSHIP · RESEARCH · INNOVATION
          </div>

          <p className="hero-intro">WELCOME TO THE ACADEMIC PROFILE OF</p>

          <h1>
            Dr. S. Radha
            <span>Rammohan.</span>
          </h1>

          <h2>Professor & Program Head – CODE</h2>

          <p className="hero-institution">
            Hindustan Institute of Technology & Science,
            Deemed University, Padur, Chennai.
          </p>

          <p className="hero-description">
            Fellow of the Institution of Engineers (India),
            Chartered Engineer and IEEE Professional Member,
            bringing 30 years of professional experience in
            academics, research and leadership.
          </p>

          <div className="hero-credentials">
            <div>
              <Award size={19} />
              <span>FIE Number: 1278017</span>
            </div>
            <div>
              <GraduationCap size={19} />
              <span>2nd PhD @ Lincoln University</span>
            </div>
            <div>
              <BriefcaseBusiness size={19} />
              <span>30 Years Experience</span>
            </div>
          </div>

          <div className="hero-actions">
            <a href="#portfolio" className="hero-primary-btn">
              Explore Publications <ArrowRight size={18} />
            </a>

            <a href="#about" className="hero-secondary-btn">
              Academic Profile <ExternalLink size={17} />
            </a>
          </div>

          <a href="#contact" className="hero-contact-link">
            <Mail size={17} /> Get in touch
          </a>
        </div>

        <div className="hero-right">
          <div className="profile-frame">
            <div className="profile-photo-wrap">
              <img
                src={profilePhoto}
                alt="Dr. S. Radha Rammohan"
                className="profile-photo"
              />
            </div>
          </div>

          <div className="profile-caption">
            <span className="caption-line"></span>
            <div>
              <strong>Academic Professional</strong>
              <p>Leadership · Teaching · Research</p>
            </div>
          </div>

          <div className="experience-card">
            <strong>30+</strong>
            <span>Years of<br />Experience</span>
          </div>
        </div>

      </div>

      <div className="hero-bottom">
        <span>ACADEMIC EXCELLENCE</span>
        <span className="bottom-divider"></span>
        <span>RESEARCH & DEVELOPMENT</span>
        <span className="bottom-divider"></span>
        <span>PROFESSIONAL LEADERSHIP</span>
      </div>
    </section>
  );
}

export default Home;
