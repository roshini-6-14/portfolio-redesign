
import { Award, ShieldCheck, Globe, BadgeCheck } from "lucide-react";
import "./Memberships.css";

function Memberships() {
  const memberships = [
    {
      number: "01",
      abbreviation: "FIE",
      title: "Fellow of the Institution of Engineers (India)",
      detail: "FIE Number: 1278017",
      icon: Award
    },
    {
      number: "02",
      abbreviation: "CE",
      title: "Chartered Engineer",
      detail: "Professional engineering credential",
      icon: ShieldCheck
    },
    {
      number: "03",
      abbreviation: "IEEE",
      title: "IEEE Professional Member",
      detail: "Professional membership",
      icon: Globe
    }
  ];

  return (
    <section className="memberships-section" id="memberships">
      <div className="memberships-container">

        <div className="section-heading">
          <span className="section-eyebrow">
            PROFESSIONAL AFFILIATIONS
          </span>

          <h2>
            Memberships & <span>Recognition</span>
          </h2>

          <p>
            Professional affiliations and credentials reflecting
            engagement with engineering communities.
          </p>
        </div>

        <div className="membership-list">
          {memberships.map((item) => {
            const Icon = item.icon;

            return (
              <article className="membership-item" key={item.number}>
                <span className="membership-number">
                  {item.number}
                </span>

                <div className="membership-abbreviation">
                  {item.abbreviation}
                </div>

                <div className="membership-information">
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </div>

                <div className="membership-icon">
                  <Icon size={23} />
                  <BadgeCheck size={17} />
                </div>
              </article>
            );
          })}
        </div>

        <div className="membership-footer">
          <Award size={21} />
          <p>
            Professional credentials and memberships presented
            in the academic profile.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Memberships;
