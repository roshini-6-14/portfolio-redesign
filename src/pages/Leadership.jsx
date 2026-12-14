
import {
  BriefcaseBusiness,
  Users,
  Award,
  Lightbulb
} from "lucide-react";
import "./Leadership.css";

function Leadership() {
  const activities = [
    {
      number: "01",
      category: "ACADEMIC ROLE",
      title: "Academic Leadership",
      description:
        "Serving as Professor and Program Head – CODE at Hindustan Institute of Technology & Science, contributing to academic administration and programme development.",
      icon: BriefcaseBusiness
    },
    {
      number: "02",
      category: "PROFESSIONAL AFFILIATION",
      title: "Engineering Community",
      description:
        "Maintaining professional affiliations as a Fellow of the Institution of Engineers (India), Chartered Engineer and IEEE Professional Member.",
      icon: Users
    },
    {
      number: "03",
      category: "RESEARCH",
      title: "Research & Innovation",
      description:
        "Engagement in research and academic development across areas including wireless networks, sensor networks, IoT and emerging technologies.",
      icon: Lightbulb
    },
    {
      number: "04",
      category: "EXPERIENCE",
      title: "Professional Experience",
      description:
        "Bringing over 30 years of professional experience in academics, research and institutional responsibilities.",
      icon: Award
    }
  ];

  return (
    <section className="leadership-section" id="leadership">
      <div className="leadership-container">

        <div className="section-heading">
          <span className="section-eyebrow">
            LEADERSHIP & PROFESSIONAL SERVICE
          </span>

          <h2>
            Professional <span>Journey</span>
          </h2>

          <p>
            An overview of academic responsibilities, professional
            affiliations, research engagement and experience.
          </p>
        </div>

        <div className="leadership-timeline">
          {activities.map((item) => {
            const Icon = item.icon;

            return (
              <article className="leadership-item" key={item.number}>
                <div className="leadership-marker">
                  <Icon size={21} />
                </div>

                <div className="leadership-detail">
                  <span>
                    {item.number} / {item.category}
                  </span>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default Leadership;
