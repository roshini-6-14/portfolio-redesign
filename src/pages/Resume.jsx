
import {
  GraduationCap,
  BriefcaseBusiness,
  Award,
  Users,
  BookOpen
} from "lucide-react";
import "./Resume.css";

function Resume() {
  const experience = [
    {
      role: "Professor & Program Head – CODE",
      organization: "Hindustan Institute of Technology & Science",
      description:
        "Academic leadership, teaching, research and institutional development."
    }
  ];

  const qualifications = [
    {
      title: "Fellow of the Institution of Engineers (India)",
      detail: "FIE Number: 1278017",
      icon: Award
    },
    {
      title: "Chartered Engineer",
      detail: "Professional engineering recognition",
      icon: GraduationCap
    },
    {
      title: "IEEE Professional Member",
      detail: "Professional membership",
      icon: Users
    }
  ];

  return (
    <section className="resume-section" id="resume">
      <div className="resume-container">

        <div className="section-heading">
          <span className="section-eyebrow">CAREER & CREDENTIALS</span>
          <h2>Professional <span>Resume</span></h2>
          <p>
            A summary of academic experience, professional
            recognition and career contributions.
          </p>
        </div>

        <div className="resume-summary">
          <div className="resume-summary-icon">
            <BriefcaseBusiness size={25} />
          </div>
          <div>
            <strong>30+ Years</strong>
            <p>Professional Experience</p>
          </div>
        </div>

        <div className="resume-content">
          <div className="resume-column">
            <h3><BriefcaseBusiness size={21} /> Professional Experience</h3>

            {experience.map((item) => (
              <article className="resume-card" key={item.role}>
                <span className="resume-label">CURRENT PROFILE</span>
                <h4>{item.role}</h4>
                <h5>{item.organization}</h5>
                <p>{item.description}</p>
              </article>
            ))}
          </div>

          <div className="resume-column">
            <h3><Award size={21} /> Professional Credentials</h3>

            {qualifications.map((item) => {
              const Icon = item.icon;

              return (
                <article className="credential-card" key={item.title}>
                  <div className="credential-icon">
                    <Icon size={22} />
                  </div>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.detail}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        

      </div>
    </section>
  );
}

export default Resume;
