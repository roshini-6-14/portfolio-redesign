
import { useState } from "react";
import {
  BookOpen,
  GraduationCap,
  Users,
  Award
} from "lucide-react";
import "./Courses.css";

function Courses() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = [
    "All",
    "Teaching",
    "Research",
    "Academic Support"
  ];

  const expertise = [
    {
      title: "Curriculum Development",
      category: "Teaching",
      description: "Academic curriculum planning and development.",
      icon: BookOpen
    },
    {
      title: "Classroom Management",
      category: "Teaching",
      description: "Classroom organisation and academic management.",
      icon: GraduationCap
    },
    {
      title: "Learning Methodologies",
      category: "Teaching",
      description: "Teaching approaches and learning methodologies.",
      icon: BookOpen
    },
    {
      title: "Administration",
      category: "Teaching",
      description: "Academic and administrative coordination.",
      icon: Award
    },
    {
      title: "People Management",
      category: "Teaching",
      description: "Professional and team management.",
      icon: Users
    },
    {
      title: "Research Expertise",
      category: "Research",
      description: "Research knowledge and academic contributions.",
      icon: Award
    },
    {
      title: "Wireless Networks",
      category: "Research",
      description: "Research domain in wireless networking.",
      icon: GraduationCap
    },
    {
      title: "Sensor Networks",
      category: "Research",
      description: "Research domain in sensor network technologies.",
      icon: GraduationCap
    },
    {
      title: "Internet of Things",
      category: "Research",
      description: "Research domain in connected technologies.",
      icon: BookOpen
    },
    {
      title: "Artificial Intelligence",
      category: "Research",
      description: "Research domain in artificial intelligence.",
      icon: Award
    },
    {
      title: "Data Mining",
      category: "Research",
      description: "Research domain in data mining.",
      icon: BookOpen
    },
    {
      title: "Image Processing",
      category: "Research",
      description: "Research domain in image processing.",
      icon: GraduationCap
    },
    {
      title: "Cloud Computing & Security",
      category: "Research",
      description: "Research domain in cloud computing and security.",
      icon: Award
    },
    {
      title: "Blockchain",
      category: "Research",
      description: "Research domain in blockchain technologies.",
      icon: BookOpen
    },
    {
      title: "Academic Advising",
      category: "Academic Support",
      description: "Academic guidance and student advising.",
      icon: Users
    },
    {
      title: "Student Counselling",
      category: "Academic Support",
      description: "Student counselling and academic support.",
      icon: Users
    },
    {
      title: "Placement Coordination",
      category: "Academic Support",
      description: "Student placement coordination.",
      icon: GraduationCap
    }
  ];

  const filteredExpertise =
    activeFilter === "All"
      ? expertise
      : expertise.filter(
          (item) => item.category === activeFilter
        );

  return (
    <section className="courses-section" id="courses">
      <div className="courses-container">

        <div className="section-heading">
          <span className="section-eyebrow">
            TEACHING · RESEARCH · MENTORSHIP
          </span>

          <h2>
            Teaching & <span>Academic Expertise</span>
          </h2>

          <p>
            Academic skills, research specialisations and
            student-support expertise.
          </p>
        </div>

        <div className="course-filters">
          {filters.map((filter) => (
            <button
              key={filter}
              className={
                activeFilter === filter
                  ? "course-filter active"
                  : "course-filter"
              }
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="courses-grid">
          {filteredExpertise.map((item) => {
            const Icon = item.icon;

            return (
              <article
                className="course-card"
                key={item.title}
              >
                <div className="course-icon">
                  <Icon size={23} />
                </div>

                <span>{item.category}</span>

                <h3>{item.title}</h3>

                <p>{item.description}</p>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default Courses;
